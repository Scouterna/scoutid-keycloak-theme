import { ScoutButton } from "@scouterna/ui-react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { PageHeading } from "../components/PageHeading";
import type { I18n } from "../i18n";
import type { KcContext } from "../KcContext";

export default function SignedOut(
	props: PageProps<Extract<KcContext, { pageId: "signed-out.ftl" }>, I18n>,
) {
	const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
	const { backUrl } = kcContext;
	const { msg } = i18n;

	return (
		<Template
			kcContext={kcContext}
			i18n={i18n}
			doUseDefaultCss={doUseDefaultCss}
			classes={classes}
			displayMessage={false}
			headerNode={<PageHeading title={msg("scoutid.signedOut.title")} />}
		>
			<p className="m-0 text-[14.5px] text-[#5C6678]" aria-live="polite">
				{msg("scoutid.signedOut.body")}
			</p>
			{backUrl && (
				<ScoutButton
					type="link"
					href={backUrl}
					variant="outlined"
					size="large"
					style={{ display: "block", width: "100%" }}
				>
					{msg("scoutid.signedOut.back")}
				</ScoutButton>
			)}
		</Template>
	);
}
