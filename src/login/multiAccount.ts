/**
 * Context types and form contracts for the multi-account pages (phase 1:
 * several Scoutnet password accounts in one browser).
 *
 * This file is the single source of truth. It is documented in
 * docs/multi-account-pages.md. The Keycloak provider must supply data with
 * these names and read the form fields listed in the `*Form` constants.
 */

// ---------------------------------------------------------------- S2 chooser

export type ChooserAccount = {
	/** Posted back as `selectedAccount`; only means something against the provider's signed device cookie. */
	key: string;
	displayName: string;
	/** Absent for an expired account: a signed out card shows the name only. */
	memberNo?: string;
	/** Primary group (kår/avdelning) shown under the name. Absent like `memberNo`. */
	primaryGroup?: string;
	/**
	 * Last three digits of the member number. Only for an expired account whose `displayName` another card also has,
	 * to tell the two apart. The page never gets the whole number of a signed out account.
	 */
	memberNoSuffix?: string;
	/**
	 * The login for this account has expired. The card is greyed with a hint but
	 * stays selectable: choosing it posts `selectedAccount` and the provider asks
	 * for the password again.
	 */
	expired?: boolean;
};

export type AccountChooserContext = {
	/** Name of the website that asked for login. */
	serviceName?: string;
	/** "Ta bort ett konto": a remove button per account and "Klar", instead of choosing. */
	removeMode: boolean;
	accounts: ChooserAccount[];
};

/** POST to `url.loginAction`. */
export const accountChooserForm = {
	/** Value: `ChooserAccount.key`. Sent by the account row, and together with `action=remove`. */
	selectedAccount: "selectedAccount",
	/** Value: one of `AccountChooserAction`. */
	action: "action",
} as const;
/** "remove" is always posted together with `selectedAccount`; "manage" enters the remove mode, "done" leaves it. */
export type AccountChooserAction = "add" | "manage" | "done" | "remove";

// ---------------------------------------------------------------- S5 signed out

/** `signed-out.ftl`, after "Logga ut från alla konton". */
export type SignedOutContext = {
	/** The service the logout page was shown for, if it has a base URL. */
	backUrl?: string;
};

// ---------------------------------------------------------------- logout confirmation

/**
 * `logout-confirm.ftl` (Keycloak's page, which logs out one account). The provider adds this when the browser has accounts:
 * a form posting `token` and `client_id` to `action` logs out all of them.
 */
export type LogoutConfirmContext = {
	scoutidLogoutAll?: { action: string; token: string };
};

// ---------------------------------------------------------------- S1 login

export type LoginMultiAccountContext = {
	/** Set when login was opened from the chooser: renders a "← Tillbaka" link. */
	addAccountBackUrl?: string;
};

// ---------------------------------------------------------------- consent

/**
 * `login-oauth-grant.ftl` (Keycloak's consent page): the account that is asked to share. Keycloak does not
 * provide it; the provider adds it (ScoutidLoginFormsProvider). With several accounts in one browser the user
 * must see which one consents. Absent: the page shows nothing about the account.
 */
export type ConsentContext = {
	scoutidAccount?: { displayName: string; memberNo?: string };
};
