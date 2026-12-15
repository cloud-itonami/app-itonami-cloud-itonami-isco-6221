export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6221" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-622-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aquacultureisco6221" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6221" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aquaculture Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 6221 aquaculture operations, governing pond/tank feed dosing, water chemistry monitoring, and hardware dispatch approval through a langgraph state machine with hard arithmetic inv" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aquaculture-isco-6221-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AquacultureAdvisor": "advisorId",
  "AquacultureGovernor": "governorId",
  "PondTank": "pondTankId",
  "FeedDoseProposal": "proposalId",
  "ChemicalTreatmentRecord": "treatmentId",
  "RoboticsDispatch": "dispatchId"
} as const;
export const ACTION_BINDINGS = {
  "propose-feed-dose": {
    "objectType": "FeedDoseProposal",
    "primaryKey": "proposalId"
  },
  "evaluate-feed-invariants": {
    "objectType": "FeedDoseProposal",
    "primaryKey": "proposalId"
  },
  "escalate-chemical-treatment": {
    "objectType": "ChemicalTreatmentRecord",
    "primaryKey": "treatmentId"
  },
  "approve-deep-water-operation": {
    "objectType": "RoboticsDispatch",
    "primaryKey": "dispatchId"
  },
  "record-telemetry-update": {
    "objectType": "PondTank",
    "primaryKey": "pondTankId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
