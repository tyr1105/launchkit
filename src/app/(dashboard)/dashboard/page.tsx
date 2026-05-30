import { auth } from "@/lib/auth";
import Badge from "@/components/ui/badge";
import { ArrowUpRight, Users, FileText, TrendingUp } from "lucide-react";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const plan = (session.user as any)?.plan || "free";
  const postCount = 0; // Placeholder

  const stats = [
    { label: "Total Posts", value: postCount.toString(), icon: FileText, change: "+12%" },
    { label: "Visitors", value: "2,847", icon: Users, change: "+8.2%" },
    { label: "Revenue", value: "$1,240", icon: TrendingUp, change: "+23.1%" },
    { label: "Plan", value: plan === "pro" ? "Pro" : "Free", icon: ArrowUpRight, change: plan === "pro" ? "Active" : "Upgrade" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {session?.user?.name || "there"}!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Here is what is happening with your project today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className="w-5 h-5 text-gray-400" />
              <Badge variant={stat.change.startsWith("+") ? "success" : "default"}>
                {stat.change}
              </Badge>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {stat.value}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <a href="/dashboard/settings" className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <span className="text-sm text-gray-700 dark:text-gray-300">Profile Settings</span>
              <ArrowUpRight className="w-4 h-4 text-gray-400" />
            </a>
            <a href="/dashboard/billing" className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <span className="text-sm text-gray-700 dark:text-gray-300">Manage Subscription</span>
              <ArrowUpRight className="w-4 h-4 text-gray-400" />
            </a>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
          <h2 className="text-lg font-semibold mb-2">Upgrade to Pro</h2>
          <p className="text-sm text-violet-100 mb-4">
            Get unlimited projects, priority support, and advanced analytics.
          </p>
          <a href="/dashboard/billing" className="inline-flex items-center px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 text-sm font-medium transition-colors">
            Upgrade Now
          </a>
        </div>
      </div>
    </div>
  );
}
