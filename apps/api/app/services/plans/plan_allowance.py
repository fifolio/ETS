from app.constants.plans import PLANS


def plan_allowance(plan_id: str) -> int:
    """The monthly credits of a plan, or 0 for an unknown plan."""
    plan = next((item for item in PLANS if item.id == plan_id), None)
    return plan.subscription_credits if plan else 0
