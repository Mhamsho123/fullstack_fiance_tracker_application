from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from model import Base
from database import engine
from routes import routes

origins = [
    "http://127.0.0.1:5173"
]

app = FastAPI()


Base.metadata.create_all(bind=engine)

app.include_router(routes)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
