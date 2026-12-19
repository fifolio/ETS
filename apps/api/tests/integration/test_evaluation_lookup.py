import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.schemas.match_result import MatchResult
from app.schemas.verdict import Verdict
from app.services.evaluations.hash_job_url import hash_job_url

pytestmark = pytest.mark.usefixtures("logged_in")

client = TestClient(app)

TARGET = "app.routers.evaluations.lookup_evaluation.find_evaluation_result"
RESULT = MatchResult(
    verdict=Verdict.SMASH,
    score=82,
    summary="Strong fit.",
    matching_skills=["React"],
    missing_skills=[],
    red_flags=[],
)


def test_a_page_evaluated_before_is_returned_and_marked_as_stored(monkeypatch):
    asked = []

    def fake(user_id, url_hash):
        asked.append((user_id, url_hash))
        return RESULT

    monkeypatch.setattr(TARGET, fake)

    response = client.get(
        "/evaluations/lookup", params={"url": "https://example.com/jobs/1?utm_source=x"}
    )

    body = response.json()
    assert response.status_code == 200
    assert body["found"] is True
    assert body["result"]["already_evaluated"] is True and body["result"]["score"] == 82
    assert asked == [("user-1", hash_job_url("https://example.com/jobs/1"))]


def test_a_page_never_evaluated_is_reported_as_not_found(monkeypatch):
    monkeypatch.setattr(TARGET, lambda user_id, url_hash: None)

    response = client.get("/evaluations/lookup", params={"url": "https://example.com/jobs/2"})

    assert response.status_code == 200
    assert response.json() == {"found": False, "result": None}


def test_a_request_without_a_url_is_rejected():
    assert client.get("/evaluations/lookup").status_code == 422