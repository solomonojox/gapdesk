export interface PriorityMatrixType {
    priorityMatrixId: number;
    severityType: string;
    serviceTimeInHour: number;
    targetResponseTimeInMinutes: number;
    targetResolutionTimeInMinutes: number;
}
export interface PriorityMatrixListType {
    priorityCode: string;
    priorityMatrixId: number;
    severityType: string;
    serviceTimeInHour: number;
    targetResponseTimeInMinutes: number;
    targetResolutionTimeInMinutes: number;
}