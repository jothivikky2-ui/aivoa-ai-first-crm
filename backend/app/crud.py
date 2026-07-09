from sqlalchemy.orm import Session
from app import models, schemas


def create_interaction(db: Session, interaction: schemas.HCPInteractionCreate):
    db_interaction = models.HCPInteraction(**interaction.model_dump())
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction


def get_all_interactions(db: Session):
    return db.query(models.HCPInteraction).all()


def get_interaction(db: Session, interaction_id: int):
    return (
        db.query(models.HCPInteraction)
        .filter(models.HCPInteraction.id == interaction_id)
        .first()
    )


def update_interaction(
    db: Session,
    interaction_id: int,
    interaction: schemas.HCPInteractionCreate,
):
    db_interaction = (
        db.query(models.HCPInteraction)
        .filter(models.HCPInteraction.id == interaction_id)
        .first()
    )

    if not db_interaction:
        return None

    db_interaction.hcp_name = interaction.hcp_name
    db_interaction.interaction_type = interaction.interaction_type
    db_interaction.interaction_date = interaction.interaction_date
    db_interaction.interaction_time = interaction.interaction_time
    db_interaction.attendees = interaction.attendees
    db_interaction.topics_discussed = interaction.topics_discussed
    db_interaction.materials_shared = interaction.materials_shared
    db_interaction.samples_distributed = interaction.samples_distributed
    db_interaction.sentiment = interaction.sentiment
    db_interaction.outcomes = interaction.outcomes
    db_interaction.follow_up = interaction.follow_up

    db.commit()
    db.refresh(db_interaction)

    return db_interaction


def delete_interaction(db: Session, interaction_id: int):
    interaction = (
        db.query(models.HCPInteraction)
        .filter(models.HCPInteraction.id == interaction_id)
        .first()
    )

    if interaction:
        db.delete(interaction)
        db.commit()

    return interaction


def search_interactions(db: Session, keyword: str):
    return (
        db.query(models.HCPInteraction)
        .filter(models.HCPInteraction.hcp_name.contains(keyword))
        .all()
    )