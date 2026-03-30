"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  CreditCard,
  FileText,
  Calendar,
  GraduationCap,
  MessageCircle,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "My Profile", icon: User },
  { href: "/dashboard/membership", label: "Membership", icon: CreditCard },
  { href: "/dashboard/documents", label: "Documents", icon: FileText },
  { href: "/dashboard/events", label: "Events", icon: Calendar },
  { href: "/dashboard/training", label: "Training", icon: GraduationCap },
  { href: "/dashboard/support", label: "Support", icon: MessageCircle },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        id="dashboard-sidebar"
        className="hidden w-[220px] shrink-0 border-r bg-white lg:flex lg:flex-col"
      >
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {sidebarLinks.map((link) => {
            const isActive =
              link.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-teal/10 text-teal"
                    : "text-gray-600 hover:bg-gray-100 hover:text-navy"
                )}
              >
                <link.icon className="h-4.5 w-4.5 shrink-0" />
                {link.label}
              </Link>
            );
          })}

          <div className="mt-auto pt-4 border-t">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="h-4.5 w-4.5 shrink-0" />
              Sign Out
            </button>
          </div>
        </nav>
      </aside>

      {/* Mobile bottom nav */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-white lg:hidden">
        <nav className="flex items-center justify-around py-2">
          {sidebarLinks.slice(0, 5).map((link) => {
            const isActive =
              link.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium transition-colors",
                  isActive ? "text-teal" : "text-gray-500"
                )}
              >
                <link.icon className="h-5 w-5" />
                {link.label.replace("My ", "")}
              </Link>
            );
          })}
          <Link
            href="/dashboard/support"
            className={cn(
              "flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium transition-colors",
              pathname.startsWith("/dashboard/support")
                ? "text-teal"
                : "text-gray-500"
            )}
          >
            <MessageCircle className="h-5 w-5" />
            Support
          </Link>
        </nav>
      </div>
    </>
  );
}
