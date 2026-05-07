from langchain_core.tools import tool
from typing import Optional

@tool
def LogInteractionTool(doctor_name: str, interaction_type: str, notes: str, sentiment: Optional[str] = "neutral") -> str:
    """Log an interaction with a Healthcare Professional (HCP)."""
    # In a real scenario, this would save to the DB via an API call or DB session.
    return f"Successfully logged {interaction_type} interaction with {doctor_name}. Sentiment: {sentiment}."

@tool
def DoctorRecommendationTool(symptoms: str, specialty: Optional[str] = None) -> str:
    """Suggest appropriate doctor categories based on symptoms or specialty."""
    return "Based on your symptoms, we recommend consulting a specialist in Cardiology. Would you like me to find doctors in this category?"

@tool
def AppointmentSchedulerTool(doctor_id: int, date: str) -> str:
    """Manage appointment creation."""
    return f"Appointment scheduled with Doctor ID {doctor_id} on {date}."

@tool
def BrochureRecommendationTool(specialty: str) -> str:
    """Suggest healthcare brochures."""
    return f"I found 3 brochures related to {specialty}. Disclaimer: These are for educational purposes only."

@tool
def SummarizationTool(interaction_text: str) -> str:
    """Convert long interactions into concise summaries."""
    return "Summary: Discussed patient outcomes and new protocols. Follow up next month."

@tool
def HCPHistorySearchTool(doctor_name: str) -> str:
    """Retrieve past interactions and activities."""
    return f"Found 2 past interactions with {doctor_name}. Most recent was a call on Oct 12."
