declare module 'node:sqlite' {
  export interface StatementSync {
    get(...params: (string | number | bigint | Uint8Array | null)[]): Record<string, unknown> | undefined;
    all(...params: (string | number | bigint | Uint8Array | null)[]): Record<string, unknown>[];
    run(...params: (string | number | bigint | Uint8Array | null)[]): { changes: number; lastInsertRowid: number | bigint };
  }

  export interface DatabaseSyncOptions {
    readOnly?: boolean;
    open?: boolean;
  }

  export class DatabaseSync {
    constructor(path: string, options?: DatabaseSyncOptions);
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    close(): void;
  }
}
