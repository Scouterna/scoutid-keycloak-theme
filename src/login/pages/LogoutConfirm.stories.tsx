import type { Meta, StoryObj } from "@storybook/react-vite";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "logout-confirm.ftl" });

const meta = {
	title: "login/logout-confirm.ftl",
	component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <KcPageStory />,
};

/** The browser has accounts: all of them can be signed out from here. */
export const WithLogoutAll: Story = {
	render: () => (
		<KcPageStory
			kcContext={{
				scoutidLogoutAll: { action: "#logout-all", token: "story-token" },
			}}
		/>
	),
};
