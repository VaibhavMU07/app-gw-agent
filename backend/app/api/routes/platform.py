from fastapi import APIRouter
from app.core.config import settings

router = APIRouter(prefix="/platform", tags=["Platform"])


@router.get("/info")
def platform_info():
    return {
        "name": settings.app_name,
        "environment": settings.app_env,
        "phase": 1,
        "capabilities": [
            "admin-dashboard-shell",
            "backend-api",
            "docker-deployment",
        ],
        "planned_integrations": [
            "azure-ai-foundry",
            "microsoft-ai-gateway",
            "mcp",
            "token-and-cost-observability",
        ],
    }
