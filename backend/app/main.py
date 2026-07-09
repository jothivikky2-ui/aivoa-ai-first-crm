from app.routers import interactions
from app.database import engine
from app import models

from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()
app = FastAPI(
    title="AIVOA AI CRM API",
    version="1.0.0"
)

# Groq Client
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create Database Tables
models.Base.metadata.create_all(bind=engine)

# Include Router
app.include_router(interactions.router)

# Home API
@app.get("/")
def home():
    return {
        "message": "AIVOA AI CRM Backend Running Successfully"
    }

# Health Check
@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

# AI Assistant
@app.post("/ask-ai")
def ask_ai(data: dict = Body(...)):
    prompt = data["prompt"]

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {
                "role": "system",
                "content": "You are an AI CRM Assistant. Summarize the HCP interaction and suggest the next follow-up."
            },
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return {
        "answer": response.choices[0].message.content
    }