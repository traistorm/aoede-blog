export interface AbstractEntity {
    id?: number;

    created?: number;

    updated?: number;

    createdBy?: string;

    updatedBy?: string;

    active?: number;

    tenantId?: number;
}