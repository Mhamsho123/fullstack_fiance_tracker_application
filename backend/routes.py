from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from schema import UserCreate, UserResponse
from model import Users

from database import get_db

routes = APIRouter()



@routes.get("/users", response_model=list[UserResponse])
def get_users_all(db:Session = Depends(get_db)):
    users = db.query(Users).all()
    return users

@routes.post("/users", response_model=UserResponse)
def create_user(create_user:UserCreate, db:Session=Depends(get_db)):
    user = Users(**create_user.model_dump())


    db.add(user)
    db.commit()
    db.refresh(user)
    return user