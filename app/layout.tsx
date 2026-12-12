import React from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { I18nProvider } from "@/lib/i18n";
import { siteConfig } from "@/content/site.config";
import "./globals.css";

const siteUrl = (
	process.env.NEXT_PUBLIC_SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: "https://cursor-croatia.com")
).replace(/\/$/, "");

const title = "Cursor Croatia";
const description = siteConfig.description;
const ogImage = siteConfig.ogImage;

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: title,
		template: `%s | ${title}`,
	},
	description,
	alternates: {
		canonical: siteUrl,
	},
	openGraph: {
		title,
		description,
		type: "website",
		url: siteUrl,
		siteName: title,
		locale: siteConfig.defaultLocale === "en" ? "en_US" : siteConfig.defaultLocale,
		images: [
			{
				url: ogImage,
				width: 1200,
				height: 630,
				alt: `${title} community in ${siteConfig.city}`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: [ogImage],
	},
};

interface RootLayoutProps {
	children: React.ReactNode;
}

export const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
	return (
		<html lang={siteConfig.defaultLocale}>
			<body className="antialiased">
				<I18nProvider>{children}</I18nProvider>
				<Analytics />
			</body>
		</html>
	);
};

export default RootLayout;
