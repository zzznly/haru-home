from collections.abc import Iterator

import pytest
from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient
from testcontainers.community.postgres import PostgresContainer

from app.common.config import get_settings
from app.common.db import get_engine


@pytest.fixture(scope="session")
def database_url() -> Iterator[str]:
    """운영과 같은 이미지의 Postgres 를 띄우고 마이그레이션을 끝까지 적용한다."""
    with PostgresContainer("pgvector/pgvector:pg16", driver="psycopg") as postgres:
        url = postgres.get_connection_url()
        with pytest.MonkeyPatch.context() as env:
            env.setenv("DATABASE_URL", url)
            get_settings.cache_clear()
            get_engine.cache_clear()
            command.upgrade(Config("alembic.ini"), "head")
            yield url
            get_engine().dispose()
        get_settings.cache_clear()
        get_engine.cache_clear()


@pytest.fixture
def client(database_url: str) -> Iterator[TestClient]:
    from app.main import app

    with TestClient(app) as test_client:
        yield test_client
