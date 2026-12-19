"""websockify auth plugin for nlm-login-viewer.

Reads the Basic auth credentials from NLM_VIEWER_USER / NLM_VIEWER_PASSWORD
so the password never appears on a process command line.
"""

import hmac
import os

from websockify.auth_plugins import BasicHTTPAuth


class EnvBasicHTTPAuth(BasicHTTPAuth):
    def __init__(self, src=None):
        user = os.environ.get("NLM_VIEWER_USER", "nlm")
        password = os.environ.get("NLM_VIEWER_PASSWORD", "")
        if not password:
            raise ValueError("NLM_VIEWER_PASSWORD must be set")
        super().__init__(f"{user}:{password}")

    def validate_creds(self, username, password):
        given = f"{username}:{password}".encode("utf-8", "surrogateescape")
        return hmac.compare_digest(given, self.src.encode("utf-8", "surrogateescape"))
