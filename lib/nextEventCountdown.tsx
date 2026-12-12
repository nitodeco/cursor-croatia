"use client";

import React, { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { LumaEvent } from "@/lib/luma";

export type CountdownValues = {
	days: number;
	hours: number;
	minutes: number;
	seconds: number;
};

type NextEventCountdownContextValue = {
	maybeNextEvent: LumaEvent | null;
	maybeCountdownValues: CountdownValues | null;
};

const SECOND_IN_MS = 1_000;
const MINUTE_IN_MS = 60 * SECOND_IN_MS;
const HOUR_IN_MS = 60 * MINUTE_IN_MS;
const DAY_IN_MS = 24 * HOUR_IN_MS;

const NextEventCountdownContext = createContext<NextEventCountdownContextValue>({
	maybeNextEvent: null,
	maybeCountdownValues: null,
});

function getCountdownValues(startAt: string): CountdownValues | null {
	const remainingInMs = new Date(startAt).getTime() - Date.now();

	if (remainingInMs <= 0) {
		return null;
	}

	return {
		days: Math.floor(remainingInMs / DAY_IN_MS),
		hours: Math.floor((remainingInMs % DAY_IN_MS) / HOUR_IN_MS),
		minutes: Math.floor((remainingInMs % HOUR_IN_MS) / MINUTE_IN_MS),
		seconds: Math.floor((remainingInMs % MINUTE_IN_MS) / SECOND_IN_MS),
	};
}

export function formatCountdownValue(value: number) {
	return value.toString().padStart(2, "0");
}

interface NextEventCountdownProviderProps {
	maybeNextEvent: LumaEvent | null;
	children: ReactNode;
}

export const NextEventCountdownProvider: React.FC<NextEventCountdownProviderProps> = ({ maybeNextEvent, children }) => {
	const [maybeCountdownValues, setMaybeCountdownValues] = useState<CountdownValues | null>(null);
	const maybeStartAt = maybeNextEvent?.startAt;

	useEffect(() => {
		if (!maybeStartAt) {
			return;
		}

		const updateCountdownValues = () => {
			setMaybeCountdownValues(getCountdownValues(maybeStartAt));
		};

		updateCountdownValues();
		const intervalId = window.setInterval(updateCountdownValues, SECOND_IN_MS);

		return () => {
			window.clearInterval(intervalId);
		};
	}, [maybeStartAt]);

	return (
		<NextEventCountdownContext.Provider
			value={{ maybeNextEvent, maybeCountdownValues: maybeNextEvent ? maybeCountdownValues : null }}
		>
			{children}
		</NextEventCountdownContext.Provider>
	);
};

export function useNextEventCountdown() {
	return useContext(NextEventCountdownContext);
}
