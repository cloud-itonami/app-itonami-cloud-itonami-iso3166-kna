import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagComplianceViolation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewFrequencyDays: {
      displayName: 'ReviewFrequencyDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statutoryReference: {
      displayName: 'StatutoryReference';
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
   * Records a detected non-compliance event against an obligation, incrementing the governor's escalation counter and generating an audit-ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly obligationId: ActionParam.PrimitiveType<'string'>;

    readonly reviewFrequencyDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly statutoryReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a detected non-compliance event against an obligation, incrementing the governor's escalation counter and generating an audit-ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagComplianceViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagComplianceViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a detected non-compliance event against an obligation, incrementing the governor's escalation counter and generating an audit-ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} obligationId
 * @param {ActionParam.PrimitiveType<"integer">} [reviewFrequencyDays]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"string">} statutoryReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagComplianceViolation extends ActionDefinition<flagComplianceViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagComplianceViolation';
    description: "Records a detected non-compliance event against an obligation, incrementing the governor's escalation counter and generating an audit-ledger entry.";
    displayName: 'Flag Compliance Violation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagComplianceViolation.ParamsDefinition;
    rid: 'ri.action.flag-compliance-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-compliance-violation';

    signatures: flagComplianceViolation.Signatures;
  };
  apiName: 'flagComplianceViolation';
  type: 'action';
  unsanitizedApiName: 'flag-compliance-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagComplianceViolation: flagComplianceViolation = {
  apiName: 'flagComplianceViolation',
  type: 'action',
  unsanitizedApiName: 'flag-compliance-violation',
  osdkMetadata: $osdkMetadata,
};
