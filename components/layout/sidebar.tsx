"use client";
import { ChevronLeft, Gem } from "lucide-react";

import { DashboardNav } from "@/components/dashboard-nav";
import { navItems } from "@/constants/data";
import { useSidebar } from "@/hooks/useSidebar";
import { cn } from "@/lib/utils";

type SidebarProps = {
	className?: string;
};

export default function Sidebar({ className }: SidebarProps) {
	const { isMinimized, toggle } = useSidebar();

	const handleToggle = () => {
		toggle();
	};

	return (
		<aside
			className={cn(
				`relative hidden h-screen flex-none border-r bg-card transition-[width] duration-500 md:block`,
				!isMinimized ? "w-72" : "w-18",
				className,
			)}
		>
			<div className={cn("hidden items-center gap-2 p-5 pt-10 lg:flex", isMinimized && "ml-1")}>
				<Gem size={20} />
				<h2 className={cn("text-xl font-bold tracking-tight", isMinimized && "hidden")}>ShadCN</h2>
			</div>
			<ChevronLeft
				className={cn(
					"absolute top-10 -right-3 z-50 cursor-pointer rounded-full border bg-background text-3xl text-foreground",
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
