// Just enough of the Deno global for `npm run typecheck` to cover the edge functions.
declare const Deno: {
  env: { get(key: string): string | undefined };
  serve(handler: (req: Request) => Response | Promise<Response>): void;
};
