"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useI18n } from "@/lib/i18n";
import { formatEventDate } from "@/lib/formatEventDate";
import type { LumaEvent } from "@/lib/luma";

interface UpcomingEventsProps {
	events: LumaEvent[];
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ events: upcomingEvents }) => {
	const { t, locale } = useI18n();

	if (upcomingEvents.length === 0) {
		return null;
	}

	return (
		<motion.section
			id="upcoming"
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-50px" }}
			transition={{ duration: 0.5 }}
			className="mb-10 scroll-mt-8"
		>
			<h2 className="text-xs uppercase tracking-wider text-cursor-text-muted font-medium mb-4">
				{t("home.upcomingEvents")}
			</h2>

			<div className="space-y-3">
				{upcomingEvents.map((event, index) => {
					const shortDate = formatEventDate(event, locale, "short");

					return (
						<motion.a
							key={event.id}
							href={event.lumaUrl}
							target="_blank"
							rel="noopener noreferrer"
							initial={{ opacity: 0, y: 10 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-50px" }}
							transition={{ duration: 0.4, delay: index * 0.08 }}
							className="block group"
						>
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
						</motion.a>
					);
				})}
			</div>
		</motion.section>
	);
};

export default UpcomingEvents;
