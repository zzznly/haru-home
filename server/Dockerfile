# 빌드: 잠긴 의존성(uv.lock)만 .venv 에 설치한다.
FROM python:3.15-slim AS build
COPY --from=ghcr.io/astral-sh/uv:0.13.12 /uv /bin/uv
WORKDIR /app
ENV UV_COMPILE_BYTECODE=1 UV_LINK_MODE=copy UV_PYTHON_DOWNLOADS=never
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

# 실행
FROM python:3.15-slim
WORKDIR /app
RUN useradd --system --no-create-home haruhome
COPY --from=build /app/.venv .venv
COPY alembic.ini ./
COPY migrations migrations
COPY app app
ARG GIT_SHA=local
ENV GIT_SHA=${GIT_SHA} PATH="/app/.venv/bin:$PATH" PYTHONUNBUFFERED=1
USER haruhome
EXPOSE 8000
# 뜰 때 마이그레이션을 적용한 뒤 서버를 시작한다. Caddy 뒤에 있으므로 전달 헤더를 믿는다.
CMD ["sh", "-c", "alembic upgrade head && exec uvicorn app.main:app --host 0.0.0.0 --port 8000 --proxy-headers --forwarded-allow-ips='*'"]
