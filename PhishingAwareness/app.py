import os
from flask import Flask, render_template, jsonify

app = Flask(__name__)



@app.after_request
def add_security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "same-origin"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "style-src 'self' https://fonts.googleapis.com; "
        "font-src https://fonts.gstatic.com; "
        "img-src 'self' data:"
    )
    return response


@app.route("/")
def index():
    return render_template("index.html")


# strict_slashes=False so /health/ works too
@app.route("/health", strict_slashes=False)
def health():
    return jsonify({"status": "ok", "application": "Phishing Awareness Training"})


if __name__ == "__main__":
    # Debug mode only when you ask for it: set FLASK_DEBUG=1
    app.run(debug=os.environ.get("FLASK_DEBUG") == "1")
