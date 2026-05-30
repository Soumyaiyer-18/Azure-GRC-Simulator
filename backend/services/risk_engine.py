import json, os

def assess_risks():
    path = os.path.join(os.path.dirname(__file__), "../data/azure_resources.json")
    with open(path) as f:
        resources = json.load(f)

    risks = []
    for resource in resources:
        config = resource.get("config", {})

        if resource["type"] == "StorageAccount":
            if not config.get("https_only"):
                risks.append({"id": f"{resource['id']}-http", "resource": resource["name"], "type": resource["type"],
                    "issue": "HTTP traffic allowed", "severity": "High", "control": "CIS 3.1",
                    "remediation": "Enable HTTPS-only traffic on the storage account"})
            if not config.get("encryption_enabled"):
                risks.append({"id": f"{resource['id']}-enc", "resource": resource["name"], "type": resource["type"],
                    "issue": "Encryption at rest disabled", "severity": "High", "control": "NIST SC-28",
                    "remediation": "Enable Azure Storage Service Encryption"})

        if resource["type"] == "VirtualMachine":
            if config.get("public_ip"):
                risks.append({"id": f"{resource['id']}-pip", "resource": resource["name"], "type": resource["type"],
                    "issue": "Public IP exposed directly", "severity": "Medium", "control": "CIS 7.2",
                    "remediation": "Use Azure Bastion or VPN Gateway instead of public IPs"})
            if not config.get("disk_encryption"):
                risks.append({"id": f"{resource['id']}-disk", "resource": resource["name"], "type": resource["type"],
                    "issue": "Disk encryption not enabled", "severity": "High", "control": "NIST SC-28",
                    "remediation": "Enable Azure Disk Encryption (ADE) on all VM disks"})

        if resource["type"] == "NetworkSecurityGroup":
            if config.get("allow_all_inbound"):
                risks.append({"id": f"{resource['id']}-nsg", "resource": resource["name"], "type": resource["type"],
                    "issue": "All inbound traffic allowed (0.0.0.0/0)", "severity": "High", "control": "CIS 6.1",
                    "remediation": "Restrict NSG inbound rules to specific IP ranges and ports"})

        if resource["type"] == "IAMPolicy":
            if config.get("mfa_disabled"):
                risks.append({"id": f"{resource['id']}-mfa", "resource": resource["name"], "type": resource["type"],
                    "issue": "MFA not enforced for users", "severity": "High", "control": "NIST IA-2",
                    "remediation": "Enable Azure AD Conditional Access to require MFA"})

    return risks
