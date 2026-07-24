declare module "cloudflare:workers" {
  // Cloudflare supplies a runtime-specific binding map; individual workers type
  // their bindings more narrowly at their own entry point.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const env: Record<string, any>;
}

interface Fetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

interface D1Database {
  readonly __d1DatabaseBrand?: never;
}
