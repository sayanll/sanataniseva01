"""
Resolve approximate location from an IP address using the free ip-api.com service.
No API key required for non-commercial use (< 45 req/min).
"""
import httpx
from app.models.user import LocationInfo


async def get_location_from_ip(ip: str) -> LocationInfo:
    # Skip for localhost / private ranges
    if not ip or ip in ("127.0.0.1", "::1", "localhost"):
        return LocationInfo()

    try:
        async with httpx.AsyncClient(timeout=4.0) as client:
            resp = await client.get(
                f"http://ip-api.com/json/{ip}",
                params={"fields": "status,city,regionName,country,lat,lon"},
            )
            data = resp.json()
            if data.get("status") == "success":
                return LocationInfo(
                    latitude=data.get("lat"),
                    longitude=data.get("lon"),
                    city=data.get("city"),
                    region=data.get("regionName"),
                    country=data.get("country"),
                )
    except Exception:
        pass  # location is best-effort, never block registration

    return LocationInfo()
