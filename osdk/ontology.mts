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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6221 under ADR-2608130100 and ADR-0093.",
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

export const objAquacultureAdvisor = defineObject({
  apiName: "AquacultureAdvisor",
  displayName: "Aquaculture Advisor",
  pluralDisplayName: "Aquaculture Advisors",
  description: "The advisory node in the langgraph StateGraph that proposes feed doses and chemical treatments based on sensor telemetry and fish inventory.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    proposedFeedDoseGrams: dbl(),
    proposedChemicalTreatment: str(),
    advisoryTimestamp: ts(),
    sensorConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAquacultureGovernor = defineObject({
  apiName: "AquacultureGovernor",
  displayName: "Aquaculture Governor",
  pluralDisplayName: "Aquaculture Governors",
  description: "The governance node that gates advisor proposals against hard invariants (per-fish feed ceiling, dissolved-oxygen floor) and escalates chemical/deep-water operations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    currentDecision: str(),
    lastInvariantCheck: ts(),
    escalationRequired: bool(),
    governanceTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPondTank = defineObject({
  apiName: "PondTank",
  displayName: "Pond or Tank",
  pluralDisplayName: "Pond or Tanks",
  description: "A physical aquaculture enclosure (pond or tank) monitored by telemetry sensors and controlled by robotics.",
  primaryKeyPropertyApiName: "pondTankId",
  titlePropertyApiName: "pondTankId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pondTankId: str(),
    registeredFishCount: int(),
    perFishFeedCeilingGrams: dbl(),
    dissolvedOxygenFloorMgL: dbl(),
    currentDissolvedOxygenMgL: dbl(),
    lastTelemetryUpdate: ts(),
    advisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedDoseProposal = defineObject({
  apiName: "FeedDoseProposal",
  displayName: "Feed Dose Proposal",
  pluralDisplayName: "Feed Dose Proposals",
  description: "A proposed feed dose record that flows from the advisor through the governor for invariant checking.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    totalDoseGrams: dbl(),
    feedType: str(),
    proposalTimestamp: ts(),
    invariantCheckPassed: bool(),
    advisorId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemicalTreatmentRecord = defineObject({
  apiName: "ChemicalTreatmentRecord",
  displayName: "Chemical Treatment Record",
  pluralDisplayName: "Chemical Treatment Records",
  description: "A record of a proposed or approved chemical treatment that always requires human escalation.",
  primaryKeyPropertyApiName: "treatmentId",
  titlePropertyApiName: "treatmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    treatmentId: str(),
    chemicalName: str(),
    applicationRateMgL: dbl(),
    treatmentTimestamp: ts(),
    humanApproved: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsDispatch = defineObject({
  apiName: "RoboticsDispatch",
  displayName: "Robotics Dispatch",
  pluralDisplayName: "Robotics Dispatchs",
  description: "A hardware dispatch command gated by the governor; the governor never dispatches hardware directly.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    commandType: str(),
    targetPondTankId: str(),
    dispatchTimestamp: ts(),
    executionStatus: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdvisoryProposal = defineLink({
  apiName: "advisoryProposal",
  one: {
    object: objAquacultureAdvisor,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedDoseProposal,
    metadata: {
      apiName: "advisingAdvisor",
      displayName: "advisingAdvisor",
      pluralDisplayName: "advisingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkGovernorDecision = defineLink({
  apiName: "governorDecision",
  one: {
    object: objAquacultureGovernor,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedDoseProposal,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkPondTankMonitored = defineLink({
  apiName: "pondTankMonitored",
  one: {
    object: objAquacultureAdvisor,
    metadata: {
      apiName: "monitoredPondTanks",
      displayName: "monitoredPondTanks",
      pluralDisplayName: "monitoredPondTanks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPondTank,
    metadata: {
      apiName: "monitoringAdvisor",
      displayName: "monitoringAdvisor",
      pluralDisplayName: "monitoringAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkTreatmentEscalation = defineLink({
  apiName: "treatmentEscalation",
  one: {
    object: objAquacultureGovernor,
    metadata: {
      apiName: "escalatedTreatments",
      displayName: "escalatedTreatments",
      pluralDisplayName: "escalatedTreatments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChemicalTreatmentRecord,
    metadata: {
      apiName: "escalatingGovernor",
      displayName: "escalatingGovernor",
      pluralDisplayName: "escalatingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkDispatchGated = defineLink({
  apiName: "dispatchGated",
  one: {
    object: objAquacultureGovernor,
    metadata: {
      apiName: "gatedDispatches",
      displayName: "gatedDispatches",
      pluralDisplayName: "gatedDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsDispatch,
    metadata: {
      apiName: "gatingGovernor",
      displayName: "gatingGovernor",
      pluralDisplayName: "gatingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionProposeFeedDose = defineCreateObjectAction({
  objectType: objFeedDoseProposal,
  apiName: "propose-feed-dose",
  displayName: "Propose Feed Dose",
  description: "Create a new feed dose proposal from sensor telemetry and fish inventory data.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    totalDoseGrams: reqDbl(),
    feedType: reqStr(),
    proposalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateFeedInvariants = defineCreateObjectAction({
  objectType: objFeedDoseProposal,
  apiName: "evaluate-feed-invariants",
  displayName: "Evaluate Feed Invariants",
  description: "Check the proposed feed dose against the per-fish feed ceiling and dissolved-oxygen floor invariants.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    totalDoseGrams: reqDbl(),
    feedType: reqStr(),
    proposalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateChemicalTreatment = defineCreateObjectAction({
  objectType: objChemicalTreatmentRecord,
  apiName: "escalate-chemical-treatment",
  displayName: "Escalate Chemical Treatment",
  description: "Flag a chemical treatment for mandatory human approval before any hardware dispatch.",
  status: "active",
  parameterConfiguration: {
    treatmentId: reqStr(),
    chemicalName: reqStr(),
    applicationRateMgL: reqDbl(),
    treatmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDeepWaterOperation = defineCreateObjectAction({
  objectType: objRoboticsDispatch,
  apiName: "approve-deep-water-operation",
  displayName: "Approve Deep Water Operation",
  description: "Record human approval for a deep-water robotics operation that always requires escalation.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    commandType: reqStr(),
    targetPondTankId: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTelemetryUpdate = defineCreateObjectAction({
  objectType: objPondTank,
  apiName: "record-telemetry-update",
  displayName: "Record Telemetry Update",
  description: "Update the latest dissolved oxygen measurement and sensor confidence for a pond or tank.",
  status: "active",
  parameterConfiguration: {
    pondTankId: reqStr(),
    registeredFishCount: reqInt(),
    perFishFeedCeilingGrams: reqDbl(),
    dissolvedOxygenFloorMgL: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
