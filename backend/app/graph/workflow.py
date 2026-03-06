from langgraph.graph import StateGraph, END
from app.models.patient_state import PatientState

from app.agents.patient_context_agent import patient_context_agent
from app.agents.risk_assessment_agent import risk_assessment_agent
from app.agents.rule_engine_agent import rule_engine_agent
from app.agents.clinical_reasoning_agent import clinical_reasoning_agent
from app.agents.recommendation_agent import recommendation_agent


workflow = StateGraph(PatientState)

workflow.add_node("context", patient_context_agent)
workflow.add_node("risk", risk_assessment_agent)
workflow.add_node("rules", rule_engine_agent)
workflow.add_node("reasoning", clinical_reasoning_agent)
workflow.add_node("recommend", recommendation_agent)

workflow.set_entry_point("context")

workflow.add_edge("context", "risk")
workflow.add_edge("risk", "rules")
workflow.add_edge("rules", "reasoning")
workflow.add_edge("reasoning", "recommend")
workflow.add_edge("recommend", END)

graph = workflow.compile()