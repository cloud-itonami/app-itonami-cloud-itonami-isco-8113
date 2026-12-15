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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8113 under ADR-2608130100 and ADR-0093.",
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

export const objDrillingSite = defineObject({
  apiName: "DrillingSite",
  displayName: "Drilling Site",
  pluralDisplayName: "Drilling Sites",
  description: "A physical well-drilling location managed by the coordination service, including geological context and regulatory permits.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    geologicalZone: str(),
    permitNumber: str(),
    isActive: bool(),
    lastSurveyTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewShift = defineObject({
  apiName: "CrewShift",
  displayName: "Crew Shift",
  pluralDisplayName: "Crew Shifts",
  description: "A scheduled shift assignment for a drilling crew at a specific site, tracking personnel and hours.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    crewName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    headcount: int(),
    isConfirmed: bool(),
    siteId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue or hazard observation at a drilling site requiring resolution.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    hazardType: str(),
    severityLevel: int(),
    reportedBy: str(),
    isResolved: bool(),
    flaggedAt: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentOrder = defineObject({
  apiName: "EquipmentOrder",
  displayName: "Equipment Order",
  pluralDisplayName: "Equipment Orders",
  description: "An order for drilling equipment or consumables coordinated through the logistics service.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedCost: dbl(),
    isFulfilled: bool(),
    orderedAt: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrillingLog = defineObject({
  apiName: "DrillingLog",
  displayName: "Drilling Log",
  pluralDisplayName: "Drilling Logs",
  description: "A work-record entry documenting drilling activity, progress, and operational notes at a site.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    logContent: str(),
    depthReached: dbl(),
    recordedBy: str(),
    isVerified: bool(),
    loggedAt: ts(),
    siteId: str(),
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
  description: "An audit-ledger record of a governor-gated decision or approval within the coordination service.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    rationale: str(),
    isApproved: bool(),
    decidedBy: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasCrewShift = defineLink({
  apiName: "siteHasCrewShift",
  one: {
    object: objDrillingSite,
    metadata: {
      apiName: "crewShifts",
      displayName: "crewShifts",
      pluralDisplayName: "crewShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewShift,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasSafetyConcern = defineLink({
  apiName: "siteHasSafetyConcern",
  one: {
    object: objDrillingSite,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasDrillingLog = defineLink({
  apiName: "siteHasDrillingLog",
  one: {
    object: objDrillingSite,
    metadata: {
      apiName: "drillingLogs",
      displayName: "drillingLogs",
      pluralDisplayName: "drillingLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrillingLog,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasEquipmentOrder = defineLink({
  apiName: "siteHasEquipmentOrder",
  one: {
    object: objDrillingSite,
    metadata: {
      apiName: "equipmentOrders",
      displayName: "equipmentOrders",
      pluralDisplayName: "equipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkGovernorDecisionGoverns = defineLink({
  apiName: "governorDecisionGoverns",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedShifts",
      displayName: "governedShifts",
      pluralDisplayName: "governedShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewShift,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Creates a new safety concern record at a drilling site, triggering governor review for potential escalation.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    hazardType: reqStr(),
    severityLevel: reqInt(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCrewShift = defineCreateObjectAction({
  objectType: objCrewShift,
  apiName: "approve-crew-shift",
  displayName: "Approve Crew Shift",
  description: "Governs approval of a proposed crew shift assignment, recording the decision in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    shiftId: reqStr(),
    crewName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceEquipmentOrder = defineCreateObjectAction({
  objectType: objEquipmentOrder,
  apiName: "place-equipment-order",
  displayName: "Place Equipment Order",
  description: "Submits a new equipment or consumables order for a drilling site, pending governor approval.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDrillingLog = defineCreateObjectAction({
  objectType: objDrillingLog,
  apiName: "record-drilling-log",
  displayName: "Record Drilling Log",
  description: "Appends a new drilling work-record entry to a site's log, capturing depth and operational notes.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    logContent: reqStr(),
    depthReached: reqDbl(),
    recordedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks a previously flagged safety concern as resolved after corrective action has been verified.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    hazardType: reqStr(),
    severityLevel: reqInt(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
