import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from "vite";

// Every custom `scoutid.*` message key, read from the Swedish properties file so
// new keys are exposed to realm overrides automatically.
const scoutidMessageKeys = readFileSync(
	new URL("./src/login/messages_sv.properties", import.meta.url),
	"utf8",
)
	.split("\n")
	.map((line) => line.split("=")[0].trim())
	.filter((key) => key.startsWith("scoutid."));

// The keys end up inside a FreeMarker string literal below: refuse anything that could break out of it.
for (const key of scoutidMessageKeys) {
	if (!/^[\w.-]+$/.test(key)) throw new Error(`Invalid message key: ${key}`);
}

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		react(),
		keycloakify({
			themeName: ["scoutid"],
			accountThemeImplementation: "none",
			groupId: "se.scouterna.keycloak",
			artifactId: "scoutid-keycloak-theme",
			// Expose these custom keys to Keycloak's realm-level Internationalization
			// overrides. Without this, only the theme's own value (from i18n.ts /
			// messages_*.properties) would ever be used - admins couldn't override
			// them per realm. The theme value still acts as the fallback when no
			// realm override is set.
			// @see: https://docs.keycloakify.dev/configuration-options/kccontextexclusionsftl
			//
			// One flat hash literal on purpose: Keycloakify's per-key macro
			// (<@addToXKeycloakifyMessagesIfMessageKey>) nests one FreeMarker hash
			// concatenation per key, and with ~80 keys the lookup overflows the stack
			// ("StackOverflowError" on every login page).
			kcContextExclusionsFtl: `<#assign xKeycloakify = xKeycloakify + { "messages": xKeycloakify.messages + { ${scoutidMessageKeys
				.map((key) => `"${key}": msg("${key}")`)
				.join(", ")} } }>`,
		}),
		tailwindcss(),
	],
});
