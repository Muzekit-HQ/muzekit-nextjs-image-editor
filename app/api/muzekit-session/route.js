// The session route from Muzekit's setup guide (https://muzekit.com/docs/quick-start).
// getCurrentUser() is a stand-in in lib/current-user.js: swap in your own auth there.
import { getCurrentUser } from "@/lib/current-user";

export async function POST() {
  const user = await getCurrentUser(); // Your signed-in user: replace with your own auth
  if (!user) return Response.json({ error: "Sign in first" }, { status: 401 });
  const response = await fetch("https://api.muzekit.com/v1/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MUZEKIT_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    // Name and email only when you have them: null and "" are refused (400).
    body: JSON.stringify({
      user: { id: String(user.id), ...(user.name && { name: user.name }), ...(user.email && { email: user.email }) },
      mode: "design",
    }),
  });
  const session = await response.json();
  if (!response.ok) return Response.json({ error: session.error }, { status: response.status });
  return Response.json({ client_secret: session.client_secret });
}
