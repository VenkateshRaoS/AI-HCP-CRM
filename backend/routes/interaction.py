from fastapi import APIRouter
from database.database import SessionLocal
from models.interaction import Interaction
from groq_service import analyze_with_groq

router = APIRouter()


@router.post("/analyze")
def analyze_interaction(data: dict):

    text = data.get("interaction", "")

    result = analyze_with_groq(text)

    return result


@router.post("/save")
def save_interaction(data: dict):

    db = SessionLocal()

    interaction = Interaction(
        hcp_name=data.get("hcp_name"),
        interaction_type=data.get("interaction_type"),
        date=data.get("date"),
        attendees=data.get("attendees"),
        topic=data.get("topic"),
        materials_shared=data.get("materials_shared"),
        samples=data.get("samples"),
        sentiment=data.get("sentiment"),
        follow_up=data.get("follow_up"),
        notes=data.get("notes"),
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    db.close()

    return {
        "message": "Interaction Saved Successfully ✅"
    }