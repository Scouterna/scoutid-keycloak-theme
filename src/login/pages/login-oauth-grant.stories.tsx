import type { Meta, StoryObj } from "@storybook/react-vite";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login-oauth-grant.ftl" });

const meta = {
	title: "login/login-oauth-grant.ftl",
	component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

const messageKey = (key: string) => `\${${key}}`;

const scopes = [
	{ consentScreenText: "Ditt namn" },
	{ consentScreenText: "Din e-postadress" },
	{ consentScreenText: "Ditt medlemsnummer och din kår" },
];

/** First time a new service asks for data. */
export const Default: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				client: {
					clientId: "familjeportalen",
					name: "Familjeportalen",
					attributes: {},
				},
				oauth: {
					code: "code",
					client: "familjeportalen",
					clientScopesRequested: scopes,
				},
			}}
		/>
	),
};

/** With several accounts in one browser the page says which one is asked. */
export const WithAccount: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				scoutidAccount: { displayName: "Förälder A", memberNo: "9100001" },
				client: {
					clientId: "familjeportalen",
					name: "Familjeportalen",
					attributes: {},
				},
				oauth: {
					code: "code",
					client: "familjeportalen",
					clientScopesRequested: scopes,
				},
			}}
		/>
	),
};

export const WithTermsAndPolicy: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				client: {
					clientId: "familjeportalen",
					name: "Familjeportalen",
					attributes: {
						tosUri: "https://example.org/villkor",
						policyUri: "https://example.org/integritet",
					},
				},
				oauth: {
					code: "code",
					client: "familjeportalen",
					clientScopesRequested: scopes,
				},
			}}
		/>
	),
};

/** No display name configured: falls back to the client id. */
export const WithoutServiceName: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				client: { clientId: "ledarportalen", attributes: {} },
				oauth: {
					code: "code",
					client: "ledarportalen",
					clientScopesRequested: [
						scopes[0],
						{
							consentScreenText: "Behörighet i",
							dynamicScopeParameter: "Exempelkåren",
						},
					],
				},
			}}
		/>
	),
};

/** Realms store the scope texts as message keys (`${key}`): the user sees the translated text. */
export const ScopeTextsAsMessageKeys: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				client: {
					clientId: "familjeportalen",
					name: "Familjeportalen",
					attributes: {},
				},
				oauth: {
					code: "code",
					client: "familjeportalen",
					clientScopesRequested: [
						{ consentScreenText: messageKey("username") },
						{ consentScreenText: messageKey("email") },
					],
				},
			}}
		/>
	),
};
