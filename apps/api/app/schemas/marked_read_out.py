from pydantic import BaseModel


class MarkedReadOut(BaseModel):
    marked: int
