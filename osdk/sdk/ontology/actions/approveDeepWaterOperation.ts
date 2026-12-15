import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDeepWaterOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commandType: {
      displayName: 'CommandType';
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
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    executionStatus: {
      displayName: 'ExecutionStatus';
      multiplicity: false;
      nullable: true;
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
    targetPondTankId: {
      displayName: 'TargetPondTankId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Record human approval for a deep-water robotics operation that always requires escalation.
   */
  export interface Params {
    readonly commandType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetPondTankId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record human approval for a deep-water robotics operation that always requires escalation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDeepWaterOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDeepWaterOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record human approval for a deep-water robotics operation that always requires escalation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commandType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [executionStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} targetPondTankId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDeepWaterOperation extends ActionDefinition<approveDeepWaterOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDeepWaterOperation';
    description: 'Record human approval for a deep-water robotics operation that always requires escalation.';
    displayName: 'Approve Deep Water Operation';
    modifiedEntities: {
      RoboticsDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDeepWaterOperation.ParamsDefinition;
    rid: 'ri.action.approve-deep-water-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-deep-water-operation';

    signatures: approveDeepWaterOperation.Signatures;
  };
  apiName: 'approveDeepWaterOperation';
  type: 'action';
  unsanitizedApiName: 'approve-deep-water-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDeepWaterOperation: approveDeepWaterOperation = {
  apiName: 'approveDeepWaterOperation',
  type: 'action',
  unsanitizedApiName: 'approve-deep-water-operation',
  osdkMetadata: $osdkMetadata,
};
