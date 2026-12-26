import os
import unittest
from unittest.mock import patch

from backend.app.main import app, app_version
from backend.app.version import get_app_version


class PublicVersionTests(unittest.TestCase):
    @patch.dict(os.environ, {}, clear=True)
    @patch("backend.app.main.record_debug_event")
    def test_public_version(self, _record):
        metadata = app_version()
        self.assertEqual(metadata.current_version, "0.10.0")
        self.assertEqual(app.version, metadata.current_version)
        self.assertEqual(metadata.channel, "beta")

    @patch.dict(os.environ, {"CTR_VERSION": "0.10.1", "CTR_CHANNEL": "stable"})
    def test_build_override(self):
        metadata = get_app_version()
        self.assertEqual(metadata.current_version, "0.10.1")
        self.assertEqual(metadata.channel, "stable")
