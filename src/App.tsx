import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Section from "./pages/Section.tsx";
import Entry from "./pages/Entry.tsx";
import Settings from "./pages/Settings.tsx";
import YearRollover from "./pages/YearRollover.tsx";
import { setActiveYearLocal } from "./lib/plannerYear";
import GoogleCalendarReturn from "./pages/oauth/GoogleCalendarReturn.tsx";
import NotFound from "./pages/NotFound.tsx";
import Landing from "./pages/Landing.tsx";
import BrandedByHome from "./pages/BrandedByHome.tsx";
import Hub from "./pages/Hub.tsx";
import Booth from "./pages/Booth.tsx";
import Snap from "./pages/Snap.tsx";
import Stash from "./pages/Stash";
import Care from "./pages/Care";
import Signal from "./pages/Signal";
import Guard from "./pages/Guard";
import Unlock from "./pages/Unlock.tsx";
import ThankYou from "./pages/ThankYou.tsx";
import Unsubscribe from "./pages/Unsubscribe.tsx";
import PlannerDetail from "./pages/PlannerDetail.tsx";
import Packs from "./pages/Packs.tsx";
import Subscribe from "./pages/Subscribe.tsx";
import AdminPlanner from "./pages/AdminPlanner.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import Auth from "./pages/Auth.tsx";
import { OnboardingFlow } from "./components/onboarding/OnboardingFlow";
import { SplashScreen } from "./components/SplashScreen";
import { BuildStamp } from "./components/BuildStamp";
import { useUserSettings } from "./hooks/useUserSettings";
import { useCoverTheme } from "./hooks/useCoverTheme";
import { getCover } from "./data/covers";
import { useEntitlements } from "./hooks/useEntitlements";
import { purgeLegacyUnlockKeys } from "./lib/unlock";
import { PLANNERS } from "./data/planners";
import { initSync } from "./lib/sync";
import { PlannerCoverProvider } from "./contexts/PlannerCoverContext";
import { PaymentTestModeBanner } from "./components/PaymentTestModeBanner";

const queryClient = new QueryClient();

const PRIMARY_PLANNER_ID = PLANNERS[0].id;

function MembershipLocked() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-background">
      <div className="planner-card max-w-md w-full text-center space-y-4">
        <h1 className="font-display text-2xl">Your planner is waiting</h1>
        <p className="text-sm text-muted-foreground">
          Activate your planner once for $21.97 — the whole planner and 1 cover are yours to keep,
          with 30 days of cloud backup and sync included (then $10/month).
        </p>
        <p className="text-xs text-muted-foreground">
          Everything you've already written, your photos and your settings are safely stored — they
          are safe on this device and in your cloud backup.
        </p>
        <a
          href="/subscribe"
          className="inline-flex items-center justify-center w-full h-11 rounded-md bg-primary text-primary-foreground text-sm font-medium"
        >
          Activate my planner — $21.97
        </a>
        <a href="/" className="block text-xs underline text-muted-foreground">
          Back to home
        </a>
      </div>
    </div>
  );
}

function RequireUnlock({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { loading, hasPlanner, userId } = useEntitlements();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">
        Checking your account…
      </div>
    );
  }
  if (!userId) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }
  if (!hasPlanner(PRIMARY_PLANNER_ID)) {
    return <MembershipLocked />;
  }
  return <>{children}</>;
}

function PlannerApp() {
  const { settings, loading } = useUserSettings();
  useEffect(() => {
    if (settings?.plannerYear && String(settings.plannerYear) !== localStorage.getItem("planner-active-year")) {
      setActiveYearLocal(settings.plannerYear);
    }
  }, [settings?.plannerYear]);
  const [splashed, setSplashed] = useState(false);
  useCoverTheme(settings?.coverId);

  if (loading || !settings) return null;
  if (!settings.onboarded) return <OnboardingFlow />;

  return (
    <PlannerCoverProvider showCover={() => setSplashed(false)}>
      {!splashed && (
        <SplashScreen
          cover={getCover(settings.coverId)}
          plannerName={settings.plannerName}
          ownerName={settings.ownerName}
          onOpen={() => setSplashed(true)}
        />
      )}
      <Routes>
        <Route path="/app" element={<Index />} />
        <Route path="/section/:pageTypeId" element={<Section />} />
        <Route path="/entry/:entryId" element={<Entry />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/new-year" element={<YearRollover />} />
        <Route path="/oauth/google-calendar/return" element={<GoogleCalendarReturn />} />
      </Routes>
    </PlannerCoverProvider>
  );
}

const STOREFRONT_PATHS = [
  "/",
  "/shop",
  "/hub",
  "/booth",
  "/snap",
  "/stash",
  "/care",
  "/signal",
  "/guard",
  "/packs",
  "/subscribe",
  "/unlock",
  "/auth",
  "/thank-you",
  "/unsubscribe",
  "/admin-planner",
  "/admin/dashboard",
];

function isStorefrontPath(pathname: string) {
  if (pathname === "/") return true;
  if (pathname.startsWith("/planner/")) return true;
  return STOREFRONT_PATHS.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

/**
 * Storefront pages (home, shop, planner detail, hub, app pages) start at the top
 * every time they open. The planner itself keeps its own scroll position.
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (isStorefrontPath(pathname)) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [pathname]);
  return null;
}

const App = () => {
  useEffect(() => { purgeLegacyUnlockKeys(); initSync(); }, []);
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BuildStamp />
      <PaymentTestModeBanner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<BrandedByHome />} />
          <Route path="/shop" element={<Landing />} />
          <Route path="/hub" element={<Hub />} />
          <Route path="/booth" element={<Booth />} />
          <Route path="/snap" element={<Snap />} />
          <Route path="/stash" element={<Stash />} />
          <Route path="/care" element={<Care />} />
          <Route path="/signal" element={<Signal />} />
          <Route path="/guard" element={<Guard />} />
          <Route path="/planner/:plannerId" element={<PlannerDetail />} />
          <Route path="/packs" element={<Packs />} />
          <Route path="/subscribe" element={<Subscribe />} />
          <Route path="/unlock" element={<Unlock />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin-planner" element={<AdminPlanner />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route
            path="/*"
            element={
              <RequireUnlock>
                <PlannerApp />
              </RequireUnlock>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
