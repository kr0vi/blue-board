import Navbar from "../../../components/Navbar";
import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar />
      <main className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-md">
          <SignUp />
        </div>
      </main>
    </div>
  );
}
