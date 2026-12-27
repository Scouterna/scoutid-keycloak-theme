// The theme's texts live twice: messages_*.properties (Keycloak, deployment) and src/login/i18n.ts (Storybook).
// This fails if they differ in keys or text, so the copy in i18n.ts cannot drift.
import { readFileSync } from "node:fs";

const read = (path) =>
	readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const fromProperties = (text) =>
	Object.fromEntries(
		text
			.split("\n")
			.filter((line) => line.trim() !== "" && !line.startsWith("#"))
			.map((line) => [
				line.split("=")[0].trim(),
				line.slice(line.indexOf("=") + 1).trim(),
			]),
	);

// `key: "text",` or `"key": "text",`, the text possibly on the next line.
const fromI18n = (block) =>
	Object.fromEntries(
		[...block.matchAll(/^\t\t\t"?([\w.-]+)"?:\s*"((?:[^"\\]|\\.)*)",?$/gm)].map(
			(m) => [m[1], JSON.parse(`"${m[2]}"`)],
		),
	);

const i18n = read("src/login/i18n.ts").replace(/:\s*\n\s*"/g, ': "');
const blocks = {
	en: i18n.slice(i18n.indexOf("\t\ten: {"), i18n.indexOf("\t\tsv: {")),
	sv: i18n.slice(i18n.indexOf("\t\tsv: {")),
};

let problems = 0;
for (const lang of ["en", "sv"]) {
	const props = fromProperties(read(`src/login/messages_${lang}.properties`));
	const ts = fromI18n(blocks[lang]);
	for (const key of new Set([...Object.keys(props), ...Object.keys(ts)])) {
		if (props[key] !== ts[key]) {
			problems++;
			console.error(
				`${lang}: "${key}" differs\n  properties: ${props[key]}\n  i18n.ts:    ${ts[key]}`,
			);
		}
	}
}
if (problems) process.exit(1);
console.log("messages_*.properties and i18n.ts agree");
