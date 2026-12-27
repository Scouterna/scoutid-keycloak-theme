import type { ChooserAccount } from "./multiAccount";

/** Neutral fixture labels from the design plan. Used by stories and mock defaults. */
export const accounts = {
	foralderA: {
		key: "foralder-a",
		displayName: "Förälder A",
		memberNo: "9100001",
		primaryGroup: "Exempelkåren, Spårare",
	},
	foralderB: {
		key: "foralder-b",
		displayName: "Förälder B",
		memberNo: "9100002",
		primaryGroup: "Exempelkåren, Rovare",
	},
	ledareD: {
		key: "ledare-d",
		displayName: "Ledare D",
		memberNo: "9100004",
		primaryGroup: "Exempelkåren, Upptäckare",
	},
} satisfies Record<string, ChooserAccount>;

/** As the provider sends a signed out account: the name only (plus `memberNoSuffix` when the name is not unique). */
export const signedOut = (account: ChooserAccount): ChooserAccount => ({
	key: account.key,
	displayName: account.displayName,
	expired: true,
});
