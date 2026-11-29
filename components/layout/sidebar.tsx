"use client";
import { ChevronLeft } from "lucide-react";
import { useSession } from "next-auth/react";

import { DashboardNav } from "@/components/dashboard-nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { navItems } from "@/constants/data";
import { useSidebar } from "@/hooks/useSidebar";
import { cn } from "@/lib/utils";

type SidebarProps = {
	className?: string;
};

export default function Sidebar({ className }: SidebarProps) {
	const { isMinimized, toggle } = useSidebar();
	const { data: session } = useSession();
	const user = session?.user;

	const handleToggle = () => {
		toggle();
	};

	return (
		<aside
			className={cn(
				"relative hidden h-screen flex-none border-r bg-card transition-[width] duration-500 md:block",
				!isMinimized ? "w-72" : "w-18",
				className,
			)}
		>
			<div className="hidden items-center gap-2 p-5 pt-10 lg:flex">
				<Avatar className="size-8">
					<AvatarImage src={user?.image ?? ""} alt={user?.name ?? ""} />
					<AvatarFallback>{user?.name?.[0]}</AvatarFallback>
				</Avatar>
				<h2 className={cn("truncate text-xl font-bold tracking-tight", isMinimized && "hidden")}>
					Logo
				</h2>
			</div>
			<ChevronLeft
				className={cn(
					"absolute top-11 -right-3 z-50 cursor-pointer rounded-full border bg-background text-3xl text-foreground",
					isMinimized && "rotate-180",
				)}
				onClick={handleToggle}
			/>
			<div className="space-y-4 py-4">
				<div className="px-3 py-2">
					<div className="mt-3 space-y-1">
						<DashboardNav items={navItems} />
					</div>
				</div>
			</div>
		</aside>
	);
}
