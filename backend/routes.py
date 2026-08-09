from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from schema import UpdateUser, UserCreate, UserResponse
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


@routes.patch("/users/{id}", response_model=UserResponse)
def update_user(id: int, update: UpdateUser, db: Session = Depends(get_db)):
    user = db.get(Users, id)
    if user is None:
        raise HTTPException(
            status_code=404,
            detail=f"User with id {id} not found",
        )

    update_data = update.model_dump(exclude_unset=True)

    if not update_data:
        raise HTTPException(
            status_code=404,
            detail="No fields provided to update",
        )

    for field, value in update_data.items():
        setattr(user, field, value)

    db.commit()
    db.refresh(user)

    return user

@routes.delete("/users/{id}", response_model=UserResponse)
def delete_user(id:int, db: Session = Depends(get_db)):

    user = db.get(Users, id)

    if user is None:
        raise HTTPException(
            status_code=404,
            detail=f"User with id {id} not found",
        )

    db.delete(user)
    db.commit()

    return user