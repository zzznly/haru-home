from collections.abc import Iterator
from functools import lru_cache

from sqlalchemy import Engine, create_engine
from sqlalchemy.orm import DeclarativeBase, Session

from app.common.config import get_settings


class Base(DeclarativeBase):
    """모든 모델의 부모. Alembic 이 이 metadata 를 읽는다."""


@lru_cache
def get_engine() -> Engine:
    return create_engine(get_settings().database_url, pool_pre_ping=True)


def get_session() -> Iterator[Session]:
    """요청 하나에 세션 하나. 커밋은 서비스 함수가 한다."""
    with Session(get_engine(), expire_on_commit=False) as session:
        yield session
