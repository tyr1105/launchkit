import { Rocket } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              LaunchKit
            </span>
          </div>

          <div className="flex items-center gap-8 text-sm text-gray-500 dark:text-gray-400">
            <a href="#features" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
              Pricing
            </a>
            <a href="https://github.com/tyr1105/launchkit" target="_blank" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
              GitHub
            </a>
            <a href="https://twitter.com" target="_blank" className="hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
              Twitter
            </a>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Built with love. Ship faster.
          </p>
        </div>
      </div>
    </footer>
  );
}
