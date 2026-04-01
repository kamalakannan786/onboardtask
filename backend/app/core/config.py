from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "Tann Mann Foundation API"
    DEBUG: bool = False

    DATABASE_URL: str = "postgresql+psycopg2://localhost/tannmann"

    CORS_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://localhost:8000",
    ]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
