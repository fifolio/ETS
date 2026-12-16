from app.constants.plans import PLANS
from app.types.plan_definition import PlanDefinition


def find_plan(plan_id: str) -> PlanDefinition | None:
    aliases = {"explore": "students", "nextmove": "careershift"}
    normalized = aliases.get(plan_id, plan_id)
    return next((plan for plan in PLANS if plan.id == normalized), None)
