from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime


# ── Incoming request schemas ──────────────────────────────────────────────────

class RegisterRequest(BaseModel):
    full_name: str          = Field(..., min_length=2, max_length=100)
    email:     EmailStr
    phone:     Optional[str] = None
    password:  str          = Field(..., min_length=6)


class LoginRequest(BaseModel):
    email:    EmailStr
    password: str


# ── Device / location info sent from the browser ─────────────────────────────

class DeviceInfo(BaseModel):
    user_agent:   Optional[str] = None
    platform:     Optional[str] = None
    language:     Optional[str] = None
    screen:       Optional[str] = None   # e.g. "1920x1080"
    timezone:     Optional[str] = None


class LocationInfo(BaseModel):
    latitude:  Optional[float] = None
    longitude: Optional[float] = None
    city:      Optional[str]   = None
    region:    Optional[str]   = None
    country:   Optional[str]   = None


# ── What we store in MongoDB ──────────────────────────────────────────────────

class UserInDB(BaseModel):
    full_name:     str
    email:         EmailStr
    phone:         Optional[str]        = None
    hashed_password: str

    # audit fields
    created_at:    datetime
    last_login:    Optional[datetime]   = None

    # client metadata
    ip_address:    Optional[str]        = None
    device_info:   Optional[DeviceInfo] = None
    location:      Optional[LocationInfo] = None

    is_active:     bool = True


# ── Response schemas ──────────────────────────────────────────────────────────

class UserResponse(BaseModel):
    id:         str
    full_name:  str
    email:      EmailStr
    phone:      Optional[str] = None
    created_at: datetime
    last_login: Optional[datetime] = None


class TokenResponse(BaseModel):
    access_token: str
    token_type:   str = "bearer"
    user:         UserResponse
