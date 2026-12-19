import unittest
from app import app


class AppRoutesTestCase(unittest.TestCase):
    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

    def test_homepage_loads(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"Phishing Awareness Training", response.data)

    def test_health_endpoint(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json()["status"], "ok")

    def test_health_trailing_slash(self):
        self.assertEqual(self.client.get("/health/").status_code, 200)

    def test_static_files_load(self):
        self.assertEqual(self.client.get("/static/css/style.css").status_code, 200)
        self.assertEqual(self.client.get("/static/js/script.js").status_code, 200)

    def test_unknown_route_is_404(self):
        self.assertEqual(self.client.get("/nope").status_code, 404)

    def test_post_not_allowed(self):
        self.assertEqual(self.client.post("/health").status_code, 405)

    def test_security_headers(self):
        response = self.client.get("/")
        self.assertEqual(response.headers["X-Content-Type-Options"], "nosniff")
        self.assertIn("default-src 'self'", response.headers["Content-Security-Policy"])


if __name__ == "__main__":
    unittest.main()
