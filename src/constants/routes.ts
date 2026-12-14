import { APP_ROOT } from '../config/env';

export const Routes = {
  LOGIN: `${APP_ROOT}/auth/login`,
  FORGOT_PASSWORD: `${APP_ROOT}/auth/requestPasswordResetCode`,
  DASHBOARD: `${APP_ROOT}/dashboard/index`,
  PIM_EMPLOYEE_LIST: `${APP_ROOT}/pim/viewEmployeeList`,
  PIM_ADD_EMPLOYEE: `${APP_ROOT}/pim/addEmployee`,
  ADMIN_USERS: `${APP_ROOT}/admin/viewSystemUsers`,
  LEAVE_LIST: `${APP_ROOT}/leave/viewLeaveList`,
  MY_INFO: `${APP_ROOT}/pim/viewMyDetails`,
  DIRECTORY: `${APP_ROOT}/directory/viewDirectory`,
} as const;

export const AUTH_FILE = '.auth/admin.json';
