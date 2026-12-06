export interface Employee { id: string; firstName: string; lastName: string; email: string }
export type EmployeeInput = Omit<Employee, 'id'>;
