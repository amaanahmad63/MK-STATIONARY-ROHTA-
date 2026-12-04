# MK Stationary

A Flask website for MK Stationary. It serves the homepage, shop information, printing and online-service details, gallery, location, and contact pages.

## Project audit

- **Backend and rendering:** Python 3.13, Flask, Jinja templates.
- **Frontend:** HTML, CSS, and vanilla JavaScript served from `templates/` and `static/`.
- **Database:** No database client, schema, migrations, or database-backed inventory is implemented. The shop page is an informational placeholder; online inventory and checkout are not active. No database credentials are required to run the current site.
- **API:** No business API endpoints. `GET /health` is provided for hosting health checks.
- **Deployment:** Render is the recommended host for this Flask WSGI app. Vercel is not configured for this project.

`pages-export/` is a static export and is not used by the Flask application. The original source photos in `staticimages/` are excluded; the site uses the curated copies in `static/images/`.

## Run locally on Windows

From the project directory in PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install --upgrade pip
py -m pip install -r requirements.txt
$secret = py -c "import secrets; print(secrets.token_hex(32))"
Set-Content -Encoding ascii .env "SECRET_KEY=$secret"
```

Then start Flask:

```powershell
py app.py
```

Open `http://127.0.0.1:5000`. Flask loads `.env` automatically through `python-dotenv`. The development server is for local use only; production uses Gunicorn.

Run the smoke tests with:

```powershell
py -m unittest discover -s tests -v
```

There is no frontend build step or database migration.

## Deploy to Render

1. Create an empty repository on GitHub, then push this project from PowerShell:

   ```powershell
   git init
   git add .
   git commit -m "Prepare MK Stationary for deployment"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   Do not commit `.env`; it is excluded by `.gitignore`.
2. In Render, choose **New → Blueprint**, connect the GitHub repository, and confirm the `render.yaml` service configuration.
3. Render installs `requirements.txt`, starts the app with Gunicorn, generates `SECRET_KEY`, and checks `/health`.
4. Wait for the deploy to finish, then open the Render-provided `*.onrender.com` URL. Check the service logs if the deploy fails.
5. To use a custom domain, add it in the Render service settings and configure the DNS records Render provides. A “Server Not Found” error for a custom domain is usually a DNS/domain configuration issue, not an application route error.

The Render Blueprint uses the free plan, which may sleep when idle. Choose a paid plan in Render if the site needs always-on service.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `SECRET_KEY` | Yes in production | Flask signing key. Render generates it from `render.yaml`; use a unique random value locally. |
| `PORT` | Supplied by Render | HTTP port used by the hosting platform. Local default is `5000`. |

Do not add database variables unless a database integration is implemented. Do not expose secrets in frontend code or commit them to GitHub.

## Troubleshooting

- **HTTP 500:** Check Render's service logs for the Python traceback. Confirm the deploy includes `app.py`, `templates/`, and `static/`, and that the build command completed.
- **Server Not Found:** Confirm the Render service is deployed and use its current service URL. For a custom domain, verify DNS records and wait for DNS propagation.
- **Health check:** Open `/health`; a healthy app returns `{"status":"ok"}`.
