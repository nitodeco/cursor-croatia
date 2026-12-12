"use client";

import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { siDiscord } from "simple-icons";
import HeroHeader from "@/components/HeroHeader";
import AmbassadorSection from "@/components/AmbassadorSection";
import UpcomingEvents from "@/components/UpcomingEvents";
import PastEvents from "@/components/PastEvents";
import Partners from "@/components/Partners";
import { siteConfig } from "@/content/site.config";
import { useI18n } from "@/lib/i18n";
import type { LumaEvent } from "@/lib/luma";
import { NextEventCountdownProvider } from "@/lib/nextEventCountdown";

const DiscordIcon: React.FC = () => {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5">
			<path d={siDiscord.path} fill="currentColor" />
		</svg>
	);
};

const DiscordSection: React.FC = () => {
	const { t } = useI18n();

	return (
		<motion.section
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-50px" }}
			transition={{ duration: 0.5 }}
			className="mb-12 w-full"
		>
			<div className="rounded-md border border-cursor-border bg-cursor-bg-dark p-5 md:p-6">
				<div className="flex items-start justify-between gap-4">
					<div className="min-w-0">
						<h2 className="text-sm md:text-base font-medium text-cursor-text">{t("discord.title")}</h2>
						<p className="mt-2 text-sm text-cursor-text-muted">{t("discord.description")}</p>
					</div>
					<div className="rounded border border-cursor-border p-2 text-cursor-text-muted">
						<DiscordIcon />
					</div>
				</div>
				<a
					href={siteConfig.discordUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="mt-4 inline-flex items-center justify-center rounded border border-cursor-border-emphasis px-4 py-2 text-sm font-medium text-cursor-text hover:text-cursor-text-muted transition-colors"
				>
					{t("discord.join")}
				</a>
			</div>
		</motion.section>
	);
};

interface HomePageProps {
	upcomingEvents: LumaEvent[];
	pastEvents: LumaEvent[];
}

export const HomePage: React.FC<HomePageProps> = ({ upcomingEvents, pastEvents }) => {
	const { t } = useI18n();

	return (
		<NextEventCountdownProvider maybeNextEvent={upcomingEvents.at(0) ?? null}>
			<HeroHeader />

			<div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
				<UpcomingEvents events={upcomingEvents} />
				<PastEvents events={pastEvents} />
				<DiscordSection />
				<AmbassadorSection />

				<motion.footer
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true, margin: "-50px" }}
					transition={{ duration: 0.5 }}
					className="mt-24 pt-8 border-t border-cursor-border text-center"
				>
					<Partners />
					<p className="text-cursor-text-muted text-sm mb-3">{siteConfig.footerTagline || t("footer.madeWith")}</p>
					<div className="flex items-center justify-center gap-4">
						<a
							href={siteConfig.lumaUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="text-cursor-text hover:text-cursor-text-muted transition-colors text-sm"
						>
							{t("footer.allEvents")}
						</a>
						<span className="text-cursor-text-faint">·</span>
						<a
							href={siteConfig.cursorCommunityUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="text-cursor-text hover:text-cursor-text-muted transition-colors text-sm"
						>
							{t("footer.community")}
						</a>
					</div>
					<div className="mt-8 flex items-center justify-center gap-8 md:gap-10">
						<a
							href={siteConfig.spaceXsiUrl}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="SpaceXSI"
							className="opacity-70 transition-opacity hover:opacity-100"
						>
							<Image src="/images/brands/spacexsi.svg" alt="SpaceXSI" width={52} height={20} className="h-5 w-auto" />
						</a>
						<a
							href={siteConfig.cursorUrl}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Cursor"
							className="opacity-70 transition-opacity hover:opacity-100"
						>
							<Image src="/images/brands/cursor.svg" alt="Cursor" width={21} height={24} className="h-6 w-auto" />
						</a>
						<a
							href={siteConfig.grokBotUrl}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Grok Bot"
							className="opacity-70 transition-opacity hover:opacity-100"
						>
							<Image src="/images/brands/grok-bot.svg" alt="Grok Bot" width={28} height={28} className="h-7 w-auto" />
						</a>
					</div>
				</motion.footer>
			</div>
		</NextEventCountdownProvider>
	);
};

export default HomePage;
