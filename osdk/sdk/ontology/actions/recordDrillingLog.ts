import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDrillingLog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depthReached: {
      displayName: 'DepthReached';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logContent: {
      displayName: 'LogContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedBy: {
      displayName: 'RecordedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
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
   * Appends a new drilling work-record entry to a site's log, capturing depth and operational notes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depthReached: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logContent: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly recordedBy: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new drilling work-record entry to a site's log, capturing depth and operational notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDrillingLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDrillingLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new drilling work-record entry to a site's log, capturing depth and operational notes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} depthReached
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} logContent
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"string">} recordedBy
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDrillingLog extends ActionDefinition<recordDrillingLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDrillingLog';
    description: "Appends a new drilling work-record entry to a site's log, capturing depth and operational notes.";
    displayName: 'Record Drilling Log';
    modifiedEntities: {
      DrillingLog: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDrillingLog.ParamsDefinition;
    rid: 'ri.action.record-drilling-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-drilling-log';

    signatures: recordDrillingLog.Signatures;
  };
  apiName: 'recordDrillingLog';
  type: 'action';
  unsanitizedApiName: 'record-drilling-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDrillingLog: recordDrillingLog = {
  apiName: 'recordDrillingLog',
  type: 'action',
  unsanitizedApiName: 'record-drilling-log',
  osdkMetadata: $osdkMetadata,
};
