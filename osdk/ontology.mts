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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7113 under ADR-2608130100 and ADR-0093.",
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

export const objWorkshopCrew = defineObject({
  apiName: "WorkshopCrew",
  displayName: "Workshop Crew",
  pluralDisplayName: "Workshop Crews",
  description: "A registered crew of stonemasons, stone cutters, splitters, or carvers assigned to workshop operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    memberCount: int(),
    certificationLevel: str(),
    activeStatus: bool(),
    lastActiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoneMaterial = defineObject({
  apiName: "StoneMaterial",
  displayName: "Stone Material",
  pluralDisplayName: "Stone Materials",
  description: "A stone block, slab, or fragment tracked through procurement and workshop processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    volumeCubicMeters: dbl(),
    quarryOrigin: str(),
    procurementApproved: bool(),
    arrivalTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkRecord = defineObject({
  apiName: "WorkRecord",
  displayName: "Work Record",
  pluralDisplayName: "Work Records",
  description: "An auditable log entry capturing a stonemasonry work session, including tasks performed and safety observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    durationMinutes: int(),
    safetyIncidentFlag: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementProposal = defineObject({
  apiName: "ProcurementProposal",
  displayName: "Procurement Proposal",
  pluralDisplayName: "Procurement Proposals",
  description: "A proposal for stone-materials procurement generated by the coordination advisor and subject to governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedSupplier: str(),
    estimatedCost: dbl(),
    urgencyLevel: str(),
    governorApproved: bool(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyObservation = defineObject({
  apiName: "SafetyObservation",
  displayName: "Safety Observation",
  pluralDisplayName: "Safety Observations",
  description: "A safety-relevant observation or hazard report logged during stonemasonry operations, requiring human review when severity exceeds threshold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardType: str(),
    severityScore: int(),
    requiresHumanReview: bool(),
    observedAt: ts(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger entry recording a governor decision on a high-stakes stonemasonry coordination action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    rationale: str(),
    automatedRecommendation: bool(),
    decidedAt: ts(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToCrew = defineLink({
  apiName: "assignedToCrew",
  one: {
    object: objWorkRecord,
    metadata: {
      apiName: "crewRecords",
      displayName: "crewRecords",
      pluralDisplayName: "crewRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "workRecords",
      displayName: "workRecords",
      pluralDisplayName: "workRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcuresMaterial = defineLink({
  apiName: "procuresMaterial",
  one: {
    object: objProcurementProposal,
    metadata: {
      apiName: "materialProposals",
      displayName: "materialProposals",
      pluralDisplayName: "materialProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoneMaterial,
    metadata: {
      apiName: "procurementProposal",
      displayName: "procurementProposal",
      pluralDisplayName: "procurementProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservedDuringWork = defineLink({
  apiName: "observedDuringWork",
  one: {
    object: objSafetyObservation,
    metadata: {
      apiName: "workObservations",
      displayName: "workObservations",
      pluralDisplayName: "workObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkRecord,
    metadata: {
      apiName: "observedWorkRecord",
      displayName: "observedWorkRecord",
      pluralDisplayName: "observedWorkRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByDecision = defineLink({
  apiName: "governedByDecision",
  one: {
    object: objProcurementProposal,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedProposal",
      displayName: "governedProposal",
      pluralDisplayName: "governedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewAssignedToMaterial = defineLink({
  apiName: "crewAssignedToMaterial",
  one: {
    object: objWorkshopCrew,
    metadata: {
      apiName: "materialAssignments",
      displayName: "materialAssignments",
      pluralDisplayName: "materialAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoneMaterial,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterWorkshopCrew = defineCreateObjectAction({
  objectType: objWorkshopCrew,
  apiName: "register-workshop-crew",
  displayName: "Register Workshop Crew",
  description: "Registers a new stonemasonry crew with certification details and activates scheduling eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    memberCount: reqInt(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProcurementProposal = defineCreateObjectAction({
  objectType: objProcurementProposal,
  apiName: "submit-procurement-proposal",
  displayName: "Submit Procurement Proposal",
  description: "Submits a stone-materials procurement proposal for governor review under the itonami actor pattern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedSupplier: reqStr(),
    estimatedCost: reqDbl(),
    urgencyLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyObservation = defineCreateObjectAction({
  objectType: objSafetyObservation,
  apiName: "log-safety-observation",
  displayName: "Log Safety Observation",
  description: "Records a safety hazard or observation during stonemasonry operations, triggering governor escalation if severity exceeds threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardType: reqStr(),
    severityScore: reqInt(),
    requiresHumanReview: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records a human governor approval or rejection on a pending coordination action, ensuring audit-ledger immutability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    automatedRecommendation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteWorkRecord = defineCreateObjectAction({
  objectType: objWorkRecord,
  apiName: "complete-work-record",
  displayName: "Complete Work Record",
  description: "Finalizes a stonemasonry work session record with completion timestamp and safety incident flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    durationMinutes: reqInt(),
    safetyIncidentFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
