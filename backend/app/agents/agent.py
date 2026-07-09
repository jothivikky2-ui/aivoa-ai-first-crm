from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, END
from typing import TypedDict
import os

print("GROQ KEY =", os.getenv("GROQ_API_KEY"))
llm = ChatGroq(
    model="llama-3.1-8b-instant",
    api_key=os.getenv("GROQ_API_KEY")
)


class AgentState(TypedDict):
    input: str
    output: str


def ai_response(state: AgentState):
 from langchain_core.messages import SystemMessage, HumanMessage

def ai_response(state: AgentState):
    prompt = f"""
You are an AI Healthcare CRM Assistant.

Analyze the following HCP interaction and respond professionally.

Use this format:

Interaction Summary:
- Write a short summary.

Key Details:
- Hospital:
- Doctor:
- Discussion:
- Sentiment:

Recommended Follow-up:
1.
2.
3.

Interaction:
{state["input"]}
"""

    response = llm.invoke(prompt)

    return {"output": response.content}

graph = StateGraph(AgentState)

graph.add_node("assistant", ai_response)

graph.set_entry_point("assistant")

graph.add_edge("assistant", END)

app = graph.compile()