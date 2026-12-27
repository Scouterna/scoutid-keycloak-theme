/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { ExtendKcContext } from "keycloakify/login";
import type { KcEnvName, ThemeName } from "../kc.gen";
import type {
	AccountChooserContext,
	ConsentContext,
	LoginMultiAccountContext,
	LogoutConfirmContext,
	SignedOutContext,
} from "./multiAccount";

export type KcContextExtension = {
	themeName: ThemeName;
	properties: Record<KcEnvName, string> & {};
	// NOTE: Here you can declare more properties to extend the KcContext
	// See: https://docs.keycloakify.dev/faq-and-help/some-values-you-need-are-missing-from-in-kccontext
};

// NOTE: Keycloakify finds extra page ids by scanning this file for string keys ending in
// the ftl extension and generates a template for each of them. Keep the keys as string literals and
// do not write such a pattern in comments (it would generate a stray template).
export type KcContextExtensionPerPage = {
	"login.ftl": LoginMultiAccountContext;
	"account-chooser.ftl": AccountChooserContext;
	"signed-out.ftl": SignedOutContext;
	"logout-confirm.ftl": LogoutConfirmContext;
	"login-oauth-grant.ftl": ConsentContext;
};

export type KcContext = ExtendKcContext<
	KcContextExtension,
	KcContextExtensionPerPage
>;
