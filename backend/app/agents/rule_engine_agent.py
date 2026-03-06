def rule_engine_agent(state):

    alerts = state["alerts"]

    if state["spo2"] < 92:
        alerts.append("Possible hypoxia detected")

    if state["heart_rate"] > 110:
        alerts.append("Tachycardia detected")

    if state["stress_level"] == "high":
        alerts.append("High stress level detected")

    state["alerts"] = alerts

    return state