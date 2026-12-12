"use client";

import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { Globe } from "lucide-react";
import { ambassadors } from "@/content/ambassadors";
import { siteConfig } from "@/content/site.config";
import { useI18n } from "@/lib/i18n";

const XIcon: React.FC = () => {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4" fill="currentColor">
			<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
		</svg>
	);
};

const LinkedInIcon: React.FC = () => {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4" fill="currentColor">
			<path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5v-9h3ZM6.5 8.25A1.75 1.75 0 1 1 8.3 6.5a1.78 1.78 0 0 1-1.8 1.75ZM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19V19h-3v-9h2.9v1.3A3.11 3.11 0 0 1 15.6 10c1.55 0 3.36.86 3.36 3.66Z" />
		</svg>
	);
};

const GitHubIcon: React.FC = () => {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4" fill="currentColor">
			<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
		</svg>
	);
};

interface SocialIconProps {
	kind: "x" | "linkedin" | "github" | "website";
}

const SocialIcon: React.FC<SocialIconProps> = ({ kind }) => {
	if (kind === "x") return <XIcon />;
	if (kind === "linkedin") return <LinkedInIcon />;
	if (kind === "github") return <GitHubIcon />;
	return <Globe className="w-4 h-4" />;
};

export const AmbassadorSection: React.FC = () => {
	const { t } = useI18n();

	if (ambassadors.length === 0) {
		return null;
	}

	return (
		<motion.section
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-50px" }}
			transition={{ duration: 0.5 }}
			className="mb-16 w-full"
		>
			<h2 className="text-xs uppercase tracking-wider text-cursor-text-muted font-medium mb-4">
				{t("ambassadors.title", { communityName: siteConfig.communityName })}
			</h2>

			<div className="flex w-full flex-wrap gap-4">
				{ambassadors.map((ambassador, index) => {
					const links = [
						{ kind: "x" as const, href: ambassador.links.x },
						{ kind: "linkedin" as const, href: ambassador.links.linkedin },
						{ kind: "github" as const, href: ambassador.links.github },
						{ kind: "website" as const, href: ambassador.links.website },
					].filter((entry) => Boolean(entry.href));

					return (
						<motion.article
							key={ambassador.name}
							initial={{ opacity: 0, y: 10 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-50px" }}
							transition={{ duration: 0.3, delay: index * 0.07 }}
							className="bg-cursor-bg-dark border border-cursor-border rounded-md p-5 h-full flex flex-col w-full grow basis-72"
						>
							<div className="flex items-center gap-4 grow">
								<div className="relative w-14 h-14 rounded-full overflow-hidden border border-cursor-border-emphasis">
									<Image src={ambassador.photo} alt={ambassador.name} fill className="object-cover" sizes="56px" />
								</div>
								<div>
									<p className="text-cursor-text font-medium">{ambassador.name}</p>
									{ambassador.role ? <p className="text-cursor-text-muted text-sm">{ambassador.role}</p> : null}
								</div>
							</div>

							{links.length > 0 ? (
								<div className="flex items-center gap-3 mt-4">
									{links.map((link) => (
										<a
											key={`${ambassador.name}-${link.kind}`}
											href={link.href}
											target="_blank"
											rel="noopener noreferrer"
											className="p-2 rounded border border-cursor-border text-cursor-text-muted hover:text-cursor-text hover:border-cursor-border-emphasis transition-colors"
											aria-label={`${ambassador.name} ${link.kind}`}
										>
											<SocialIcon kind={link.kind} />
										</a>
									))}
								</div>
							) : null}
						</motion.article>
					);
				})}
			</div>
		</motion.section>
	);
};

export default AmbassadorSection;
