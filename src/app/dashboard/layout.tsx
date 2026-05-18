import { AppSidebar } from "@/src/components/layout/app-sidebar";
import { SidebarProvider } from "@/src/components/ui/sidebar";

import { createClient } from "@/src/utils/supabase/server";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser();

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user?.id)
        .single();

    return (
        <SidebarProvider>
            <div className="flex min-h-screen bg-zinc-50 font-sans">
                <AppSidebar fullName={profile?.full_name ?? "User"} />

                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </SidebarProvider>
    );
}