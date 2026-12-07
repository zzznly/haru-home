"""OpenAPI 스펙을 server/openapi.json 으로 내보낸다. 앱이 이 파일에서 타입을 만든다.

실행: uv run python -m scripts.export_openapi
"""

import json
from pathlib import Path

from app.main import app

OUTPUT = Path(__file__).resolve().parent.parent / "openapi.json"

if __name__ == "__main__":
    OUTPUT.write_text(json.dumps(app.openapi(), ensure_ascii=False, indent=2) + "\n")
    print(f"wrote {OUTPUT}")
