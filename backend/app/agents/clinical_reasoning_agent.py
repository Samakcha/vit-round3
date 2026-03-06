from app.services.llm_service import invoke_llm
from app.services.retriever_service import retrieve_patient_context


def clinical_reasoning_agent(state):

    query = f"""
    patient symptoms {state['symptoms']}
    patient age {state['age']}
    """

    rag_context = retrieve_patient_context(query)

    state["rag_context"] = rag_context

    prompt = f"""
    You are a clinical decision support AI.

    Patient Data:
    Age: {state['age']}
    Symptoms: {state['symptoms']}
    Heart Rate: {state['heart_rate']}
    SpO2: {state['spo2']}

    Patient Medical History:
    {rag_context}

    Alerts:
    {state['alerts']}

    Provide clinical reasoning.
    """

    response = invoke_llm(prompt)

    state["clinical_reasoning"] = response

    return state