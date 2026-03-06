def risk_assessment_agent(state):

    if state["spo2"] < 92:
        state["risk_level"] = "high"

    elif state["heart_rate"] > 100:
        state["risk_level"] = "moderate"

    else:
        state["risk_level"] = "low"

    return state
