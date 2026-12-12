"use client";

import React from "react";
import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { formatEventDate } from "@/lib/formatEventDate";
import type { LumaEvent } from "@/lib/luma";

interface PastEventsProps {
	events: LumaEvent[];
}

export const PastEvents: React.FC<PastEventsProps> = ({ events: pastEvents }) => {
	const { t, locale } = useI18n();

	if (pastEvents.length === 0) {
		return null;
	}

	return (
		<motion.section
			id="recaps"
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-50px" }}
			transition={{ duration: 0.5 }}
			className="mb-16 scroll-mt-8"
		>
			<h2 className="text-xs uppercase tracking-wider text-cursor-text-muted font-medium mb-4">
				{t("home.pastEvents")}
			</h2>

			<div className="space-y-3">
				{pastEvents.map((event, index) => {
					const shortDate = formatEventDate(event, locale, "short");

					const rowContent = (
						<div className="flex items-start gap-3 md:gap-4">
							{event.thumbnail ? (
								<div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-cursor-surface">
									<Image src={event.thumbnail} alt={event.title} fill sizes="48px" className="object-cover" />
								</div>
							) : null}
							<div className="flex-1 min-w-0">
								<h3 className="text-cursor-text font-medium text-sm group-hover:text-cursor-text-muted transition-colors">
									{event.title}
								</h3>
								<p className="mt-1 text-xs text-cursor-text-muted">{shortDate}</p>
								<p className="mt-1 text-xs text-cursor-text-muted">{event.city}</p>
							</div>
						</div>
					);

					const rowClassName = "block group";

					if (event.recapPath) {
						return (
							<motion.div
								key={event.id}
								initial={{ opacity: 0, y: 10 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: "-50px" }}
								transition={{ duration: 0.4, delay: index * 0.08 }}
							>
								<Link href={event.recapPath} className={rowClassName}>
									{rowContent}
								</Link>
							</motion.div>
						);
					}

					return (
						<motion.div
							key={event.id}
							initial={{ opacity: 0, y: 10 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-50px" }}
							transition={{ duration: 0.4, delay: index * 0.08 }}
						>
							<a href={event.lumaUrl} target="_blank" rel="noopener noreferrer" className={rowClassName}>
								{rowContent}
							</a>
						</motion.div>
					);
				})}
			</div>
		</motion.section>
	);
};

export default PastEvents;
