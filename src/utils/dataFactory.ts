import { Employee } from '../data/types';

/** Short unique suffix so parallel runs and shared demo data never collide. */
export function uniqueSuffix(): string {
  return `${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`.toUpperCase();
}

/** A fresh employee whose Employee Id (max 10 chars) and last name are unique. */
export function buildEmployee(overrides: Partial<Employee> = {}): Employee {
  const suffix = uniqueSuffix();
  return {
    firstName: 'Auto',
    middleName: 'QA',
    lastName: `Test${suffix}`,
    employeeId: suffix.slice(-10),
    ...overrides,
  };
}
