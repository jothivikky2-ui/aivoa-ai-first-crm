from app.agents.agent import app


def ask_ai(prompt: str):
    result = app.invoke({
        "input": prompt
    })

    return result["output"]