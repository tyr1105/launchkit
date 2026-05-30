// Stripe payment configuration
// Safe initialization - works without API key during build
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2026-05-27.dahlia",
});

// Price configuration - edit here to set your pricing
export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    features: [
      "1 project",
      "Basic analytics",
      "Community support",
    ],
  },
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRO_PRICE_ID || "price_placeholder",
    price: 1900, // $19/month
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "Custom domain",
      "API access",
    ],
  },
} as const;

export type PlanType = keyof typeof PLANS;
