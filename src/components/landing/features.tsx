import { 
  Shield, Zap, CreditCard, Database, 
  Palette, Code2, Lock, BarChart3 
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Authentication Ready",
    description: "Google & GitHub OAuth with NextAuth.js v5. JWT sessions, protected routes, role-based access.",
  },
  {
    icon: CreditCard,
    title: "Stripe Payments",
    description: "Subscriptions, one-time payments, webhooks. Everything you need to start charging customers.",
  },
  {
    icon: Database,
    title: "Database + ORM",
    description: "Prisma with SQLite (dev) and PostgreSQL (prod). Type-safe queries, migrations included.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Next.js 15 with App Router, Server Components, and streaming. 100/100 Lighthouse score.",
  },
  {
    icon: Palette,
    title: "Beautiful UI",
    description: "Tailwind CSS with a modern design system. Dark mode, responsive, accessible out of the box.",
  },
  {
    icon: Code2,
    title: "TypeScript First",
    description: "Full type safety from database to UI. Auto-generated types, strict mode enabled.",
  },
  {
    icon: Lock,
    title: "Security Hardened",
    description: "CSRF protection, rate limiting, input validation, secure headers. OWASP best practices.",
  },
  {
    icon: BarChart3,
    title: "Analytics Built-in",
    description: "User tracking, revenue metrics, conversion funnels. Know your numbers from day one.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Everything you need to launch
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Stop spending weeks on boilerplate. LaunchKit gives you a production-ready foundation
            so you can focus on what makes your product unique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-violet-300 dark:hover:border-violet-700 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 flex items-center justify-center mb-4 group-hover:from-violet-500/20 group-hover:to-indigo-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-violet-600 dark:text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
