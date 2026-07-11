from database.database import engine, Base
from models.interaction import Interaction
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.interaction import router

app = FastAPI(
    title="AI HCP CRM",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/")
def home():
    return {
        "message": "AI HCP CRM Backend is Running 🚀"
    }