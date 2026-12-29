import { ScoutButton } from "@scouterna/ui-react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { I18n } from "../i18n";
import type { KcContext } from "../KcContext";

export default function ErrorPage(
	props: PageProps<Extract<KcContext, { pageId: "error.ftl" }>, I18n>,
) {
	const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

	const { message, client, skipLink, url } = kcContext;

	const { msg } = i18n;

	// Back to the service when Keycloak knows its address: it always works, unlike restarting the
	// login, which needs a restart cookie that may have expired or been removed.
	const back = !skipLink && client?.baseUrl ? client : undefined;

	return (
		<Template
			kcContext={kcContext}
			i18n={i18n}
			doUseDefaultCss={doUseDefaultCss}
			classes={classes}
			displayMessage={false}
			headerNode={msg("errorTitle")}
		>
			<p className="text-[14.5px] text-[#5C6678]">
				<span
					dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }}
				/>
			</p>

			{back ? (
				<>
					<ScoutButton
						type="link"
						href={client.baseUrl}
						variant="primary"
						size="large"
						style={{ display: "block", width: "100%" }}
					>
						{msg("scoutid.error.back")}
					</ScoutButton>
					<a
						href={url.loginRestartFlowUrl}
						className="text-blue-700 text-[13.5px] no-underline hover:underline text-center block"
					>
						{msg("scoutid.error.restart")}
					</a>
				</>
			) : (
				// Without the service's address the only way on is a fresh start of the login. It
				// needs the login's restart cookie, so it fails again once that cookie is gone.
				<ScoutButton
					type="link"
					href={url.loginRestartFlowUrl}
					variant="primary"
					size="large"
					style={{ display: "block", width: "100%" }}
				>
					{msg("scoutid.error.restart")}
				</ScoutButton>
			)}
		</Template>
	);
}
