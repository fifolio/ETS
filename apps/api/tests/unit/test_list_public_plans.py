from app.services.plans.list_public_plans import list_public_plans
from app.types.job_board import JobBoard

BOARDS = [
    JobBoard("linkedin", "LinkedIn", "https://www.linkedin.com/jobs", "students"),
    JobBoard("indeed", "Indeed", "https://www.indeed.com", "careershift"),
    JobBoard("glassdoor", "Glassdoor", "https://www.glassdoor.com/Job", "careershift"),
    JobBoard("wellfound", "Wellfound", "https://wellfound.com/jobs", "urgent"),
]


def test_lists_the_three_plans_from_lowest_to_highest():
    plans = list_public_plans(BOARDS)

    assert [plan.id for plan in plans] == ["students", "careershift", "urgent"]
    assert [plan.name for plan in plans] == ["Students", "Career Shift", "Urgent"]


def test_each_plan_shows_how_many_job_boards_it_includes():
    counts = {plan.id: plan.job_board_count for plan in list_public_plans(BOARDS)}

    assert counts == {"students": 1, "careershift": 3, "urgent": 4}


def test_each_plan_shows_its_price_and_monthly_credits():
    plans = {plan.id: plan for plan in list_public_plans(BOARDS)}

    assert (plans["students"].price_usd_per_month, plans["students"].monthly_credits) == (0.0, 15)
    assert (plans["careershift"].price_usd_per_month, plans["careershift"].monthly_credits) == (
        7.0,
        150,
    )
    assert (plans["urgent"].price_usd_per_month, plans["urgent"].monthly_credits) == (14.0, 300)
