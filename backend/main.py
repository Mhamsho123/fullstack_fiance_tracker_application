from fastapi import FastAPI
from model import Base
from database import engine
from routes import routes


app = FastAPI()

Base.metadata.create_all(bind=engine)

app.include_router(routes)