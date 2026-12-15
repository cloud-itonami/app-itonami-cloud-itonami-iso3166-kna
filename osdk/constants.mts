export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-kna" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.knamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Kna" as const;
export const ONTOLOGY_DISPLAY_NAME = "Saint Kitts and Nevis Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering ISO 3166 KNA procurement registration, business/tax licensing, and regulatory-compliance governance for incorporated" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kna-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementSolicitation": "solicitationId",
  "ComplianceObligation": "obligationId",
  "RegistrationPhase": "phaseId",
  "ComplianceGovernor": "governorId",
  "StatuteRecord": "statuteId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "advance-registration-phase": {
    "objectType": "RegistrationPhase",
    "primaryKey": "phaseId"
  },
  "flag-compliance-violation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "publish-procurement-solicitation": {
    "objectType": "ProcurementSolicitation",
    "primaryKey": "solicitationId"
  },
  "run-governor-audit-cycle": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
