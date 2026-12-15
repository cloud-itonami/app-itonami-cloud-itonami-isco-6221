import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTelemetryUpdate {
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
    currentDissolvedOxygenMgL: {
      displayName: 'CurrentDissolvedOxygenMgL';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    dissolvedOxygenFloorMgL: {
      displayName: 'DissolvedOxygenFloorMgL';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastTelemetryUpdate: {
      displayName: 'LastTelemetryUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    perFishFeedCeilingGrams: {
      displayName: 'PerFishFeedCeilingGrams';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pondTankId: {
      displayName: 'PondTankId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredFishCount: {
      displayName: 'RegisteredFishCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Update the latest dissolved oxygen measurement and sensor confidence for a pond or tank.
   */
  export interface Params {
    readonly advisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentDissolvedOxygenMgL?: ActionParam.PrimitiveType<'double'> | null;

    readonly dissolvedOxygenFloorMgL: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastTelemetryUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly perFishFeedCeilingGrams: ActionParam.PrimitiveType<'double'>;

    readonly pondTankId: ActionParam.PrimitiveType<'string'>;

    readonly registeredFishCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the latest dissolved oxygen measurement and sensor confidence for a pond or tank.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTelemetryUpdate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTelemetryUpdate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the latest dissolved oxygen measurement and sensor confidence for a pond or tank.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [currentDissolvedOxygenMgL]
 * @param {ActionParam.PrimitiveType<"double">} dissolvedOxygenFloorMgL
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTelemetryUpdate]
 * @param {ActionParam.PrimitiveType<"double">} perFishFeedCeilingGrams
 * @param {ActionParam.PrimitiveType<"string">} pondTankId
 * @param {ActionParam.PrimitiveType<"integer">} registeredFishCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTelemetryUpdate extends ActionDefinition<recordTelemetryUpdate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTelemetryUpdate';
    description: 'Update the latest dissolved oxygen measurement and sensor confidence for a pond or tank.';
    displayName: 'Record Telemetry Update';
    modifiedEntities: {
      PondTank: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTelemetryUpdate.ParamsDefinition;
    rid: 'ri.action.record-telemetry-update';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-telemetry-update';

    signatures: recordTelemetryUpdate.Signatures;
  };
  apiName: 'recordTelemetryUpdate';
  type: 'action';
  unsanitizedApiName: 'record-telemetry-update';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTelemetryUpdate: recordTelemetryUpdate = {
  apiName: 'recordTelemetryUpdate',
  type: 'action',
  unsanitizedApiName: 'record-telemetry-update',
  osdkMetadata: $osdkMetadata,
};
