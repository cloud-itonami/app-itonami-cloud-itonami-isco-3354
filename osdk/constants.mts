export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3354" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-335-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco3354licensingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3354" as const;
export const ONTOLOGY_DISPLAY_NAME = "Government Licensing Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ontology for ISCO-08 3354 (Government Licensing Officials) covering license-application intake, case-record filing, review-appointment scheduling, and office-supply coordination under a governor-ga" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-3354-licensing-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LicenseApplicationIntake": "entityId",
  "CaseRecord": "entityId",
  "ReviewAppointment": "entityId",
  "OfficeSupplyOrder": "entityId",
  "GovernorApproval": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-application-intake": {
    "objectType": "LicenseApplicationIntake",
    "primaryKey": "entityId"
  },
  "open-case-record": {
    "objectType": "CaseRecord",
    "primaryKey": "entityId"
  },
  "schedule-review-appointment": {
    "objectType": "ReviewAppointment",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "OfficeSupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-approval": {
    "objectType": "GovernorApproval",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
