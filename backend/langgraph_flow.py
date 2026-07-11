from typing import TypedDict
from langgraph.graph import StateGraph, END
from groq_service import analyze_with_groq


class GraphState(TypedDict):
    text: str
    result: dict


def analyze_node(state: GraphState):
    result = analyze_with_groq(state["text"])
    return {
        "result": result
    }


workflow = StateGraph(GraphState)

workflow.add_node("analyze", analyze_node)

workflow.set_entry_point("analyze")

workflow.add_edge("analyze", END)

app = workflow.compile()