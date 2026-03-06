COMMON_DRUGS = [
    "paracetamol",
    "metformin",
    "amlodipine",
    "atorvastatin",
    "ibuprofen",
    "aspirin",
    "amoxicillin"
]

DOSAGE_KEYWORDS = [
    "mg",
    "tablet",
    "capsule",
    "dose",
    "once daily",
    "twice daily"
]


def should_add_disclaimer(text: str):

    text = text.lower()

    if any(drug in text for drug in COMMON_DRUGS):
        return True

    if any(keyword in text for keyword in DOSAGE_KEYWORDS):
        return True

    return False