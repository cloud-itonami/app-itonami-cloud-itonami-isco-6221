import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AquacultureAdvisor } from './AquacultureAdvisor.js';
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

export namespace PondTank {
  export type PropertyKeys =
    | 'advisorId'
    | 'createdAt'
    | 'currentDissolvedOxygenMgL'
    | 'dissolvedOxygenFloorMgL'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastTelemetryUpdate'
    | 'perFishFeedCeilingGrams'
    | 'pondTankId'
    | 'registeredFishCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly monitoringAdvisor: $SingleLinkAccessor<AquacultureAdvisor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorId'
     */
    readonly advisorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentDissolvedOxygenMgL'
     */
    readonly currentDissolvedOxygenMgL: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DissolvedOxygenFloorMgL'
     */
    readonly dissolvedOxygenFloorMgL: $PropType['double'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTelemetryUpdate'
     */
    readonly lastTelemetryUpdate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PerFishFeedCeilingGrams'
     */
    readonly perFishFeedCeilingGrams: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PondTankId'
     */
    readonly pondTankId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegisteredFishCount'
     */
    readonly registeredFishCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PondTank, PondTank.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PondTank.Props = keyof PondTank.Props,
  > = $Osdk.Instance<PondTank, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PondTank.Props = keyof PondTank.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PondTank extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PondTank';
  primaryKeyApiName: 'pondTankId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PondTank.ObjectSet;
    props: PondTank.Props;
    linksType: PondTank.Links;
    strictProps: PondTank.StrictProps;
    requiredProps: 'pondTankId';
    apiName: 'PondTank';
    description: 'A physical aquaculture enclosure (pond or tank) monitored by telemetry sensors and controlled by robotics.';
    displayName: 'Pond or Tank';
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
      monitoringAdvisor: $ObjectMetadata.Link<AquacultureAdvisor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pondTankId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorId'
       */
      advisorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentDissolvedOxygenMgL'
       */
      currentDissolvedOxygenMgL: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DissolvedOxygenFloorMgL'
       */
      dissolvedOxygenFloorMgL: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTelemetryUpdate'
       */
      lastTelemetryUpdate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PerFishFeedCeilingGrams'
       */
      perFishFeedCeilingGrams: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PondTankId'
       */
      pondTankId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredFishCount'
       */
      registeredFishCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.PondTank';
    status: 'ACTIVE';
    titleProperty: 'pondTankId';
    type: 'object';
    visibility: undefined;
  };
}

export const PondTank = {
  type: 'object',
  apiName: 'PondTank',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pondTankId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PondTank',
  },
} satisfies PondTank & { internalDoNotUseMetadata: { rid: string } } as PondTank;
