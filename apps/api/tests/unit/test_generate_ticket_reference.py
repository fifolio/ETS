import re

from app.services.help.generate_ticket_reference import generate_ticket_reference


def test_a_reference_has_the_prefix_and_six_unambiguous_characters():
    assert re.fullmatch(r"HT-[A-HJ-NP-Z2-9]{6}", generate_ticket_reference())


def test_references_differ():
    assert len({generate_ticket_reference() for _ in range(100)}) > 95
