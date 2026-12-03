import os

from flask import Flask, render_template


def create_app():
    app = Flask(__name__)
    app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", os.urandom(32))

    @app.after_request
    def prevent_static_cache(response):
        if response.mimetype in ("text/css", "text/javascript", "application/javascript"):
            response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
            response.headers["Pragma"] = "no-cache"
            response.headers["Expires"] = "0"
        return response

    @app.route("/health")
    def health():
        return {"status": "ok"}, 200

    @app.route("/")
    def home():
        return render_template("index.html")

    @app.route("/shop")
    def shop():
        return render_template("shop.html")

    @app.route("/printing")
    def printing():
        return render_template("printing.html")

    @app.route("/services")
    def services():
        return render_template("services.html")

    @app.route("/gallery")
    def gallery():
        return render_template("gallery.html")

    @app.route("/location")
    def location():
        return render_template("location.html")

    @app.route("/contact")
    def contact():
        return render_template("contact.html")

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=port, debug=debug)
