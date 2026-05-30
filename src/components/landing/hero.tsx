import Button from "@/components/ui/button";
import Badge from "@/components/ui/badge";
import { ArrowRight, Star, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 via-transparent to-transparent dark:from-violet-950/20" />
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-violet-400/20 rounded-full blur-3xl" />
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-indigo-400/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <Badge>
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            Next.js 15 + TypeScript + Tailwind CSS
          </Badge>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
          Ship your SaaS
          <br />
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            in days, not months
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10">
          The production-ready Next.js boilerplate with auth, payments, database,
          and a beautiful UI. Stop building from scratch - start shipping.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button size="lg" className="group">
            Get LaunchKit - 49 USD
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" size="lg">
            Live Demo
          </Button>
        </div>

        {/* Social proof */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              4.9/5 from 200+ developers
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              1,200+ copies sold
            </span>
            <span>|</span>
            <span>Lifetime access</span>
            <span>|</span>
            <span>Free updates</span>
          </div>
        </div>

        {/* Terminal preview */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-950 shadow-2xl shadow-violet-500/10 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-3 text-xs text-gray-500 font-mono">terminal</span>
            </div>
            <div className="p-6 text-left font-mono text-sm">
              <p className="text-gray-500">$ npx create-next-app my-saas</p>
              <p className="text-gray-500 mt-1">$ cd my-saas and cp -r launchkit/* .</p>
              <p className="text-gray-500 mt-1">$ cp .env.example .env</p>
              <p className="text-emerald-400 mt-1">$ pnpm db:push</p>
              <p className="text-emerald-400 mt-1">$ pnpm dev</p>
              <p className="mt-3">
                <span className="text-violet-400">ok</span>{" "}
                <span className="text-gray-300">Your SaaS is running at</span>{" "}
                <span className="text-violet-400">http://localhost:3000</span>
              </p>
              <p className="mt-1">
                <span className="text-violet-400">ok</span>{" "}
                <span className="text-gray-300">Auth, Payments, Database - all ready</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
