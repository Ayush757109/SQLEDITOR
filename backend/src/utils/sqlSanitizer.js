/**
 * SQL Query Sanitizer
 * Validates and sanitizes user-submitted SQL queries for safe execution.
 * Only SELECT statements are permitted in the sandbox.
 */

// Forbidden keywords that should never appear in sandbox queries
const FORBIDDEN_PATTERNS = [
  /\bDROP\b/i,
  /\bDELETE\b/i,
  /\bINSERT\b/i,
  /\bUPDATE\b/i,
  /\bTRUNCATE\b/i,
  /\bALTER\b/i,
  /\bCREATE\b/i,
  /\bGRANT\b/i,
  /\bREVOKE\b/i,
  /\bEXECUTE\b/i,
  /\bEXEC\b/i,
  /\bxp_/i,
  /\bpg_read_file\b/i,
  /\bpg_ls_dir\b/i,
  /\bCOPY\b/i,
  /--.*$/m,           // Single-line SQL comments (can hide injections)
  /\/\*[\s\S]*?\*\//,  // Block comments
];

// Tables users are NOT allowed to query (system / auth tables)
const FORBIDDEN_TABLES = ['app_users', 'user_attempts', 'pg_user', 'pg_shadow'];

/**
 * @param {string} sql - Raw SQL from user
 * @returns {{ valid: boolean, error?: string, sanitized?: string }}
 */
function sanitizeQuery(sql) {
  if (!sql || typeof sql !== 'string') {
    return { valid: false, error: 'Query must be a non-empty string.' };
  }

  const trimmed = sql.trim();

  // Must be a SELECT statement
  if (!/^SELECT\b/i.test(trimmed)) {
    return {
      valid: false,
      error: 'Only SELECT statements are permitted in the sandbox.',
    };
  }

  // Check forbidden patterns
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        valid: false,
        error: 'Query contains disallowed SQL keywords or patterns.',
      };
    }
  }

  // Check forbidden table references
  const lowerSql = trimmed.toLowerCase();
  for (const table of FORBIDDEN_TABLES) {
    if (lowerSql.includes(table.toLowerCase())) {
      return {
        valid: false,
        error: `Access to table "${table}" is not permitted.`,
      };
    }
  }

  // Length limit
  if (trimmed.length > 5000) {
    return { valid: false, error: 'Query exceeds maximum allowed length.' };
  }

  return { valid: true, sanitized: trimmed };
}

module.exports = { sanitizeQuery };
