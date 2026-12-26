import { requireAuth } from "@/features/auth/lib/auth";
import SettingsSidebar from "@/components/settings/SettingsSidebar.jsx";

export default async function SettingsLayout({ children }) {
  await requireAuth();

  return (
    <div className="min-h-screen bg-[var(--wd-black)] text-[var(--wd-white)] flex flex-col lg:flex-row">
      <SettingsSidebar />
      <main className="flex-1 min-w-0 min-h-screen lg:h-screen lg:overflow-y-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8 wd-scroll">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}