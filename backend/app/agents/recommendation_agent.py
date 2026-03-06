from app.services.llm_service import invoke_llm


def recommendation_agent(state):

    prompt = f"""
    You are an AI clinical assistant.

    Patient Data:
    Age: {state['age']}
    Symptoms: {state['symptoms']}
    Heart Rate: {state['heart_rate']}
    SpO2: {state['spo2']}
    Stress Level: {state['stress_level']}

    Clinical Reasoning:
    {state['clinical_reasoning']}

    Provide 3 short medical recommendations for the doctor.
    """

    response = invoke_llm(prompt)

    state["recommendations"] = [response]

    return state