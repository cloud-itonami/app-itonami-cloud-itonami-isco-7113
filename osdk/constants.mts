export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7113" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-711-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.stonemasonryworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7113" as const;
export const ONTOLOGY_DISPLAY_NAME = "Stonemasonry Workshop Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent stonemasonry workshop coordination practice covering crew scheduling, stone-materials procurement, work-record logging, and safety oversight under ISCO-08 71" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/stonemasonry-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "StoneMaterial": "entityId",
  "WorkRecord": "entityId",
  "ProcurementProposal": "entityId",
  "SafetyObservation": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-workshop-crew": {
    "objectType": "WorkshopCrew",
    "primaryKey": "entityId"
  },
  "submit-procurement-proposal": {
    "objectType": "ProcurementProposal",
    "primaryKey": "entityId"
  },
  "log-safety-observation": {
    "objectType": "SafetyObservation",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "complete-work-record": {
    "objectType": "WorkRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
