from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.database import get_db
from app import crud, schemas
from app.services.ai_service import ask_ai

router = APIRouter(
    prefix="/interactions",
    tags=["HCP Interactions"]
)


class AIRequest(BaseModel):
    prompt: str


# ---------------- CREATE ----------------
@router.post("/", response_model=schemas.HCPInteractionResponse)
def create_interaction(
    interaction: schemas.HCPInteractionCreate,
    db: Session = Depends(get_db)
):
    return crud.create_interaction(db, interaction)


# ---------------- READ ----------------
@router.get("/", response_model=list[schemas.HCPInteractionResponse])
def get_interactions(db: Session = Depends(get_db)):
    return crud.get_all_interactions(db)


# ---------------- UPDATE ----------------
@router.put("/{interaction_id}", response_model=schemas.HCPInteractionResponse)
def update_interaction(
    interaction_id: int,
    interaction: schemas.HCPInteractionCreate,
    db: Session = Depends(get_db)
):
    return crud.update_interaction(
        db,
        interaction_id,
        interaction
    )


# ---------------- DELETE ----------------
@router.delete("/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db)
):
    crud.delete_interaction(db, interaction_id)

    return {
        "message": "Deleted Successfully"
    }


# ---------------- SEARCH ----------------
@router.get("/search/{keyword}")
def search_interactions(
    keyword: str,
    db: Session = Depends(get_db)
):
    return crud.search_interactions(db, keyword)


# ---------------- AI ----------------
@router.post("/ask-ai")
def ask_ai_endpoint(request: AIRequest):
    response = ask_ai(request.prompt)

    return {
        "response": response
    }