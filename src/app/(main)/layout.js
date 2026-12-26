import { requireAuth } from "@/features/auth/lib/auth";
import SidebarShell from "@/components/mentor/layout/SidebarShell";

const SidebarLayout = async ({ children }) => {
    const user = await requireAuth();

    return (
        <SidebarShell name={user.name} role={user.role}>
            {children}
        </SidebarShell>
    );
};

export default SidebarLayout;