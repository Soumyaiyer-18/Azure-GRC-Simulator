from fastapi import APIRouter
import json, os

router = APIRouter()

@router.get("/")
def get_resources():
    path = os.path.join(os.path.dirname(__file__), "../data/azure_resources.json")
    with open(path) as f:
        return json.load(f)

@router.get("/{resource_id}")
def get_resource(resource_id: str):
    path = os.path.join(os.path.dirname(__file__), "../data/azure_resources.json")
    with open(path) as f:
        resources = json.load(f)
    return next((r for r in resources if r["id"] == resource_id), {"error": "Not found"})
