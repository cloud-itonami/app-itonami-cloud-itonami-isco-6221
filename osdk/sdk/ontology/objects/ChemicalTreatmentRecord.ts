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

export namespace ChemicalTreatmentRecord {
  export type PropertyKeys =
    | 'applicationRateMgL'
    | 'chemicalName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'humanApproved'
    | 'treatmentId'
    | 'treatmentTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly escalatingGovernor: $SingleLinkAccessor<AquacultureGovernor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicationRateMgL'
     */
    readonly applicationRateMgL: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChemicalName'
     */
    readonly chemicalName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HumanApproved'
     */
    readonly humanApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TreatmentId'
     */
    readonly treatmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TreatmentTimestamp'
     */
    readonly treatmentTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ChemicalTreatmentRecord, ChemicalTreatmentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChemicalTreatmentRecord.Props = keyof ChemicalTreatmentRecord.Props,
  > = $Osdk.Instance<ChemicalTreatmentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChemicalTreatmentRecord.Props = keyof ChemicalTreatmentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChemicalTreatmentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChemicalTreatmentRecord';
  primaryKeyApiName: 'treatmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChemicalTreatmentRecord.ObjectSet;
    props: ChemicalTreatmentRecord.Props;
    linksType: ChemicalTreatmentRecord.Links;
    strictProps: ChemicalTreatmentRecord.StrictProps;
    requiredProps: 'treatmentId';
    apiName: 'ChemicalTreatmentRecord';
    description: 'A record of a proposed or approved chemical treatment that always requires human escalation.';
    displayName: 'Chemical Treatment Record';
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
      escalatingGovernor: $ObjectMetadata.Link<AquacultureGovernor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'treatmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicationRateMgL'
       */
      applicationRateMgL: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChemicalName'
       */
      chemicalName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HumanApproved'
       */
      humanApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatmentId'
       */
      treatmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TreatmentTimestamp'
       */
      treatmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ChemicalTreatmentRecord';
    status: 'ACTIVE';
    titleProperty: 'treatmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChemicalTreatmentRecord = {
  type: 'object',
  apiName: 'ChemicalTreatmentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'treatmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChemicalTreatmentRecord',
  },
} satisfies ChemicalTreatmentRecord & { internalDoNotUseMetadata: { rid: string } } as ChemicalTreatmentRecord;
