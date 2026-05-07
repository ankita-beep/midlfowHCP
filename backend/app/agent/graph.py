from typing import TypedDict, Annotated, Sequence
import operator
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage, ToolMessage, SystemMessage
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
import json

from app.agent.tools import (
    LogInteractionTool,
    DoctorRecommendationTool,
    AppointmentSchedulerTool,
    BrochureRecommendationTool,
    SummarizationTool,
    HCPHistorySearchTool
)
from langchain_groq import ChatGroq
from app.core.config import settings

tools = [
    LogInteractionTool,
    DoctorRecommendationTool,
    AppointmentSchedulerTool,
    BrochureRecommendationTool,
    SummarizationTool,
    HCPHistorySearchTool
]

# Initialize LLM
llm = ChatGroq(
    model="llama-3.1-8b-instant", 
    groq_api_key=settings.GROQ_API_KEY,
    temperature=0.1
)

# Bind tools to LLM
llm_with_tools = llm.bind_tools(tools)

class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], operator.add]

HEALTHCARE_KNOWLEDGE_BASE = {
    "symptoms": {
        "chest pain": "Cardiology",
        "shortness of breath": "Cardiology",
        "headache": "Neurology",
        "seizures": "Neurology",
        "skin rash": "Dermatology",
        "acne": "Dermatology",
        "fever in children": "Pediatrics",
        "cough in children": "Pediatrics",
        "joint pain": "Orthopedics",
        "bone fracture": "Orthopedics",
        "abdominal pain": "General Medicine",
        "flu symptoms": "General Medicine",
        "pregnancy query": "Gynecology",
        "anxiety": "Psychiatry",
        "depression": "Psychiatry"
    },
    "disclaimer": "DISCLAIMER: This AI provide educational healthcare guidance only. It is NOT a medical diagnosis, treatment advice, or a replacement for professional consultation. ALWAYS consult with a licensed healthcare professional for medical concerns."
}

SYSTEM_PROMPT = f"""You are the MediFlow AI Healthcare Assistant. 

GOAL: Provide educational healthcare guidance, explain specializations, and help with CRM tasks.

SAFETY RULES:
1. NEVER diagnose or prescribe.
2. ALWAYS include the medical disclaimer.
3. RECOMMEND professional consultation.
4. GUIDANCE: If symptoms are mentioned, suggest the appropriate specialist from the list below.

SPECIALIZATION MAPPING:
{json.dumps(HEALTHCARE_KNOWLEDGE_BASE["symptoms"], indent=2)}

DISCLAIMER:
{HEALTHCARE_KNOWLEDGE_BASE["disclaimer"]}
"""

def call_model(state):
    messages = state["messages"]
    
    # If this is the start, ensure the system prompt is present
    if len(messages) > 0 and not any(isinstance(m, SystemMessage) for m in messages):
        messages = [SystemMessage(content=SYSTEM_PROMPT)] + messages
    
    response = llm_with_tools.invoke(messages)
    return {"messages": [response]}

# Define the ToolNode
tool_node = ToolNode(tools)

def should_continue(state):
    messages = state["messages"]
    last_message = messages[-1]
    if last_message.tool_calls:
        return "action"
    return "end"

workflow = StateGraph(AgentState)

workflow.add_node("agent", call_model)
workflow.add_node("action", tool_node)

workflow.set_entry_point("agent")

workflow.add_conditional_edges(
    "agent",
    should_continue,
    {
        "action": "action",
        "end": END
    }
)

workflow.add_edge("action", "agent")

app_graph = workflow.compile()
