export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8113" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-811-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.welldrillingsitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8113" as const;
export const ONTOLOGY_DISPLAY_NAME = "Well-Drilling Site Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 8113 (Well Drillers and Borers) covering drilling-site scheduling, crew/shift management, safety-concern flagging, and equipment/consumables order coordination." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/well-drilling-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DrillingSite": "siteId",
  "CrewShift": "shiftId",
  "SafetyConcern": "concernId",
  "EquipmentOrder": "orderId",
  "DrillingLog": "logId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "approve-crew-shift": {
    "objectType": "CrewShift",
    "primaryKey": "shiftId"
  },
  "place-equipment-order": {
    "objectType": "EquipmentOrder",
    "primaryKey": "orderId"
  },
  "record-drilling-log": {
    "objectType": "DrillingLog",
    "primaryKey": "logId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
