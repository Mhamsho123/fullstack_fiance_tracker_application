from fastapi import APIRouter
from sqlalchemy.orm import Session

from database import get_db

routes = APIRouter()



routes.get("/users")
def get_users_all(db:Session = Depends(get_db)):