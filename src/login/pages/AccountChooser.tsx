import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { ReactNode } from "react";
import { AccountAvatar } from "../components/AccountAvatar";
import { ActionButton } from "../components/ActionButton";
import { PageHeading } from "../components/PageHeading";
import type { I18n } from "../i18n";
import type { KcContext } from "../KcContext";
import { accountChooserForm, type ChooserAccount } from "../multiAccount";

/** A whole row is one button. The list has rounded corners, so the focus outline goes inside. */
const ROW =
	"flex w-full min-h-15 items-center gap-3 border-0 bg-transparent px-3 py-2 text-left font-[inherit] cursor-pointer hover:bg-blue-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700";

/** "Choose an account", and with `removeMode` the same list for removing accounts. Plain forms: no client state. */
export default function AccountChooser(
	props: PageProps<Extract<KcContext, { pageId: "account-chooser.ftl" }>, I18n>,
) {
	const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;
	const { url, serviceName, removeMode, accounts } = kcContext;
	const { msg, msgStr } = i18n;

	return (
		<Template
			kcContext={kcContext}
			i18n={i18n}
			doUseDefaultCss={doUseDefaultCss}
			classes={classes}
			headerNode={
				<PageHeading
					title={msg(
						removeMode ? "scoutid.chooser.manage" : "scoutid.chooser.title",
					)}
					subtitle={
						!removeMode && serviceName
							? msgStr("scoutid.chooser.subtitle", serviceName)
							: undefined
					}
				/>
			}
		>
			<ul
				aria-label={msgStr("scoutid.chooser.listLabel")}
				className="m-0 list-none divide-y divide-[#E7EAF0] overflow-hidden rounded-xl border border-[#D3D9E3] p-0"
			>
				{accounts.map((account) => (
					<li key={account.key}>
						<form action={url.loginAction} method="post">
							{removeMode ? (
								<>
									<input
										type="hidden"
										name={accountChooserForm.selectedAccount}
										value={account.key}
									/>
									<button
										type="submit"
										name={accountChooserForm.action}
										value="remove"
										className={ROW}
									>
										<AccountRow account={account} i18n={i18n}>
											<span className="text-[13.5px] font-semibold leading-snug text-(--color-text-danger-base)">
												{msg("scoutid.chooser.remove")}
											</span>
										</AccountRow>
									</button>
								</>
							) : (
								<button
									type="submit"
									name={accountChooserForm.selectedAccount}
									value={account.key}
									className={ROW}
								>
									<AccountRow account={account} i18n={i18n} />
								</button>
							)}
						</form>
					</li>
				))}
				{!removeMode && (
					<li>
						<form action={url.loginAction} method="post">
							<button
								type="submit"
								name={accountChooserForm.action}
								value="add"
								className={ROW}
							>
								<OtherAccountIcon />
								<span className="text-[15px] font-semibold text-[#28354C]">
									{msg("scoutid.chooser.other")}
								</span>
							</button>
						</form>
					</li>
				)}
			</ul>
			<form
				action={url.loginAction}
				method="post"
				className="flex justify-center"
			>
				{removeMode ? (
					<ActionButton
						variant="primary"
						fullWidth
						name={accountChooserForm.action}
						value="done"
					>
						{msg("scoutid.chooser.done")}
					</ActionButton>
				) : (
					<button
						type="submit"
						name={accountChooserForm.action}
						value="manage"
						className="cursor-pointer rounded border-0 bg-transparent p-1 font-[inherit] text-[14px] text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-blue-700"
					>
						{msg("scoutid.chooser.manage")}
					</button>
				)}
			</form>
		</Template>
	);
}

/**
 * Avatar, name, member number and group. A signed out account is greyed, says so, and shows the name only: the card
 * stays for months, and whoever uses the computer next sees it. If another card has the same name, the end of the
 * member number follows it.
 */
function AccountRow(props: {
	account: ChooserAccount;
	i18n: I18n;
	children?: ReactNode;
}) {
	const { account, i18n, children } = props;
	const { msg } = i18n;
	const details = account.expired
		? ""
		: [account.memberNo, account.primaryGroup].filter(Boolean).join(" · ");

	return (
		<>
			<AccountAvatar name={account.displayName} muted={account.expired} />
			<span className="flex min-w-0 flex-1 flex-col">
				<span
					className={`flex text-[15.5px] font-bold leading-tight ${account.expired ? "text-[#5C6678]" : "text-[#28354C]"}`}
				>
					<span className="truncate">{account.displayName}</span>
					{account.memberNoSuffix && (
						// outside the truncated name: a long name must not hide what tells two cards apart
						<span className="shrink-0 whitespace-pre font-normal">
							{` · …${account.memberNoSuffix}`}
						</span>
					)}
				</span>
				{details && (
					<span className="truncate text-[13.5px] leading-snug text-[#5C6678]">
						{details}
					</span>
				)}
				{children}
			</span>
			{account.expired && (
				<span className="shrink-0 rounded-full bg-[#E7EAF0] px-2 py-0.5 text-[12.5px] font-semibold text-[#4A5568]">
					{msg("scoutid.chooser.expired")}
				</span>
			)}
		</>
	);
}

/** A person with a plus, where the other rows have their avatar. */
function OtherAccountIcon() {
	return (
		<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D3D9E3] text-[#4A5568]">
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className="h-5 w-5 fill-none stroke-current stroke-2"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<circle cx="10" cy="8" r="4" />
				<path d="M3 20c0-3.5 3-6 7-6 1.5 0 2.8.3 3.9 1M18 13v6M15 16h6" />
			</svg>
		</span>
	);
}
