"""
Aggregates all version-1 API routers into a single router mounted by
the main application.
"""
from app.api.v1.owner_dashboard import router as owner_dashboard_router
from fastapi import APIRouter
from app.api.v1.prediction import router as prediction_router
from app.api.v1.admin import router as admin_router
from app.api.v1.admin_ai import router as admin_ai_router
from app.api.v1.ai import router as ai_router
from app.api.v1.alerts import router as alerts_router
from app.api.v1.analytics import router as analytics_router
from app.api.v1.analytics_dashboard import router as analytics_dashboard_router
from app.api.v1.auth import router as auth_router
from app.api.v1.chatbot import router as chatbot_router
from app.api.v1.crowd import router as crowd_router
from app.api.v1.daily_crowd import router as daily_crowd_router
from app.api.v1.daily_data import router as daily_data_router
from app.api.v1.daily_forecast import router as daily_forecast_router
from app.api.v1.dashboard import router as dashboard_router
from app.api.v1.dashboard_ai import router as dashboard_ai_router
from app.api.v1.heatmap import router as heatmap_router
from app.api.v1.live_status import router as live_status_router
from app.api.v1.recommendation import router as recommendation_router
from app.api.v1.route import router as route_router
from app.api.v1.smart_dashboard import router as smart_dashboard_router
from app.api.v1.temple_history import router as history_router
from app.api.v1.temples import router as temples_router
from app.api.v1.uploads import router as uploads_router
from app.api.v1.users import router as users_router
from app.api.v1.weather_ai import router as weather_ai_router

api_router = APIRouter()

# Authentication & Users
api_router.include_router(auth_router)
api_router.include_router(users_router)
api_router.include_router(uploads_router)

# Core Features
api_router.include_router(temples_router)
api_router.include_router(history_router)
api_router.include_router(route_router)

# Dashboards & Analytics
api_router.include_router(dashboard_router)
api_router.include_router(admin_router)
api_router.include_router(analytics_router)
api_router.include_router(analytics_dashboard_router)
api_router.include_router(smart_dashboard_router)

# AI & Assistants
api_router.include_router(ai_router)
api_router.include_router(admin_ai_router)
api_router.include_router(dashboard_ai_router)
api_router.include_router(weather_ai_router)
api_router.include_router(chatbot_router)
api_router.include_router(recommendation_router)

# Crowd & Live Data
api_router.include_router(crowd_router)
api_router.include_router(daily_crowd_router)
api_router.include_router(daily_forecast_router)
api_router.include_router(daily_data_router)
api_router.include_router(live_status_router)
api_router.include_router(heatmap_router)
api_router.include_router(alerts_router)
api_router.include_router(prediction_router)
api_router.include_router(owner_dashboard_router)