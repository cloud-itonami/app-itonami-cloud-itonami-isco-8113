import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewShift } from './CrewShift.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type { DrillingLog } from './DrillingLog.js';
import type { EquipmentOrder } from './EquipmentOrder.js';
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

export namespace DrillingSite {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'geologicalZone'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSurveyTimestamp'
    | 'permitNumber'
    | 'siteId'
    | 'siteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crewShifts: CrewShift.ObjectSet;
    readonly drillingLogs: DrillingLog.ObjectSet;
    readonly equipmentOrders: EquipmentOrder.ObjectSet;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeologicalZone'
     */
    readonly geologicalZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSurveyTimestamp'
     */
    readonly lastSurveyTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitNumber'
     */
    readonly permitNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteName'
     */
    readonly siteName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DrillingSite, DrillingSite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrillingSite.Props = keyof DrillingSite.Props,
  > = $Osdk.Instance<DrillingSite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrillingSite.Props = keyof DrillingSite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DrillingSite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DrillingSite';
  primaryKeyApiName: 'siteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DrillingSite.ObjectSet;
    props: DrillingSite.Props;
    linksType: DrillingSite.Links;
    strictProps: DrillingSite.StrictProps;
    requiredProps: 'siteId';
    apiName: 'DrillingSite';
    description: 'A physical well-drilling location managed by the coordination service, including geological context and regulatory permits.';
    displayName: 'Drilling Site';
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
      crewShifts: $ObjectMetadata.Link<CrewShift, true>;
      drillingLogs: $ObjectMetadata.Link<DrillingLog, true>;
      equipmentOrders: $ObjectMetadata.Link<EquipmentOrder, true>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'siteId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeologicalZone'
       */
      geologicalZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSurveyTimestamp'
       */
      lastSurveyTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitNumber'
       */
      permitNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteName'
       */
      siteName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DrillingSite';
    status: 'ACTIVE';
    titleProperty: 'siteId';
    type: 'object';
    visibility: undefined;
  };
}

export const DrillingSite = {
  type: 'object',
  apiName: 'DrillingSite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'siteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DrillingSite',
  },
} satisfies DrillingSite & { internalDoNotUseMetadata: { rid: string } } as DrillingSite;
