import { auth } from "@/lib/auth";
import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import { Check } from "lucide-react";

export default async function BillingPage() {
  const session = await auth();
  const plan = (session?.user as any)?.plan || "free";
  const isPro = plan === "pro";

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Billing
      </h1>

      <div className="space-y-6">
        {/* Current Plan */}
        <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Current Plan
            </h2>
            <Badge variant={isPro ? "success" : "default"}>
              {isPro ? "Pro" : "Free"}
            </Badge>
          </div>

          {isPro ? (
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                You are on the Pro plan. Enjoy unlimited access to all features.
              </p>
              <Button variant="outline" size="sm">Manage Subscription</Button>
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Upgrade to Pro for unlimited projects, priority support, and more.
              </p>
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/20 dark:to-indigo-950/20 p-4 rounded-xl mb-4">
                <div className="font-bold text-gray-900 dark:text-white mb-2">
                  Pro Plan - $19/month
                </div>
                <ul className="space-y-1.5">
                  {["Unlimited projects", "Priority support", "Advanced analytics", "Custom domains", "API access"].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Check className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Button size="sm">Upgrade to Pro</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
