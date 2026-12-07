from fastapi.testclient import TestClient
from sqlalchemy import create_engine

from app.common.db import get_session
from app.main import app


def test_헬스체크는_DB가_연결되어_있으면_ok를_돌려준다(client: TestClient) -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "commit": "local"}


def test_헬스체크는_DB에_연결할_수_없으면_503을_돌려준다(client: TestClient) -> None:
    unreachable = create_engine("postgresql+psycopg://nobody:nobody@127.0.0.1:1/none")

    def broken_session():
        from sqlalchemy.orm import Session

        with Session(unreachable) as session:
            yield session

    app.dependency_overrides[get_session] = broken_session
    try:
        response = client.get("/health")
    finally:
        app.dependency_overrides.clear()

    assert response.status_code == 503
