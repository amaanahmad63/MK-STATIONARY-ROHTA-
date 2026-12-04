import unittest

from app import app


class WebsiteSmokeTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_public_pages_render(self):
        pages = {
            "/": b"MK STATIONARY",
            "/shop": b"Online catalogue coming soon",
            "/printing": b"Printing &amp; Photocopy Services",
            "/services": b"Online Forms &amp; Digital Services",
            "/gallery": b"Shop Gallery",
            "/location": b"Our Location",
            "/contact": b"Contact MK Stationary",
        }

        for path, content in pages.items():
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                self.assertIn(content, response.data)

    def test_health_check(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json(), {"status": "ok"})

    def test_branding_includes_emblem_and_motion_assets(self):
        response = self.client.get("/")
        self.assertIn(b'class="brand-mark" aria-hidden="true"', response.data)
        self.assertIn(b'brand-letters">MK</span>', response.data)
        self.assertIn(b"css/style.css?v=brandmotion20261204a", response.data)
        self.assertIn(b"js/main.js?v=brandmotion20261204", response.data)

    def test_key_images_are_available(self):
        image_paths = (
            "/static/images/gallery/shop-exterior-hero.webp",
            "/static/images/paytm-qr-user.jpeg",
        )

        for path in image_paths:
            with self.subTest(path=path):
                response = self.client.get(path)
                self.assertEqual(response.status_code, 200)
                self.assertTrue(response.mimetype.startswith("image/"))
                response.close()


if __name__ == "__main__":
    unittest.main()
