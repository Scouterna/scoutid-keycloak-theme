import type { PageProps } from "keycloakify/login/pages/PageProps";
import { AccountAvatar } from "../components/AccountAvatar";
import { ActionButton } from "../components/ActionButton";
import { PageHeading } from "../components/PageHeading";
import type { I18n } from "../i18n";
import type { KcContext } from "../KcContext";

type Props = PageProps<
	Extract<KcContext, { pageId: "login-oauth-grant.ftl" }>,
	I18n
>;

/** Client-supplied links: only plain web links, never `javascript:` and friends. */
const safeUrl = (value?: string) =>
	value && /^https?:\/\//i.test(value) ? value : undefined;

/**
 * Consent ("Keycloak: login-oauth-grant.ftl"): shown the first time a service asks for
 * data. Service name and scope texts are shown as text, never as HTML.
 */
export default function LoginOauthGrant(props: Props) {
	const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
	const { url, oauth, client, scoutidAccount } = kcContext;
	const { msg, msgStr, advancedMsgStr } = i18n;

	const serviceName = client.name
		? advancedMsgStr(client.name)
		: client.clientId;
	const links = [
		{
			href: safeUrl(client.attributes.tosUri),
			label: msg("scoutid.consent.tos"),
		},
		{
			href: safeUrl(client.attributes.policyUri),
			label: msg("scoutid.consent.policy"),
		},
	].filter((link) => link.href);

	return (
		<Template
			kcContext={kcContext}
			i18n={i18n}
			doUseDefaultCss={doUseDefaultCss}
			classes={classes}
			bodyClassName="oauth"
			headerNode={
				<PageHeading title={msgStr("scoutid.consent.title", serviceName)} />
			}
		>
			{scoutidAccount && (
				<section
					aria-label={msgStr("scoutid.consent.accountLabel")}
					className="flex items-center gap-3 rounded-xl border border-[#E7EAF0] bg-[#F7F9FB] px-3 py-2"
				>
					<AccountAvatar name={scoutidAccount.displayName} />
					<span className="flex min-w-0 flex-1 flex-col">
						<span className="truncate text-[15.5px] font-bold leading-tight text-[#28354C]">
							{scoutidAccount.displayName}
						</span>
						{scoutidAccount.memberNo && (
							<span className="truncate text-[13.5px] leading-snug text-[#5C6678]">
								{msgStr("scoutid.consent.memberNo", scoutidAccount.memberNo)}
							</span>
						)}
					</span>
				</section>
			)}
			<ul
				aria-label={msgStr("scoutid.consent.listLabel")}
				className="m-0 flex list-none flex-col gap-1.5 rounded-xl border border-[#E7EAF0] bg-[#F7F9FB] p-3"
			>
				{oauth.clientScopesRequested.map((scope) => (
					<li
						key={`${scope.consentScreenText}:${scope.dynamicScopeParameter ?? ""}`}
						className="flex items-start gap-2 text-[15px] leading-snug text-[#28354C]"
					>
						<svg
							aria-hidden="true"
							viewBox="0 0 16 16"
							className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-blue-700 stroke-2"
						>
							<path d="M3 8.5l3.2 3L13 4.5" />
						</svg>
						<span>
							{advancedMsgStr(scope.consentScreenText)}
							{scope.dynamicScopeParameter &&
								`: ${scope.dynamicScopeParameter}`}
						</span>
					</li>
				))}
			</ul>

			<form
				action={url.oauthAction}
				method="post"
				className="flex flex-col gap-2.5"
			>
				<input type="hidden" name="code" value={oauth.code} />
				<div className="grid grid-cols-2 gap-2.5">
					<ActionButton
						variant="outlined"
						size="large"
						fullWidth
						id="kc-cancel"
						name="cancel"
					>
						{msg("scoutid.consent.decline")}
					</ActionButton>
					<ActionButton
						variant="primary"
						size="large"
						fullWidth
						id="kc-login"
						name="accept"
					>
						{msg("scoutid.consent.accept")}
					</ActionButton>
				</div>
			</form>

			{links.length > 0 && (
				<p className="m-0 flex flex-wrap gap-x-4 text-[13.5px]">
					{links.map((link) => (
						<a
							key={link.href}
							href={link.href}
							target="_blank"
							rel="noreferrer"
							className="text-blue-700 no-underline hover:underline"
						>
							{link.label}
						</a>
					))}
				</p>
			)}
		</Template>
	);
}
