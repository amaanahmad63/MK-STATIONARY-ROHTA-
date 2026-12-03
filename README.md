# MK STATIONARY

Flask-based e-commerce and business-management platform for MK STATIONARY.

## Phase 1

The premium responsive homepage and primary public routes are implemented.

## Windows setup

```powershell
cd "C:\Users\ASUS\OneDrive\Desktop\mk stationary"
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install --upgrade pip
py -m pip install -r requirements.txt
Copy-Item .env.example .env
py app.py
```

Open `http://127.0.0.1:5000`.

Do not open `templates/index.html` directly. Flask must render it because it uses Jinja inheritance and `url_for`.

## Render deployment

Use these settings:

- **Build command:** `pip install -r requirements.txt`
- **Start command:** `gunicorn app:app`
- **Environment variable:** `SECRET_KEY=<a long random value>`

Do not enable debug mode in production. Render supplies `PORT` automatically.

The application provides `GET /health` for deployment health checks.

Deploy the `templates/` and `static/` directories with the Flask files. The original source-photo folder `staticimages/` is intentionally ignored; the website uses the curated copies under `static/images/`.
