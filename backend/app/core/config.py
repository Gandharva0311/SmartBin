"""Environment-based configuration. Secrets come from .env, never from code."""
from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "SmartBin API"
    app_env: str = "development"
    debug: bool = False
    cors_origins: str = "http://localhost:5173"
    database_url: str = ""   # wired up in Phase 3
    secret_key: str = ""     # wired up in Phase 5

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
