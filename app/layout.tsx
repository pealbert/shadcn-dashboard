import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@uploadthing/react/styles.css";
import NextTopLoader from "nextjs-toploader";

import { auth } from "@/auth";
import Providers from "@/components/layout/providers";

import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Next Shadcn",
	description: "Basic dashboard with Next.js and Shadcn",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
	const session = await auth();
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={`${inter.className} overflow-hidden`}>
				<NextTopLoader showSpinner={false} />
				<Providers session={session}>{children}</Providers>
				<Toaster />
			</body>
		</html>
	);
}
