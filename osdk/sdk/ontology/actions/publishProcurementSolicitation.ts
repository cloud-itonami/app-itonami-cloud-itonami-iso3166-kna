import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProcurementSolicitation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closingDate: {
      displayName: 'ClosingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    solicitationId: {
      displayName: 'SolicitationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Creates and publishes a new government procurement opportunity, linking it to required registration phases and applicable compliance obligations.
   */
  export interface Params {
    readonly closingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly solicitationId: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and publishes a new government procurement opportunity, linking it to required registration phases and applicable compliance obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProcurementSolicitation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProcurementSolicitation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and publishes a new government procurement opportunity, linking it to required registration phases and applicable compliance obligations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [closingDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} [estimatedValue]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} solicitationId
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProcurementSolicitation extends ActionDefinition<publishProcurementSolicitation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProcurementSolicitation';
    description: 'Creates and publishes a new government procurement opportunity, linking it to required registration phases and applicable compliance obligations.';
    displayName: 'Publish Procurement Solicitation';
    modifiedEntities: {
      ProcurementSolicitation: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProcurementSolicitation.ParamsDefinition;
    rid: 'ri.action.publish-procurement-solicitation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-procurement-solicitation';

    signatures: publishProcurementSolicitation.Signatures;
  };
  apiName: 'publishProcurementSolicitation';
  type: 'action';
  unsanitizedApiName: 'publish-procurement-solicitation';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProcurementSolicitation: publishProcurementSolicitation = {
  apiName: 'publishProcurementSolicitation',
  type: 'action',
  unsanitizedApiName: 'publish-procurement-solicitation',
  osdkMetadata: $osdkMetadata,
};
