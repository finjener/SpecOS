# Stack Profile: Python + FastAPI + SQLAlchemy / Alembic

**Profile ID:** `python-fastapi-sql`  
**Use When:** Backend uses Python 3.11+, FastAPI, Pydantic v2, and SQLAlchemy/Alembic.

---

## Mandatory Runtime & Modularity Shields
1. **Thin Routers (`≤ 200L`):** Keep FastAPI route handlers strictly for auth, dependency injection, and schema binding; move business logic into `services/<domain>/` (`≤ 350L`).
2. **Single-Source Schemas:** Define Pydantic request/response models once per domain (`schemas/<domain>.py`); never duplicate validation dicts across routers.
3. **Reversible Migrations:** Every Alembic migration must implement both `upgrade()` and `downgrade()` and be tested against a clean DB.
4. **Async Session Safety:** Never share an `AsyncSession` across concurrent `asyncio.gather()` tasks or background tasks after the request context closes.
5. **Import Cycle & Lint Discipline:** Run `python3 -m py_compile`, `ruff`/`mypy`, and `pytest` contract tests (200/400/403) before client integration.
