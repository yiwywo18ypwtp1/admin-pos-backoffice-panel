"use client"

import Link from "next/link";
import {
    LayoutDashboard,
    Package,
    Folder,
    Wrench,
    ShoppingCart,
    Users,
    Link2,
    LogIn,
    LogOut
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
    SidebarFooter,
} from "@/src/components/ui/sidebar";

import { createClient } from "@/src/utils/supabase/client";
import { useRouter } from "next/navigation";

const ITEMS = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Products",
        url: "/dashboard/products",
        icon: Package,
    },
    {
        title: "Categories",
        url: "/dashboard/categories",
        icon: Folder,
    },
    {
        title: "Modifiers",
        url: "/dashboard/modifiers",
        icon: Wrench,
    },
    {
        title: "Orders",
        url: "/dashboard/orders",
        icon: ShoppingCart,
    },
    {
        title: "Users",
        url: "/dashboard/users",
        icon: Users,
    },
    {
        title: "Assign Modifiers",
        url: "/dashboard/assign-modifiers",
        icon: Link2,
    },
];

type Props = {
    fullName: string;
};

export function AppSidebar({ fullName }: Props) {
    const supabase = createClient();
    const router = useRouter();

    async function handleLogout() {
        await supabase.auth.signOut();

        router.push("/login");
        router.refresh();
    }

    return (
        <Sidebar>
            <SidebarHeader className="p-4 text-lg font-semibold">
                <Link href="/" >Products Admin panel</Link>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {ITEMS.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <Link href={item.url}>
                                            <item.icon className="size-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton onClick={handleLogout} className="w-full flex items-center justify-center">
                            <span>{fullName}</span>
                            <span>Logout</span>
                            <LogOut className="size-4" />
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar >
    );
}