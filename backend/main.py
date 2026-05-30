from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import resources, risks, compliance, reports

app = FastAPI(title="Azure GRC Simulator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resources.router, prefix="/api/resources", tags=["Resources"])
app.include_router(risks.router, prefix="/api/risks", tags=["Risks"])
app.include_router(compliance.router, prefix="/api/compliance", tags=["Compliance"])
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])

@app.get("/")
def root():
    return {"message": "Azure GRC Simulator API is running"}
