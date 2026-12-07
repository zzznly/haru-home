from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """환경 변수에서 읽는 설정. 로컬 기본값은 infra/docker-compose.yml 의 Postgres 와 맞춘다."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://haruhome:haruhome@localhost:5432/haruhome"
    # 배포된 커밋. 이미지를 빌드할 때 CI 가 넣는다.
    git_sha: str = "local"


@lru_cache
def get_settings() -> Settings:
    return Settings()
