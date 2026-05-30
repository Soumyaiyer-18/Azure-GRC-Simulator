from fastapi import APIRouter
from services.risk_engine import assess_risks
from services.compliance_engine import get_compliance_status

router = APIRouter()

@router.get("/summary")
def get_summary_report():
    risks = assess_risks()
    compliance = get_compliance_status()
    high_risks = [r for r in risks if r["severity"] == "High"]
    score = max(0, 100 - (len(high_risks) * 10))
    return {
        "overall_score": score,
        "total_risks": len(risks),
        "high_risks": len(high_risks),
        "compliance_frameworks": len(compliance),
        "risks": risks,
        "compliance": compliance
    }
