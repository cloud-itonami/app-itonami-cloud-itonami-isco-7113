import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSafetyObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: false;
      type: 'string';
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
    hazardType: {
      displayName: 'HazardType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityScore: {
      displayName: 'SeverityScore';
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
   * Records a safety hazard or observation during stonemasonry operations, triggering governor escalation if severity exceeds threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardType: ActionParam.PrimitiveType<'string'>;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiresHumanReview: ActionParam.PrimitiveType<'boolean'>;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityScore: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a safety hazard or observation during stonemasonry operations, triggering governor escalation if severity exceeds threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSafetyObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSafetyObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a safety hazard or observation during stonemasonry operations, triggering governor escalation if severity exceeds threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardType
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanReview
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"integer">} severityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSafetyObservation extends ActionDefinition<logSafetyObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSafetyObservation';
    description: 'Records a safety hazard or observation during stonemasonry operations, triggering governor escalation if severity exceeds threshold.';
    displayName: 'Log Safety Observation';
    modifiedEntities: {
      SafetyObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: logSafetyObservation.ParamsDefinition;
    rid: 'ri.action.log-safety-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-safety-observation';

    signatures: logSafetyObservation.Signatures;
  };
  apiName: 'logSafetyObservation';
  type: 'action';
  unsanitizedApiName: 'log-safety-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSafetyObservation: logSafetyObservation = {
  apiName: 'logSafetyObservation',
  type: 'action',
  unsanitizedApiName: 'log-safety-observation',
  osdkMetadata: $osdkMetadata,
};
