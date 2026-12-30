"""NEXORA AI API foundation.

This scaffold intentionally does not generate estimates or approve proposals.
Those actions will be added only after approved rate-card and authorization
workflows are implemented.
"""
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from .services import SERVICE_CATALOG

app = FastAPI(
    title="NEXORA AI API",
    description="Intelligent Project Management. Simplified.",
    version="0.1.0",
)


class IntakeStartRequest(BaseModel):
    service_id: str = Field(min_length=2, max_length=80)


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "NEXORA AI API"}


@app.get("/api/services")
def list_services() -> dict[str, list[dict]]:
    return {"services": SERVICE_CATALOG}


@app.get("/api/services/{service_id}")
def get_service(service_id: str) -> dict:
    for service in SERVICE_CATALOG:
        if service["id"] == service_id:
            return service
    raise HTTPException(status_code=404, detail="Service category not found")


@app.post("/api/intake/start")
def start_intake(request: IntakeStartRequest) -> dict:
    for service in SERVICE_CATALOG:
        if service["id"] == request.service_id:
            return {
                "status": "discovery_required",
                "service": service,
                "message": "Service selected. Structured discovery and conversation persistence are the next implementation step.",
            }
    raise HTTPException(status_code=404, detail="Service category not found")
