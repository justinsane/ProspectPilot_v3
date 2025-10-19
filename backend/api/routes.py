from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from services.perplexity_service import analyze_ria

router = APIRouter()

class RIASearchRequest(BaseModel):
    name: str
    city: Optional[str] = None
    state: Optional[str] = None

@router.post("/score-ria")
async def score_ria(request: RIASearchRequest):
    try:
        result = await analyze_ria(request.name, request.city, request.state)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
