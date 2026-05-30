from fastapi import APIRouter
from services.compliance_engine import get_compliance_status

router = APIRouter()

@router.get("/")
def get_compliance():
    return get_compliance_status()

@router.get("/{framework}")
def get_framework_compliance(framework: str):
    all_compliance = get_compliance_status()
    return next((f for f in all_compliance if f["framework"].lower() == framework.lower()), {"error": "Framework not found"})
