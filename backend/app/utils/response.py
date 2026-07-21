"""
Helper functions to build standardized success response payloads.

Every endpoint returns a JSON body of shape:
    {"success": true, "message": "...", "data": ...}
"""

from typing import Any, Optional


def success_response(data: Any = None, message: str = "Success") -> dict:
    """Build a standardized success response dictionary."""
    return {"success": True, "message": message, "data": data}
