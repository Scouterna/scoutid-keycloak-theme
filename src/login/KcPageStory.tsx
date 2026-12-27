import { createGetKcContextMock } from "keycloakify/login/KcContext";
import type { DeepPartial } from "keycloakify/tools/DeepPartial";
import { kcEnvDefaults, themeNames } from "../kc.gen";
import type {
	KcContext,
	KcContextExtension,
	KcContextExtensionPerPage,
} from "./KcContext";
import KcPage from "./KcPage";
import { accounts } from "./multiAccountFixtures";

const kcContextExtension: KcContextExtension = {
	themeName: themeNames[0],
	properties: {
		...kcEnvDefaults,
	},
};
const kcContextExtensionPerPage: KcContextExtensionPerPage = {
	"login.ftl": {},
	"account-chooser.ftl": {
		serviceName: "Familjeportalen",
		removeMode: false,
		accounts: [accounts.foralderA, accounts.foralderB],
	},
	"signed-out.ftl": {},
	"logout-confirm.ftl": {},
	"login-oauth-grant.ftl": {},
};

export const { getKcContextMock } = createGetKcContextMock({
	kcContextExtension,
	kcContextExtensionPerPage,
	overrides: {
		locale: {
			currentLanguageTag: "sv",
		},
	},
	overridesPerPage: {},
});

export function createKcPageStory<PageId extends KcContext["pageId"]>(params: {
	pageId: PageId;
}) {
	const { pageId } = params;

	function KcPageStory(props: {
		kcContext?: DeepPartial<Extract<KcContext, { pageId: PageId }>>;
	}) {
		const { kcContext: overrides } = props;

		const kcContextMock = getKcContextMock({
			pageId,
			overrides,
		});

		return <KcPage kcContext={kcContextMock} />;
	}

	return { KcPageStory };
}
