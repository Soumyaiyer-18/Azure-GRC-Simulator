from fastapi import APIRouter
from services.risk_engine import assess_risks

router = APIRouter()

@router.get("/")
def get_all_risks():
    return assess_risks()

@router.get("/score")
def get_overall_score():
    risks = assess_risks()
    total = len(risks)
    high = sum(1 for r in risks if r["severity"] == "High")
    medium = sum(1 for r in risks if r["severity"] == "Medium")
    score = max(0, 100 - (high * 10) - (medium * 5))
    return {"score": score, "total_risks": total, "high": high, "medium": medium}
