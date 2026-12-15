import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementSolicitation } from './ProcurementSolicitation.js';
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

export namespace RegistrationPhase {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedDurationDays'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBlocking'
    | 'phaseId'
    | 'phaseName'
    | 'sequenceOrder'
    | 'solicitationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supportingSolicitation: $SingleLinkAccessor<ProcurementSolicitation>;
  }

  export interface Props {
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
     *   display name: 'EstimatedDurationDays'
     */
    readonly estimatedDurationDays: $PropType['integer'] | undefined;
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
     *   display name: 'IsBlocking'
     */
    readonly isBlocking: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhaseName'
     */
    readonly phaseName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceOrder'
     */
    readonly sequenceOrder: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SolicitationId'
     */
    readonly solicitationId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegistrationPhase, RegistrationPhase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistrationPhase.Props = keyof RegistrationPhase.Props,
  > = $Osdk.Instance<RegistrationPhase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegistrationPhase.Props = keyof RegistrationPhase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegistrationPhase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegistrationPhase';
  primaryKeyApiName: 'phaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegistrationPhase.ObjectSet;
    props: RegistrationPhase.Props;
    linksType: RegistrationPhase.Links;
    strictProps: RegistrationPhase.StrictProps;
    requiredProps: 'phaseId';
    apiName: 'RegistrationPhase';
    description: 'A discrete phase in the market-entry registration pipeline (e.g. business registration, tax registration, procurement board listing) tracked through the compliance governor.';
    displayName: 'Registration Phase';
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
      supportingSolicitation: $ObjectMetadata.Link<ProcurementSolicitation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'phaseId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EstimatedDurationDays'
       */
      estimatedDurationDays: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsBlocking'
       */
      isBlocking: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseName'
       */
      phaseName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceOrder'
       */
      sequenceOrder: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SolicitationId'
       */
      solicitationId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegistrationPhase';
    status: 'ACTIVE';
    titleProperty: 'phaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegistrationPhase = {
  type: 'object',
  apiName: 'RegistrationPhase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'phaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegistrationPhase',
  },
} satisfies RegistrationPhase & { internalDoNotUseMetadata: { rid: string } } as RegistrationPhase;
