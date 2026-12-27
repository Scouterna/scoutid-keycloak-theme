import type { Meta, StoryObj } from "@storybook/react-vite";
import { createKcPageStory } from "../KcPageStory";
import { accounts, signedOut } from "../multiAccountFixtures";

const { KcPageStory } = createKcPageStory({ pageId: "account-chooser.ftl" });

const meta = {
	title: "login/account-chooser.ftl",
	component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Phase 1: several Scoutnet accounts in one browser. Every story is also checked for guardian or child wording (check-stories). */
export const TwoAccounts: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				serviceName: "Familjeportalen",
				accounts: [accounts.foralderA, accounts.foralderB],
			}}
		/>
	),
};

export const ManyAccounts: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				serviceName: "Ledarportalen",
				accounts: [
					accounts.foralderA,
					accounts.foralderB,
					accounts.ledareD,
					{
						...accounts.foralderA,
						key: "ledare-e",
						displayName:
							"Ledare E med ett riktigt långt namn som inte får bryta layouten",
					},
				],
			}}
		/>
	),
};

/** D35: the account has signed out. The row is greyed but still selectable. */
export const ExpiredAccount: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				serviceName: "Familjeportalen",
				accounts: [accounts.foralderA, signedOut(accounts.foralderB)],
			}}
		/>
	),
};

/** The browser's only account has signed out: shown so the member number need not be typed again (the card itself does not show it). */
export const OnlyAccountExpired: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				serviceName: "Ledarportalen",
				accounts: [signedOut(accounts.ledareD)],
			}}
		/>
	),
};

/** One name, three accounts: the signed out ones end in the last three digits of their member numbers. */
export const SameName: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				serviceName: "Familjeportalen",
				accounts: [
					accounts.foralderA,
					{
						...signedOut(accounts.foralderA),
						key: "foralder-a-2",
						memberNoSuffix: "003",
					},
					{
						...signedOut(accounts.foralderA),
						key: "foralder-a-3",
						memberNoSuffix: "005",
					},
				],
			}}
		/>
	),
};

/** "Ta bort ett konto". */
export const RemoveMode: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				serviceName: "Familjeportalen",
				removeMode: true,
				accounts: [accounts.foralderA, signedOut(accounts.foralderB)],
			}}
		/>
	),
};

export const WithoutServiceName: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				serviceName: undefined,
				accounts: [accounts.foralderA, accounts.foralderB],
			}}
		/>
	),
};
