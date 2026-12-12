import JsonLd from "@/components/JsonLd";
import HomePage from "@/components/HomePage";
import { siteConfig } from "@/content/site.config";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { fetchLumaEvents, type LumaEvent, type LumaEventPeriod } from "@/lib/luma";

export const revalidate = 600;

async function fetchLumaEventsOrEmpty(period: LumaEventPeriod): Promise<LumaEvent[]> {
	try {
		return await fetchLumaEvents(period);
	} catch (error) {
		if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) {
			throw error;
		}

		console.error(`Failed to load ${period} Luma events during build`, error);

		return [];
	}
}

function buildHomeJsonLd(maybeNextEvent: LumaEvent | undefined) {
	const organization = {
		"@type": "Organization",
		name: siteConfig.communityName,
		url: siteConfig.cursorCommunityUrl,
	};

	const eventItems = maybeNextEvent
		? [
				{
					"@type": "Event",
					name: maybeNextEvent.title,
					startDate: maybeNextEvent.startAt,
					location: {
						"@type": "Place",
						name: maybeNextEvent.location,
					},
					organizer: organization,
					url: maybeNextEvent.lumaUrl,
					eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
					eventStatus: "https://schema.org/EventScheduled",
				},
			]
		: [];

	return {
		"@context": "https://schema.org",
		"@graph": [organization, ...eventItems],
	};
}

export default async function Page() {
	const [upcomingEvents, pastEvents] = await Promise.all([
		fetchLumaEventsOrEmpty("future"),
		fetchLumaEventsOrEmpty("past"),
	]);

	return (
		<main className="min-h-screen bg-cursor-bg text-cursor-text">
			<JsonLd data={buildHomeJsonLd(upcomingEvents.at(0))} />
			<HomePage upcomingEvents={upcomingEvents} pastEvents={pastEvents} />
		</main>
	);
}
