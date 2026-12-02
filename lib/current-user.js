// Stand-in sign-in, so the starter runs at once. Replace the body with your
// auth library's call: auth() from Auth.js, currentUser() from Clerk, or
// supabase.auth.getUser(). Return null when nobody is signed in.
export async function getCurrentUser() {
  return { id: "demo-user", name: "Demo User", email: "demo@example.com" };
}
