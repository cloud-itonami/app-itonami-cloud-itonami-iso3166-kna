import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-kna under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Incorporated Operator",
  pluralDisplayName: "Incorporated Operators",
  description: "An already-incorporated business entity (e.g. a cloud-itonami blueprint fork) that engages the compliance service to navigate Saint Kitts and Nevis public-procurement and regulator",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    incorporationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementSolicitation = defineObject({
  apiName: "ProcurementSolicitation",
  displayName: "Procurement Solicitation",
  pluralDisplayName: "Procurement Solicitations",
  description: "A government procurement opportunity published under the Procurement and Contract (Administration) Act, Cap. 23.36, for which an operator may seek to bid.",
  primaryKeyPropertyApiName: "solicitationId",
  titlePropertyApiName: "solicitationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    solicitationId: str(),
    title: str(),
    issuingAuthority: str(),
    publicationDate: ts(),
    closingDate: ts(),
    estimatedValue: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific regulatory or statutory requirement that an operator must satisfy to participate in procurement or maintain business registration in Saint Kitts and Nevis.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    statutoryReference: str(),
    description: str(),
    severity: str(),
    reviewFrequencyDays: int(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrationPhase = defineObject({
  apiName: "RegistrationPhase",
  displayName: "Registration Phase",
  pluralDisplayName: "Registration Phases",
  description: "A discrete phase in the market-entry registration pipeline (e.g. business registration, tax registration, procurement board listing) tracked through the compliance governor.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    estimatedDurationDays: int(),
    isBlocking: bool(),
    solicitationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Market-Entry Compliance Governor",
  pluralDisplayName: "Market-Entry Compliance Governors",
  description: "The autonomous governance entity that monitors, validates, and drives the compliance lifecycle for an operator across all registration phases and obligations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorVersion: str(),
    lastAuditTimestamp: ts(),
    escalationThreshold: int(),
    isAutonomous: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A parsed and indexed record of a Saint Kitts and Nevis statute or regulation, used as the authoritative source for compliance obligations.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    chapterNumber: str(),
    chapterTitle: str(),
    enactmentDate: ts(),
    isActive: bool(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorEngagesGovernor = defineLink({
  apiName: "operatorEngagesGovernor",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "governorRecords",
      displayName: "governorRecords",
      pluralDisplayName: "governorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "engagingOperator",
      displayName: "engagingOperator",
      pluralDisplayName: "engagingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorMonitorsObligation = defineLink({
  apiName: "governorMonitorsObligation",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "monitoredObligations",
      displayName: "monitoredObligations",
      pluralDisplayName: "monitoredObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "monitoringGovernor",
      displayName: "monitoringGovernor",
      pluralDisplayName: "monitoringGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkObligationDerivedFromStatute = defineLink({
  apiName: "obligationDerivedFromStatute",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceStatutes",
      displayName: "sourceStatutes",
      pluralDisplayName: "sourceStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "derivedObligations",
      displayName: "derivedObligations",
      pluralDisplayName: "derivedObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkOperatorPursuesSolicitation = defineLink({
  apiName: "operatorPursuesSolicitation",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "solicitationRecords",
      displayName: "solicitationRecords",
      pluralDisplayName: "solicitationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementSolicitation,
    metadata: {
      apiName: "pursuingOperator",
      displayName: "pursuingOperator",
      pluralDisplayName: "pursuingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSolicitationRequiresPhase = defineLink({
  apiName: "solicitationRequiresPhase",
  one: {
    object: objProcurementSolicitation,
    metadata: {
      apiName: "requiredPhases",
      displayName: "requiredPhases",
      pluralDisplayName: "requiredPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationPhase,
    metadata: {
      apiName: "supportingSolicitation",
      displayName: "supportingSolicitation",
      pluralDisplayName: "supportingSolicitation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "solicitationId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Creates a new incorporated operator record and initiates the compliance governor assignment for market-entry navigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRegistrationPhase = defineCreateObjectAction({
  objectType: objRegistrationPhase,
  apiName: "advance-registration-phase",
  displayName: "Advance Registration Phase",
  description: "Transitions a registration phase from in-progress to completed, triggering validation of blocking dependencies and notifying the compliance governor.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagComplianceViolation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "flag-compliance-violation",
  displayName: "Flag Compliance Violation",
  description: "Records a detected non-compliance event against an obligation, incrementing the governor's escalation counter and generating an audit-ledger entry.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    statutoryReference: reqStr(),
    description: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementSolicitation = defineCreateObjectAction({
  objectType: objProcurementSolicitation,
  apiName: "publish-procurement-solicitation",
  displayName: "Publish Procurement Solicitation",
  description: "Creates and publishes a new government procurement opportunity, linking it to required registration phases and applicable compliance obligations.",
  status: "active",
  parameterConfiguration: {
    solicitationId: reqStr(),
    title: reqStr(),
    issuingAuthority: reqStr(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernorAuditCycle = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "run-governor-audit-cycle",
  displayName: "Run Governor Audit Cycle",
  description: "Executes a full automated audit of all monitored obligations and registration phases, updating the lastAuditTimestamp and flagging any new violations.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorVersion: reqStr(),
    lastAuditTimestamp: reqTs(),
    escalationThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
