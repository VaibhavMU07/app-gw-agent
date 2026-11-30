import os
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Enterprise AI Platform"
    app_env: str = "development"
    cors_origins_raw: str = "http://localhost,http://127.0.0.1"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins_raw.split(",") if origin.strip()]


settings = Settings(
    app_name=os.getenv("APP_NAME", "Enterprise AI Platform"),
    app_env=os.getenv("APP_ENV", "development"),
)
