FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim

WORKDIR /server

COPY pyproject.toml uv.lock ./

RUN uv sync --locked --no-dev --no-install-project

COPY . .

ENV PATH="/server/.venv/bin:$PATH"

CMD ["sh", "-c", "uvicorn src.main:app --host 0.0.0.0 --port ${PORT:-8000}"]