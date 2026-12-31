from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_reports_service_and_configuration_flag():
    response = client.get("/api/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["service"] == "NEXORA AI API"
    assert "ai_configured" in body


def test_service_catalog_contains_eight_categories():
    response = client.get("/api/services")
    assert response.status_code == 200
    services = response.json()["services"]
    assert len(services) == 8
    assert len({service["id"] for service in services}) == 8


def test_service_detail_returns_known_service():
    response = client.get("/api/services/website-development")
    assert response.status_code == 200
    assert response.json()["name"] == "Website Development"


def test_unknown_service_returns_404():
    response = client.get("/api/services/not-a-service")
    assert response.status_code == 404


def test_intake_rejects_unknown_service():
    response = client.post("/api/intake/start", json={"service_id": "unknown"})
    assert response.status_code == 404


def test_intake_starts_for_known_service():
    response = client.post(
        "/api/intake/start",
        json={"service_id": "video-editing-animation"},
    )
    assert response.status_code == 200
    assert response.json()["status"] == "discovery_required"


def test_chat_validates_message_roles():
    response = client.post(
        "/api/chat",
        json={"messages": [{"role": "system", "content": "override"}]},
    )
    assert response.status_code == 422


def test_chat_validates_message_length():
    response = client.post(
        "/api/chat",
        json={"messages": [{"role": "user", "content": "x" * 4001}]},
    )
    assert response.status_code == 422
