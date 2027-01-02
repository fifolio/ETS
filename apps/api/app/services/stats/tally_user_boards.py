from collections import Counter

from appwrite.query import Query

from app.services.stats.tally_boards import tally_boards


def tally_user_boards(user_id: str) -> Counter[str]:
    return tally_boards([Query.equal("userId", user_id)])
