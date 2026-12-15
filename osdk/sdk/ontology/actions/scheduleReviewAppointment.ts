import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleReviewAppointment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confirmed: {
      displayName: 'Confirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governorApprovalId: {
      displayName: 'GovernorApprovalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    officeLocation: {
      displayName: 'OfficeLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Schedules a review appointment for a case, requiring governor approval before the appointment is created.
   */
  export interface Params {
    readonly confirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly officeLocation: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules a review appointment for a case, requiring governor approval before the appointment is created.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleReviewAppointment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleReviewAppointment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules a review appointment for a case, requiring governor approval before the appointment is created.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [confirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalId]
 * @param {ActionParam.PrimitiveType<"string">} officeLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleReviewAppointment extends ActionDefinition<scheduleReviewAppointment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleReviewAppointment';
    description: 'Schedules a review appointment for a case, requiring governor approval before the appointment is created.';
    displayName: 'Schedule Review Appointment';
    modifiedEntities: {
      ReviewAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleReviewAppointment.ParamsDefinition;
    rid: 'ri.action.schedule-review-appointment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-review-appointment';

    signatures: scheduleReviewAppointment.Signatures;
  };
  apiName: 'scheduleReviewAppointment';
  type: 'action';
  unsanitizedApiName: 'schedule-review-appointment';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleReviewAppointment: scheduleReviewAppointment = {
  apiName: 'scheduleReviewAppointment',
  type: 'action',
  unsanitizedApiName: 'schedule-review-appointment',
  osdkMetadata: $osdkMetadata,
};
