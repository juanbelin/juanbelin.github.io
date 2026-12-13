// Polled by the update notice to detect that a newer build has been deployed.
export const GET = () => new Response(JSON.stringify({ build: __BUILD_ID__ }), {
  headers: { 'Content-Type': 'application/json' },
});
