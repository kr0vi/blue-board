import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              Total Users
            </h3>
            <p className="text-3xl font-bold text-blue-600">1,234</p>
          </div>

          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              Active Projects
            </h3>
            <p className="text-3xl font-bold text-green-600">42</p>
          </div>

          <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              Pending Tasks
            </h3>
            <p className="text-3xl font-bold text-orange-600">18</p>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="border-b border-zinc-200 dark:border-zinc-700 pb-4">
              <p className="text-zinc-900 dark:text-white">
                New user registered
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                2 hours ago
              </p>
            </div>
            <div className="border-b border-zinc-200 dark:border-zinc-700 pb-4">
              <p className="text-zinc-900 dark:text-white">Project completed</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                5 hours ago
              </p>
            </div>
            <div className="pb-4">
              <p className="text-zinc-900 dark:text-white">Task assigned</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                1 day ago
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
