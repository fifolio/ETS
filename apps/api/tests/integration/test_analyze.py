import pytest
from fastapi.testclient import TestClient

from app.dependencies.get_current_user import get_current_user
from app.main import app
from app.schemas.match_result import MatchResult
from app.schemas.verdict import Verdict
from app.types.authenticated_user import AuthenticatedUser
from app.types.stored_cv import StoredCV

pytestmark = pytest.mark.usefixtures("logged_in")

client = TestClient(app)

VALID_PAYLOAD = {
    "job_text": "We are hiring a React developer to build our web app. " * 3,
    "job_url": "https://example.com/jobs/1",
    "job_title": "React Developer",
}

FAKE_CV = StoredCV("row-1", "cv.pdf", "Jane Doe, frontend developer. " * 10)

FAKE_RESULT = MatchResult(
    verdict=Verdict.SMASH,
    score=82,
    summary="Strong fit for this role.",
    matching_skills=["React"],
    missing_skills=[],
    red_flags=[],
)


@pytest.fixture(autouse=True)
def credits(monkeypatch):
    log = []
    monkeypatch.setattr(
        "app.routers.analyze.ensure_credit_account",
        lambda user_id, now: log.append(("ensure", user_id)),
    )
    monkeypatch.setattr(
        "app.routers.analyze.reserve_credits",
        lambda user_id: log.append(("reserve", user_id)) or [("subscription", 1)],
    )
    monkeypatch.setattr(
        "app.routers.analyze.refund_credits",
        lambda user_id, steps: log.append(("refund", user_id, steps)),
    )
    return log


@pytest.fixture
def stored_cv(monkeypatch):
    monkeypatch.setattr("app.routers.analyze.get_cv", lambda user_id: FAKE_CV)


@pytest.fixture(autouse=True)
def nothing_evaluated_before(monkeypatch):
    monkeypatch.setattr("app.routers.analyze.find_previous_evaluation", lambda user_id, url: None)


@pytest.fixture
def extension_uses(monkeypatch):
    calls = []
    monkeypatch.setattr(
        "app.routers.analyze.record_extension_use",
        lambda user_id, install_id, counted: calls.append((user_id, install_id, counted)),
    )
    return calls


@pytest.fixture(autouse=True)
def install_registered(monkeypatch):
    monkeypatch.setattr(
        "app.routers.analyze.find_extension_id", lambda user_id, install_id: "row-1"
    )


@pytest.fixture(autouse=True)
def job_board_allowed(monkeypatch):
    monkeypatch.setattr("app.routers.analyze.is_job_url_allowed", lambda user, url: True)


def test_the_candidates_preferences_are_sent_to_the_model_with_the_cv(
    monkeypatch, stored_cv, logged_in
):
    seen = []
    user = AuthenticatedUser(
        "user-1",
        "Jane Doe",
        "jane.doe@example.com",
        True,
        {"role": "Data Scientist", "currentLocation": "Tunis"},
        [],
        "students",
    )
    app.dependency_overrides[get_current_user] = lambda: user
    monkeypatch.setattr(
        "app.routers.analyze.analyze",
        lambda cv, job, language="English": seen.append(cv) or FAKE_RESULT,
    )
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)

    client.post("/analyze", json=VALID_PAYLOAD)

    assert "Data Scientist" in seen[0] and "Tunis" in seen[0] and "CANDIDATE CV" in seen[0]


def test_without_preferences_the_cv_is_sent_alone(monkeypatch, stored_cv, logged_in):
    seen = []
    monkeypatch.setattr(
        "app.routers.analyze.analyze",
        lambda cv, job, language="English": seen.append(cv) or FAKE_RESULT,
    )
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)

    client.post("/analyze", json=VALID_PAYLOAD)

    assert "CANDIDATE PREFERENCES" not in seen[0]


def test_analyze_returns_the_verdict_and_records_the_evaluation(monkeypatch, stored_cv):
    recorded = []
    monkeypatch.setattr(
        "app.routers.analyze.analyze", lambda cv, job, language="English": FAKE_RESULT
    )
    monkeypatch.setattr(
        "app.routers.analyze.record_evaluation", lambda *args: recorded.append(args)
    )

    response = client.post("/analyze", json=VALID_PAYLOAD)

    assert response.status_code == 200
    body = response.json()
    assert body["verdict"] == "smash"
    assert body["already_evaluated"] is False
    user, result, job_url, job_title, job_text, install_id = recorded[0]
    assert user.id == "user-1"
    assert result == FAKE_RESULT
    assert (job_url, job_title) == (VALID_PAYLOAD["job_url"], VALID_PAYLOAD["job_title"])
    assert job_text == VALID_PAYLOAD["job_text"]
    assert install_id is None


def test_a_page_evaluated_before_returns_the_stored_result_and_counts_nothing(
    monkeypatch, stored_cv
):
    calls = []
    monkeypatch.setattr(
        "app.routers.analyze.find_previous_evaluation", lambda user_id, url: FAKE_RESULT
    )
    monkeypatch.setattr(
        "app.routers.analyze.analyze",
        lambda cv, job, language="English": calls.append("analyze"),
    )
    monkeypatch.setattr(
        "app.routers.analyze.record_evaluation", lambda *args: calls.append("record")
    )

    response = client.post("/analyze", json=VALID_PAYLOAD)

    assert response.status_code == 200
    body = response.json()
    assert body["already_evaluated"] is True
    assert (body["verdict"], body["score"]) == ("smash", 82)
    assert calls == []  # no AI call and nothing recorded


def test_the_previous_evaluation_check_uses_the_user_and_the_url_of_the_request(
    monkeypatch, stored_cv
):
    asked = []

    def fake_lookup(user_id, url):
        asked.append((user_id, url))
        return FAKE_RESULT

    monkeypatch.setattr("app.routers.analyze.find_previous_evaluation", fake_lookup)

    client.post("/analyze", json=VALID_PAYLOAD)

    assert asked == [("user-1", "https://example.com/jobs/1")]


def test_analyze_without_cv_returns_404(monkeypatch):
    monkeypatch.setattr("app.routers.analyze.get_cv", lambda user_id: None)
    response = client.post("/analyze", json=VALID_PAYLOAD)
    assert response.status_code == 404
    assert response.json()["code"] == "cv_missing"


def test_analyze_rejects_short_job_text():
    assert client.post("/analyze", json={"job_text": "too short"}).status_code == 422


def test_analyze_model_failure_returns_502(monkeypatch, stored_cv):
    def boom(cv, job, language="English"):
        raise ValueError("model exploded")

    monkeypatch.setattr("app.routers.analyze.analyze", boom)
    assert client.post("/analyze", json=VALID_PAYLOAD).status_code == 502


def test_analyze_missing_key_returns_503(monkeypatch, stored_cv):
    def no_key(cv, job, language="English"):
        raise RuntimeError("GROQ_API_KEY is not set")

    monkeypatch.setattr("app.routers.analyze.analyze", no_key)
    assert client.post("/analyze", json=VALID_PAYLOAD).status_code == 503


def test_the_install_id_header_reaches_the_bookkeeping(monkeypatch, stored_cv):
    recorded = []
    monkeypatch.setattr(
        "app.routers.analyze.analyze", lambda cv, job, language="English": FAKE_RESULT
    )
    monkeypatch.setattr(
        "app.routers.analyze.record_evaluation", lambda *args: recorded.append(args)
    )

    client.post("/analyze", json=VALID_PAYLOAD, headers={"X-ETS-Install-Id": "install-12345678"})

    assert recorded[0][-1] == "install-12345678"


def test_a_page_evaluated_before_only_updates_the_last_use_of_the_install(
    monkeypatch, stored_cv, extension_uses
):
    monkeypatch.setattr(
        "app.routers.analyze.find_previous_evaluation", lambda user_id, url: FAKE_RESULT
    )

    client.post("/analyze", json=VALID_PAYLOAD, headers={"X-ETS-Install-Id": "install-12345678"})

    assert extension_uses == [("user-1", "install-12345678", False)]


def test_a_request_without_the_header_has_no_install(monkeypatch, stored_cv, extension_uses):
    monkeypatch.setattr(
        "app.routers.analyze.find_previous_evaluation", lambda user_id, url: FAKE_RESULT
    )

    client.post("/analyze", json=VALID_PAYLOAD)

    assert extension_uses == [("user-1", None, False)]


def test_an_install_that_was_removed_is_refused(monkeypatch, stored_cv):
    monkeypatch.setattr("app.routers.analyze.find_extension_id", lambda user_id, install_id: None)

    response = client.post(
        "/analyze", json=VALID_PAYLOAD, headers={"X-ETS-Install-Id": "install-12345678"}
    )

    assert response.status_code == 403
    assert "removed" in response.json()["detail"]
    assert response.json()["code"] == "extension_removed"


def test_a_registered_install_is_accepted(monkeypatch, stored_cv):
    monkeypatch.setattr(
        "app.routers.analyze.analyze", lambda cv, job, language="English": FAKE_RESULT
    )
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)

    response = client.post(
        "/analyze", json=VALID_PAYLOAD, headers={"X-ETS-Install-Id": "install-12345678"}
    )

    assert response.status_code == 200


def test_a_request_without_an_install_id_is_not_checked(monkeypatch, stored_cv):
    def fail(user_id, install_id):
        raise AssertionError("must not be looked up")

    monkeypatch.setattr("app.routers.analyze.find_extension_id", fail)
    monkeypatch.setattr(
        "app.routers.analyze.analyze", lambda cv, job, language="English": FAKE_RESULT
    )
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)

    assert client.post("/analyze", json=VALID_PAYLOAD).status_code == 200


def test_a_page_outside_the_users_job_boards_is_refused(monkeypatch, stored_cv):
    calls = []
    monkeypatch.setattr("app.routers.analyze.is_job_url_allowed", lambda user, url: False)
    monkeypatch.setattr(
        "app.routers.analyze.analyze",
        lambda cv, job, language="English": calls.append("analyze"),
    )

    response = client.post("/analyze", json=VALID_PAYLOAD)

    assert response.status_code == 403
    assert "job board" in response.json()["detail"]
    assert response.json()["code"] == "job_board_not_enabled"
    assert calls == []


def test_the_job_board_check_gets_the_user_and_the_page_address(monkeypatch, stored_cv):
    asked = []

    def fake_check(user, url):
        asked.append((user.id, url))
        return True

    monkeypatch.setattr("app.routers.analyze.is_job_url_allowed", fake_check)
    monkeypatch.setattr(
        "app.routers.analyze.analyze", lambda cv, job, language="English": FAKE_RESULT
    )
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)

    client.post("/analyze", json=VALID_PAYLOAD)

    assert asked == [("user-1", "https://example.com/jobs/1")]


def test_a_request_without_a_job_url_is_rejected(stored_cv):
    payload = {"job_text": VALID_PAYLOAD["job_text"]}

    assert client.post("/analyze", json=payload).status_code == 422


def test_out_of_credits_returns_402_without_calling_the_model(monkeypatch, stored_cv):
    calls = []
    monkeypatch.setattr("app.routers.analyze.reserve_credits", lambda user_id: None)
    monkeypatch.setattr(
        "app.routers.analyze.analyze",
        lambda cv, job, language="English": calls.append("analyze"),
    )

    response = client.post("/analyze", json=VALID_PAYLOAD)

    assert response.status_code == 402
    assert "out of credits" in response.json()["detail"]
    assert response.json()["code"] == "out_of_credits"
    assert calls == []


def test_the_credit_account_is_set_up_and_a_credit_is_reserved_before_the_model_runs(
    monkeypatch, stored_cv, credits
):
    def fake_analyze(cv, job, language="English"):
        credits.append(("analyze",))
        return FAKE_RESULT

    monkeypatch.setattr("app.routers.analyze.analyze", fake_analyze)
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)

    client.post("/analyze", json=VALID_PAYLOAD)

    assert [entry[0] for entry in credits] == ["ensure", "reserve", "analyze"]


def test_a_successful_evaluation_keeps_the_credit_spent(monkeypatch, stored_cv, credits):
    monkeypatch.setattr(
        "app.routers.analyze.analyze", lambda cv, job, language="English": FAKE_RESULT
    )
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)

    client.post("/analyze", json=VALID_PAYLOAD)

    assert not any(entry[0] == "refund" for entry in credits)


def test_a_failed_model_call_refunds_the_credit(monkeypatch, stored_cv, credits):
    def boom(cv, job, language="English"):
        raise ValueError("model exploded")

    monkeypatch.setattr("app.routers.analyze.analyze", boom)

    assert client.post("/analyze", json=VALID_PAYLOAD).status_code == 502
    assert ("refund", "user-1", [("subscription", 1)]) in credits


def test_a_missing_ai_key_refunds_the_credit(monkeypatch, stored_cv, credits):
    def no_key(cv, job, language="English"):
        raise RuntimeError("GROQ_API_KEY is not set")

    monkeypatch.setattr("app.routers.analyze.analyze", no_key)

    assert client.post("/analyze", json=VALID_PAYLOAD).status_code == 503
    assert ("refund", "user-1", [("subscription", 1)]) in credits


def test_a_page_evaluated_before_costs_no_credit(monkeypatch, stored_cv, credits):
    monkeypatch.setattr(
        "app.routers.analyze.find_previous_evaluation", lambda user_id, url: FAKE_RESULT
    )

    client.post("/analyze", json=VALID_PAYLOAD)

    assert credits == []


def test_a_evaluation_is_announced_in_the_notifications(monkeypatch, stored_cv):
    sent = []
    monkeypatch.setattr(
        "app.routers.analyze.analyze", lambda cv, job, language="English": FAKE_RESULT
    )
    monkeypatch.setattr("app.routers.analyze.record_evaluation", lambda *args: None)
    monkeypatch.setattr("app.routers.analyze.notify_user", lambda *args: sent.append(args))

    client.post("/analyze", json=VALID_PAYLOAD)

    assert sent and sent[0][:2] == ("user-1", "evaluation_completed")
