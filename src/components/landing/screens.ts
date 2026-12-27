import type { StaticImageData } from "next/image";
import enDashboard from "@/app/public/screens/en/dashboard.webp";
import enBudgets from "@/app/public/screens/en/budgets.webp";
import enReport from "@/app/public/screens/en/report.webp";
import deDashboard from "@/app/public/screens/de/dashboard.webp";
import deBudgets from "@/app/public/screens/de/budgets.webp";
import deReport from "@/app/public/screens/de/report.webp";
import frDashboard from "@/app/public/screens/fr/dashboard.webp";
import frBudgets from "@/app/public/screens/fr/budgets.webp";
import frReport from "@/app/public/screens/fr/report.webp";
import esDashboard from "@/app/public/screens/es/dashboard.webp";
import esBudgets from "@/app/public/screens/es/budgets.webp";
import esReport from "@/app/public/screens/es/report.webp";
import itDashboard from "@/app/public/screens/it/dashboard.webp";
import itBudgets from "@/app/public/screens/it/budgets.webp";
import itReport from "@/app/public/screens/it/report.webp";
import type { Lang } from "./i18n";

/**
 * Real app screens, rendered by the iOS app in each language with sample data:
 * US dollars in English, euros in the others.
 */
export const SCREENS: Record<
  Lang,
  {
    dashboard: StaticImageData;
    budgets: StaticImageData;
    report: StaticImageData;
  }
> = {
  en: { dashboard: enDashboard, budgets: enBudgets, report: enReport },
  de: { dashboard: deDashboard, budgets: deBudgets, report: deReport },
  fr: { dashboard: frDashboard, budgets: frBudgets, report: frReport },
  es: { dashboard: esDashboard, budgets: esBudgets, report: esReport },
  it: { dashboard: itDashboard, budgets: itBudgets, report: itReport },
};
