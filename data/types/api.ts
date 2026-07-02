export type ApiResponse<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: { message: string; code?: string } };

export type PaginatedResponse<T> =
  | {
      success: true;
      data: T[];
      meta: { page: number; limit: number; total: number; totalPages: number };
    }
  | { success: false; error: { message: string; code?: string } };
