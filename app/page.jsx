import { redirect } from "next/navigation";

// The starter has one page: the editor.
export default function Home() {
  redirect("/editor");
}
