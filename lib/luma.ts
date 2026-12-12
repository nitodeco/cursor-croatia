import { siteConfig } from "@/content/site.config";
import { eventOverrides } from "@/content/events";

export type LumaEventPeriod = "future" | "past";

export type LumaEvent = {
	id: string;
	title: string;
	location: string;
	city: string;
	date: string;
	startAt: string;
	timeZone: string;
	lumaUrl: string;
	thumbnail?: string;
	attendees?: number;
	recapPath?: string;
};

type LumaGeoAddressInfo = {
	full_address?: string;
	address?: string;
	city?: string;
	city_state?: string;
	country?: string;
};

type LumaCalendarEvent = {
	api_id: string;
	name: string;
	start_at: string;
	url?: string;
	cover_url?: string;
	geo_address_info?: LumaGeoAddressInfo | null;
	timezone?: string;
};

type LumaCalendarEntry = {
	event: LumaCalendarEvent;
	guest_count?: number;
};

type LumaCalendarItemsResponse = {
	entries?: LumaCalendarEntry[];
	has_more?: boolean;
	next_cursor?: string;
};

function formatEventDate(startAt: string): string {
	return startAt.slice(0, 10);
}

function formatEventLocation(geoAddressInfo: LumaGeoAddressInfo | null | undefined): string {
	if (!geoAddressInfo) {
		return siteConfig.city;
	}

	const venueName = geoAddressInfo.address?.trim();
	const cityName = geoAddressInfo.city?.trim();

	if (venueName && cityName) {
		return `${venueName}, ${cityName}`;
	}

	if (geoAddressInfo.city_state?.trim()) {
		return geoAddressInfo.city_state.trim();
	}

	if (geoAddressInfo.full_address?.trim()) {
		return geoAddressInfo.full_address.trim();
	}

	return cityName || siteConfig.city;
}

function getEventCity(geoAddressInfo: LumaGeoAddressInfo | null | undefined): string {
	return geoAddressInfo?.city?.trim() || siteConfig.city;
}

function mapLumaEntryToEvent(entry: LumaCalendarEntry): LumaEvent | null {
	const event = entry.event;

	if (!event?.start_at || !event.name) {
		return null;
	}

	const eventSlug = event.url?.trim();
	const override = eventOverrides[event.api_id] ?? (eventSlug ? eventOverrides[eventSlug] : undefined);

	return {
		id: event.api_id,
		title: event.name,
		location: formatEventLocation(event.geo_address_info),
		city: getEventCity(event.geo_address_info),
		date: formatEventDate(event.start_at),
		startAt: event.start_at,
		timeZone: event.timezone || siteConfig.timeZone,
		lumaUrl: eventSlug ? `https://luma.com/${eventSlug}` : siteConfig.lumaUrl,
		thumbnail: event.cover_url || undefined,
		attendees: entry.guest_count,
		recapPath: override?.recapPath,
	};
}

export async function fetchLumaEvents(period: LumaEventPeriod): Promise<LumaEvent[]> {
	const calendarApiId = siteConfig.lumaCalendarId;
	const collectedEntries: LumaCalendarEntry[] = [];
	let paginationCursor: string | undefined;

	do {
		const requestUrl = new URL("https://api.lu.ma/calendar/get-items");
		requestUrl.searchParams.set("calendar_api_id", calendarApiId);
		requestUrl.searchParams.set("period", period);

		if (paginationCursor) {
			requestUrl.searchParams.set("pagination_cursor", paginationCursor);
		}

		const response = await fetch(requestUrl, {
			headers: {
				Accept: "application/json",
				"User-Agent": "events-fetcher/1.0",
			},
			next: {
				revalidate: 600,
			},
		});

		if (!response.ok) {
			throw new Error(`Luma calendar request failed with status ${response.status}`);
		}

		const payload = (await response.json()) as LumaCalendarItemsResponse;
		collectedEntries.push(...(payload.entries ?? []));
		paginationCursor = payload.has_more ? payload.next_cursor : undefined;
	} while (paginationCursor);

	const now = Date.now();

	const mappedEvents = collectedEntries
		.map(mapLumaEntryToEvent)
		.filter((event): event is LumaEvent => event !== null)
		.filter((event) => {
			const startTime = new Date(event.startAt).getTime();
			return period === "future" ? startTime > now : startTime <= now;
		})
		.sort((firstEvent, secondEvent) => {
			const firstStart = new Date(firstEvent.startAt).getTime();
			const secondStart = new Date(secondEvent.startAt).getTime();
			return period === "future" ? firstStart - secondStart : secondStart - firstStart;
		});

	return mappedEvents;
}
