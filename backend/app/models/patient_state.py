from typing import TypedDict, List


class PatientState(TypedDict):

    age: int
    symptoms: List[str]
    heart_rate: int
    spo2: int
    stress_level: str

    alerts: List[str]
    risk_level: str
    recommendations: List[str]

    clinical_reasoning: str
    rag_context: str