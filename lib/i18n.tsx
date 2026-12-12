"use client";

import React, { createContext, useContext, useSyncExternalStore, ReactNode } from "react";
import { siteConfig } from "@/content/site.config";
import { localeBundles } from "@/content/locales";

interface TranslationTree {
	[key: string]: string | TranslationTree;
}

const translationBundles: Record<string, TranslationTree> = {
	...Object.fromEntries(Object.entries(localeBundles).map(([locale, bundle]) => [locale, bundle as TranslationTree])),
};

interface I18nContextType {
	locale: string;
	setLocale: (locale: string) => void;
	t: (key: string, params?: Record<string, string>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
	children: ReactNode;
}

const LOCALE_STORAGE_KEY = "locale";
const LOCALE_CHANGE_EVENT = "locale-change";

function subscribeToStoredLocale(onStoreChange: () => void) {
	window.addEventListener("storage", onStoreChange);
	window.addEventListener(LOCALE_CHANGE_EVENT, onStoreChange);

	return () => {
		window.removeEventListener("storage", onStoreChange);
		window.removeEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
	};
}

function getStoredLocale() {
	const maybeSavedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);

	return maybeSavedLocale && siteConfig.locales.includes(maybeSavedLocale)
		? maybeSavedLocale
		: siteConfig.defaultLocale;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
	const locale = useSyncExternalStore(subscribeToStoredLocale, getStoredLocale, () => siteConfig.defaultLocale);

	const setLocale = (nextLocale: string) => {
		if (!siteConfig.locales.includes(nextLocale)) {
			return;
		}

		localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
		window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
	};

	const t = (key: string, params?: Record<string, string>): string => {
		const keys = key.split(".");
		const activeTranslations = translationBundles[locale] ?? translationBundles.en;

		let value: string | TranslationTree | undefined = activeTranslations;
		for (const k of keys) {
			if (typeof value !== "object" || value === null) {
				value = undefined;
				break;
			}
			value = value[k];
		}

		if (typeof value !== "string") {
			return key;
		}

		if (!params) {
			return value;
		}

		return value.replace(/\{(\w+)\}/g, (match, paramKey) => params[paramKey] ?? match);
	};

	return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
};

export function useI18n() {
	const context = useContext(I18nContext);
	if (!context) {
		throw new Error("useI18n must be used within I18nProvider");
	}
	return context;
}
