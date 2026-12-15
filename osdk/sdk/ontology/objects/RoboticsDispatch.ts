import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AquacultureGovernor } from './AquacultureGovernor.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RoboticsDispatch {
  export type PropertyKeys =
    | 'commandType'
    | 'createdAt'
    | 'dispatchId'
    | 'dispatchTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'executionStatus'
    | 'governanceStatus'
    | 'governorId'
    | 'targetPondTankId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gatingGovernor: $SingleLinkAccessor<AquacultureGovernor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommandType'
     */
    readonly commandType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchId'
     */
    readonly dispatchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DispatchTimestamp'
     */
    readonly dispatchTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionStatus'
     */
    readonly executionStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetPondTankId'
     */
    readonly targetPondTankId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RoboticsDispatch, RoboticsDispatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoboticsDispatch.Props = keyof RoboticsDispatch.Props,
  > = $Osdk.Instance<RoboticsDispatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoboticsDispatch.Props = keyof RoboticsDispatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RoboticsDispatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RoboticsDispatch';
  primaryKeyApiName: 'dispatchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RoboticsDispatch.ObjectSet;
    props: RoboticsDispatch.Props;
    linksType: RoboticsDispatch.Links;
    strictProps: RoboticsDispatch.StrictProps;
    requiredProps: 'dispatchId';
    apiName: 'RoboticsDispatch';
    description: 'A hardware dispatch command gated by the governor; the governor never dispatches hardware directly.';
    displayName: 'Robotics Dispatch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      gatingGovernor: $ObjectMetadata.Link<AquacultureGovernor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dispatchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommandType'
       */
      commandType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchId'
       */
      dispatchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchTimestamp'
       */
      dispatchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionStatus'
       */
      executionStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetPondTankId'
       */
      targetPondTankId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RoboticsDispatch';
    status: 'ACTIVE';
    titleProperty: 'dispatchId';
    type: 'object';
    visibility: undefined;
  };
}

export const RoboticsDispatch = {
  type: 'object',
  apiName: 'RoboticsDispatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dispatchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RoboticsDispatch',
  },
} satisfies RoboticsDispatch & { internalDoNotUseMetadata: { rid: string } } as RoboticsDispatch;
