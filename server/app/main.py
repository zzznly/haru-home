from fastapi import FastAPI

from app.common import health


def create_app() -> FastAPI:
    app = FastAPI(title="HaruHome API", version="0.1.0")
    app.include_router(health.router)
    return app


app = create_app()
