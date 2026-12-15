import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateChemicalTreatment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationRateMgL: {
      displayName: 'ApplicationRateMgL';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    chemicalName: {
      displayName: 'ChemicalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    humanApproved: {
      displayName: 'HumanApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    treatmentId: {
      displayName: 'TreatmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    treatmentTimestamp: {
      displayName: 'TreatmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flag a chemical treatment for mandatory human approval before any hardware dispatch.
   */
  export interface Params {
    readonly applicationRateMgL: ActionParam.PrimitiveType<'double'>;

    readonly chemicalName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly humanApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly treatmentId: ActionParam.PrimitiveType<'string'>;

    readonly treatmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a chemical treatment for mandatory human approval before any hardware dispatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateChemicalTreatment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateChemicalTreatment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a chemical treatment for mandatory human approval before any hardware dispatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} applicationRateMgL
 * @param {ActionParam.PrimitiveType<"string">} chemicalName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [humanApproved]
 * @param {ActionParam.PrimitiveType<"string">} treatmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} treatmentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateChemicalTreatment extends ActionDefinition<escalateChemicalTreatment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateChemicalTreatment';
    description: 'Flag a chemical treatment for mandatory human approval before any hardware dispatch.';
    displayName: 'Escalate Chemical Treatment';
    modifiedEntities: {
      ChemicalTreatmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateChemicalTreatment.ParamsDefinition;
    rid: 'ri.action.escalate-chemical-treatment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-chemical-treatment';

    signatures: escalateChemicalTreatment.Signatures;
  };
  apiName: 'escalateChemicalTreatment';
  type: 'action';
  unsanitizedApiName: 'escalate-chemical-treatment';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateChemicalTreatment: escalateChemicalTreatment = {
  apiName: 'escalateChemicalTreatment',
  type: 'action',
  unsanitizedApiName: 'escalate-chemical-treatment',
  osdkMetadata: $osdkMetadata,
};
