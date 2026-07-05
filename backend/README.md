# Sanatani Sewa — Backend

Python · FastAPI · MongoDB (Motor async driver)

## Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate       # Windows
# source venv/bin/activate  # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Run the server
python run.py
```

Server runs at: http://localhost:8000  
Interactive API docs: http://localhost:8000/docs

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login user |
| GET  | `/api/v1/auth/users` | List all users (debug) |
| GET  | `/health` | Health check |

## Data stored per user

- Full name, email, phone
- Hashed password (bcrypt)
- `created_at` — registration timestamp (UTC)
- `last_login` — last login timestamp (UTC)
- `ip_address` — client IP
- `device_info.user_agent` — browser/OS info
- `location` — city, region, country, lat/lon (via ip-api.com)
