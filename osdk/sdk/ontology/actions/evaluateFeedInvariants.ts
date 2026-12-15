import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateFeedInvariants {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: true;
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
    feedType: {
      displayName: 'FeedType';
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
    invariantCheckPassed: {
      displayName: 'InvariantCheckPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalTimestamp: {
      displayName: 'ProposalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalDoseGrams: {
      displayName: 'TotalDoseGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Check the proposed feed dose against the per-fish feed ceiling and dissolved-oxygen floor invariants.
   */
  export interface Params {
    readonly advisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly invariantCheckPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalDoseGrams: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Check the proposed feed dose against the per-fish feed ceiling and dissolved-oxygen floor invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateFeedInvariants.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateFeedInvariants.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Check the proposed feed dose against the per-fish feed ceiling and dissolved-oxygen floor invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [invariantCheckPassed]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} proposalTimestamp
 * @param {ActionParam.PrimitiveType<"double">} totalDoseGrams
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateFeedInvariants extends ActionDefinition<evaluateFeedInvariants.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateFeedInvariants';
    description: 'Check the proposed feed dose against the per-fish feed ceiling and dissolved-oxygen floor invariants.';
    displayName: 'Evaluate Feed Invariants';
    modifiedEntities: {
      FeedDoseProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateFeedInvariants.ParamsDefinition;
    rid: 'ri.action.evaluate-feed-invariants';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-feed-invariants';

    signatures: evaluateFeedInvariants.Signatures;
  };
  apiName: 'evaluateFeedInvariants';
  type: 'action';
  unsanitizedApiName: 'evaluate-feed-invariants';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateFeedInvariants: evaluateFeedInvariants = {
  apiName: 'evaluateFeedInvariants',
  type: 'action',
  unsanitizedApiName: 'evaluate-feed-invariants',
  osdkMetadata: $osdkMetadata,
};
