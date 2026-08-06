from pydantic import BaseModel, EmailStr


class UsersBase(BaseModel):
    name: str
    email: EmailStr
    
class User(UsersBase):
    id: int
