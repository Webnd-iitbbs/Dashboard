import { requireAuth } from "@/features/auth/lib/auth";
import SidebarShell from "@/components/mentor/layout/SidebarShell";

const SidebarLayout = async ({ children }) => {
    const user = await requireAuth();

    return (
        <SidebarShell
            userId={user.id}
            name={user.name}
            role={user.role}
            image={user.image}
        >
            {children}
        </SidebarShell>
    );
};

export default SidebarLayout;