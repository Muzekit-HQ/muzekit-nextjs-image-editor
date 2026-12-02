// Runs once when the server starts: a plain reminder when the key is missing,
// instead of an error from the session route later.
export function register() {
  if (!process.env.MUZEKIT_SECRET_KEY) {
    console.warn("Muzekit: add MUZEKIT_SECRET_KEY to .env.local (copy .env.example), then restart next dev.");
  }
}
