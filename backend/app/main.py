from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.health import router as health_router
from app.api.routes.platform import router as platform_router
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Management API for the Enterprise AI Platform.",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api")
app.include_router(platform_router, prefix="/api")


@app.get("/api")
def api_root():
    return {
        "name": settings.app_name,
        "environment": settings.app_env,
        "message": "Enterprise AI Platform API is running.",
        "docs": "/api/docs",
    }
