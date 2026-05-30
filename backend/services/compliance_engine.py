from services.risk_engine import assess_risks

# Map each framework to the controls it checks
FRAMEWORKS = {
    "CIS Azure Benchmark": ["CIS 3.1", "CIS 6.1", "CIS 7.2"],
    "NIST SP 800-53": ["NIST SC-28", "NIST IA-2"],
    "ISO 27001": ["CIS 3.1", "NIST SC-28", "NIST IA-2"]
}

def get_compliance_status():
    risks = assess_risks()
    failing_controls = set(r["control"] for r in risks)

    result = []
    for framework, controls in FRAMEWORKS.items():
        passing = [c for c in controls if c not in failing_controls]
        failing = [c for c in controls if c in failing_controls]
        score = int((len(passing) / len(controls)) * 100)
        result.append({
            "framework": framework,
            "score": score,
            "passing": passing,
            "failing": failing,
            "total_controls": len(controls)
        })
    return result
