"""
Temple recommendation module (dummy heuristic implementation).

Replace `score_temples` with a real trained model / vector-similarity
call while keeping the same function signature and return shape.
"""

import math
from typing import List, Optional, Sequence


def _haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Compute the great-circle distance in kilometers between two points."""
    radius_km = 6371.0
    d_lat = math.radians(lat2 - lat1)
    d_lon = math.radians(lon2 - lon1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lon / 2) ** 2
    )
    c = 2 * math.asin(math.sqrt(a))
    return radius_km * c


def score_temples(
    temples: Sequence[object],
    preferred_deity: Optional[str] = None,
    state: Optional[str] = None,
    user_lat: Optional[float] = None,
    user_lon: Optional[float] = None,
    max_distance_km: Optional[float] = None,
    limit: int = 5,
) -> List[dict]:
    """
    Score and rank a collection of temple ORM objects against simple
    preference heuristics: deity match, state match, and proximity.

    Each temple object must expose: id, temple_name, temple_type, state,
    city, latitude, longitude.
    """
    scored: List[dict] = []

    for temple in temples:
        score = 0.0

        if preferred_deity and temple.temple_type.value.lower() == preferred_deity.lower():
            score += 5.0

        if state and temple.state.lower() == state.lower():
            score += 3.0

        distance_km: Optional[float] = None
        if user_lat is not None and user_lon is not None:
            distance_km = _haversine_km(user_lat, user_lon, temple.latitude, temple.longitude)
            if max_distance_km is not None and distance_km > max_distance_km:
                continue
            score += max(0.0, 10.0 - min(distance_km, 1000) / 100)

        scored.append(
            {
                "temple_id": temple.id,
                "temple_name": temple.temple_name,
                "city": temple.city,
                "state": temple.state,
                "relevance_score": round(score, 2),
            }
        )

    scored.sort(key=lambda item: item["relevance_score"], reverse=True)
    return scored[:limit]
