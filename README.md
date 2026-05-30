# Azure GRC Simulator 🛡️

A full-stack **Governance, Risk & Compliance (GRC)** simulation dashboard for Azure cloud environments.

## Features
- 🔍 **Risk Assessment Engine** — scans simulated Azure resources for misconfigurations
- 📊 **GRC Dashboard** — visual overview of your security posture
- 📋 **Compliance Mapping** — CIS, NIST, and ISO 27001 framework tracking
- ☁️ **Resource Inventory** — view and inspect simulated Azure resources

## Tech Stack
- **Frontend:** React, Axios, Recharts
- **Backend:** Python, FastAPI
- **Data:** JSON-based mock Azure resource configs

## Getting Started

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm start
```

Then open http://localhost:3000

## Project Structure
```
azure-grc-simulator/
├── backend/
│   ├── main.py
│   ├── routers/         # API route handlers
│   ├── services/        # Risk & compliance engines
│   └── data/            # Mock Azure resource configs
├── frontend/
│   └── src/
│       ├── pages/       # Dashboard, Risks, Compliance, Resources
│       └── components/  # Sidebar
└── README.md
```

## Roadmap
- [ ] Remediation simulation (toggle fixes, watch score update)
- [ ] PDF report export
- [ ] Add more Azure resource types (Key Vault, AKS, SQL)
- [ ] User authentication simulation
