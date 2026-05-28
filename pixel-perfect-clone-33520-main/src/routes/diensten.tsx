import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";

import { BackButton } from "@/components/ui/back-button";

export const Route = createFileRoute("/diensten")({
  component: DienstenLayout,
});

function DienstenLayout() {
  const isOverview = useRouterState({
    select: (s) => s.location.pathname.replace(/\/$/, "") === "/diensten",
  });

  return (
    <>
      {!isOverview && (
        <div className="bg-gradient-to-b from-white via-slate-50 to-white">
          <div className="mx-auto max-w-7xl px-6 pt-6 lg:pt-8">
            <BackButton />
          </div>
        </div>
      )}
      <Outlet />
    </>
  );
}
