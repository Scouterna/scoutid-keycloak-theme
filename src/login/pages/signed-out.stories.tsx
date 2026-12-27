import type { Meta, StoryObj } from "@storybook/react-vite";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "signed-out.ftl" });

const meta = {
	title: "login/signed-out.ftl",
	component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <KcPageStory />,
};

export const WithBackLink: Story = {
	render: () => (
		<KcPageStory kcContext={{ backUrl: "https://service.example.test/" }} />
	),
};
