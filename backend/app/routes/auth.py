# pyrefly: ignore [missing-import]
from fastapi import APIRouter, HTTPException, Request, status
from datetime import datetime, timezone

from app.database import get_db
from app.models.user import (
    RegisterRequest, LoginRequest,
    TokenResponse, UserResponse,
)
from app.utils.security import hash_password, verify_password, create_access_token
from app.utils.ip_lookup import get_location_from_ip

router = APIRouter(prefix="/auth", tags=["Auth"])


def _get_client_ip(request: Request) -> str:
    """Extract real IP, respecting common proxy headers."""
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


# ── Register ──────────────────────────────────────────────────────────────────

@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(payload: RegisterRequest, request: Request):
    db = get_db()
    users = db["users"]

    # Duplicate email check
    if await users.find_one({"email": payload.email}):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    # Collect metadata
    ip      = _get_client_ip(request)
    now     = datetime.now(timezone.utc)
    ua      = request.headers.get("user-agent", "")
    location = await get_location_from_ip(ip)

    # Build document
    user_doc = {
        "full_name":        payload.full_name,
        "email":            payload.email,
        "phone":            payload.phone,
        "hashed_password":  hash_password(payload.password),
        "created_at":       now,
        "last_login":       now,
        "ip_address":       ip,
        "device_info": {
            "user_agent": ua,
        },
        "location": location.model_dump(),
        "is_active": True,
    }

    result   = await users.insert_one(user_doc)
    user_id  = str(result.inserted_id)

    token = create_access_token({"sub": user_id, "email": payload.email})

    return TokenResponse(
        access_token=token,
        user=UserResponse(
            id=user_id,
            full_name=payload.full_name,
            email=payload.email,
            phone=payload.phone,
            created_at=now,
            last_login=now,
        ),
    )


# ── Login ─────────────────────────────────────────────────────────────────────

@router.post("/login", response_model=TokenResponse)
async def login(payload: LoginRequest, request: Request):
    db = get_db()
    users = db["users"]

    user = await users.find_one({"email": payload.email})
    if not user or not verify_password(payload.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    if not user.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is disabled.",
        )

    # Update last_login + device/location on each login
    ip       = _get_client_ip(request)
    now      = datetime.now(timezone.utc)
    ua       = request.headers.get("user-agent", "")
    location = await get_location_from_ip(ip)

    await users.update_one(
        {"_id": user["_id"]},
        {
            "$set": {
                "last_login":  now,
                "ip_address":  ip,
                "device_info": {"user_agent": ua},
                "location":    location.model_dump(),
            }
        },
    )

    user_id = str(user["_id"])
    token   = create_access_token({"sub": user_id, "email": user["email"]})

    return TokenResponse(
        access_token=token,
        user=UserResponse(
            id=user_id,
            full_name=user["full_name"],
            email=user["email"],
            phone=user.get("phone"),
            created_at=user["created_at"],
            last_login=now,
        ),
    )


# ── List all users (admin/debug) ──────────────────────────────────────────────

@router.get("/users")
async def list_users():
    """Returns all registered users (without passwords). Remove in production."""
    users_cursor = get_db()["users"].find({}, {"hashed_password": 0})
    users = []
    async for u in users_cursor:
        u["_id"] = str(u["_id"])
        # convert datetime to ISO string for JSON
        for field in ("created_at", "last_login"):
            if u.get(field):
                u[field] = u[field].isoformat()
        users.append(u)
    return {"total": len(users), "users": users}
