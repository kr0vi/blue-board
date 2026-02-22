import Navbar from './components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-8">
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-white">
            Welcome to Blue Board
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Your simple dashboard application. Get started by logging in or signing up.
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <a
              href="/sign-in"
              className="px-6 py-3 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-700"
            >
              Login
            </a>
            <a
              href="/sign-up"
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Sign Up
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}