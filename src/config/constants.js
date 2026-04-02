// User Roles
const USER_ROLES = {
  VIEWER: 'viewer',
  ANALYST: 'analyst',
  ADMIN: 'admin',
};

// User Status
const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

// Record Types
const RECORD_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

// Common Categories
const CATEGORIES = [
  'Salary',
  'Bonus',
  'Freelance',
  'Investment',
  'Groceries',
  'Utilities',
  'Transportation',
  'Entertainment',
  'Healthcare',
  'Education',
  'Other',
];

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

// Permissions by Role
const PERMISSIONS = {
  [USER_ROLES.VIEWER]: ['read:dashboard', 'read:records'],
  [USER_ROLES.ANALYST]: ['read:dashboard', 'read:records', 'create:records'],
  [USER_ROLES.ADMIN]: [
    'read:dashboard',
    'read:records',
    'create:records',
    'update:records',
    'delete:records',
    'manage:users',
  ],
};

module.exports = {
  USER_ROLES,
  USER_STATUS,
  RECORD_TYPES,
  CATEGORIES,
  HTTP_STATUS,
  PERMISSIONS,
};
