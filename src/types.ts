/**
 * Shared TypeScript types and utility functions
 * Used across all modules in the KPFW Cloudflare Pages system
 */

/**
 * Standard HTTP response types
 */
export enum StatusCode {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  INTERNAL_ERROR = 500,
  SERVICE_UNAVAILABLE = 503,
}

/**
 * Standard response wrapper
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  code: StatusCode;
}

/**
 * Pagination info
 */
export interface PaginationInfo {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * User authentication info
 */
export interface User {
  id: string;
  username: string;
  email: string;
  isAuthenticated: boolean;
  roles?: string[];
}

/**
 * Cache options
 */
export interface CacheOptions {
  maxAge?: number;
  public?: boolean;
  private?: boolean;
  noCache?: boolean;
}

/**
 * Create a success response
 */
export function successResponse<T>(
  data: T,
  code: StatusCode = StatusCode.OK
): ApiResponse<T> {
  return {
    success: true,
    data,
    code,
  };
}

/**
 * Create an error response
 */
export function errorResponse(
  error: string,
  code: StatusCode = StatusCode.INTERNAL_ERROR
): ApiResponse {
  return {
    success: false,
    error,
    code,
  };
}

/**
 * Create an HTML response
 */
export function htmlResponse(
  html: string,
  statusCode: number = 200,
  cacheOptions?: CacheOptions
): Response {
  const cacheControl = buildCacheControl(cacheOptions);

  return new Response(html, {
    status: statusCode,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": cacheControl,
    },
  });
}

/**
 * Create a JSON response
 */
export function jsonResponse<T>(
  data: T,
  statusCode: number = 200,
  cacheOptions?: CacheOptions
): Response {
  const cacheControl = buildCacheControl(cacheOptions);

  return new Response(JSON.stringify(data), {
    status: statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": cacheControl,
    },
  });
}

/**
 * Build cache control header
 */
export function buildCacheControl(options?: CacheOptions): string {
  if (!options) {
    return "no-store";
  }

  const parts: string[] = [];

  if (options.public) {
    parts.push("public");
  } else if (options.private) {
    parts.push("private");
  }

  if (options.noCache) {
    parts.push("no-cache");
  }

  if (options.maxAge !== undefined) {
    parts.push(`max-age=${options.maxAge}`);
  }

  return parts.length > 0 ? parts.join(", ") : "no-store";
}

/**
 * Safely parse JSON with error handling
 */
export function safeJsonParse<T>(
  json: string,
  fallback?: T
): T | null {
  try {
    return JSON.parse(json) as T;
  } catch (error) {
    console.error("JSON parse error:", error);
    return fallback || null;
  }
}

/**
 * Safely escape JSON string
 */
export function escapeJsonString(str: string): string {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r")
    .replace(/\t/g, "\\t");
}

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate URL
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * URL slug from text
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date | string, format: string = "MMM DD, YYYY"): string {
  const d = typeof date === "string" ? new Date(date) : date;

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const year = d.getFullYear();
  const month = months[d.getMonth()];
  const day = String(d.getDate()).padStart(2, "0");

  return format
    .replace("YYYY", String(year))
    .replace("MMM", month)
    .replace("DD", day);
}

/**
 * Calculate reading time in minutes
 */
export function calculateReadingTime(text: string, wordsPerMinute: number = 200): number {
  const words = text.split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number, suffix: string = "..."): string {
  if (text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * Deep clone an object
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item)) as any;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as any;
  }

  if (obj instanceof Object) {
    const cloned = {} as T;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }

  return obj;
}

/**
 * Merge objects
 */
export function mergeObjects<T extends Record<string, any>>(
  ...objects: Partial<T>[]
): T {
  const result = {} as T;

  for (const obj of objects) {
    if (obj) {
      Object.assign(result, obj);
    }
  }

  return result;
}

/**
 * Check if object is empty
 */
export function isEmpty(obj: any): boolean {
  if (obj === null || obj === undefined) {
    return true;
  }

  if (typeof obj === "string") {
    return obj.trim().length === 0;
  }

  if (Array.isArray(obj)) {
    return obj.length === 0;
  }

  if (typeof obj === "object") {
    return Object.keys(obj).length === 0;
  }

  return false;
}

/**
 * Debounce a function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: number | null = null;

  return function (...args: Parameters<T>) {
    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(() => {
      func(...args);
      timeout = null;
    }, wait) as unknown as number;
  };
}

/**
 * Build query string from object
 */
export function buildQueryString(params: Record<string, any>): string {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== null && value !== undefined) {
      query.append(key, String(value));
    }
  }

  return query.toString();
}

/**
 * Parse query string to object
 */
export function parseQueryString(queryString: string): Record<string, string> {
  const params: Record<string, string> = {};
  const query = new URLSearchParams(queryString);

  for (const [key, value] of query) {
    params[key] = value;
  }

  return params;
}

/**
 * Get cookie value
 */
export function getCookie(
  cookieString: string,
  name: string
): string | null {
  const cookies = cookieString.split(";");

  for (const cookie of cookies) {
    const [key, value] = cookie.split("=");
    if (key.trim() === name) {
      return decodeURIComponent(value);
    }
  }

  return null;
}

/**
 * Set cookie string
 */
export function setCookieHeader(
  name: string,
  value: string,
  options?: {
    maxAge?: number;
    path?: string;
    domain?: string;
    secure?: boolean;
    httpOnly?: boolean;
    sameSite?: "Strict" | "Lax" | "None";
  }
): string {
  let cookie = `${name}=${encodeURIComponent(value)}`;

  if (options?.maxAge) {
    cookie += `; Max-Age=${options.maxAge}`;
  }
  if (options?.path) {
    cookie += `; Path=${options.path}`;
  }
  if (options?.domain) {
    cookie += `; Domain=${options.domain}`;
  }
  if (options?.secure) {
    cookie += "; Secure";
  }
  if (options?.httpOnly) {
    cookie += "; HttpOnly";
  }
  if (options?.sameSite) {
    cookie += `; SameSite=${options.sameSite}`;
  }

  return cookie;
}

/**
 * Log with timestamp
 */
export function log(level: "INFO" | "WARN" | "ERROR", message: string, data?: any): void {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${level}] ${message}`;

  if (data) {
    console.log(logMessage, data);
  } else {
    console.log(logMessage);
  }
}

/**
 * Export all utilities
 */
export const utils = {
  successResponse,
  errorResponse,
  htmlResponse,
  jsonResponse,
  buildCacheControl,
  safeJsonParse,
  escapeJsonString,
  isValidEmail,
  isValidUrl,
  slugify,
  formatDate,
  calculateReadingTime,
  truncateText,
  deepClone,
  mergeObjects,
  isEmpty,
  debounce,
  buildQueryString,
  parseQueryString,
  getCookie,
  setCookieHeader,
  log,
};

export default utils;
