import type { LumaEvent } from "@/lib/luma";

export function formatEventDate(
	event: Pick<LumaEvent, "startAt" | "timeZone">,
	locale: string,
	monthFormat: "short" | "long",
): string {
	return new Date(event.startAt).toLocaleDateString(locale === "en" ? "en-US" : locale, {
		year: "numeric",
		month: monthFormat,
		day: "numeric",
		timeZone: event.timeZone,
	});
}
