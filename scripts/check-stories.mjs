// Renders every story of a static Storybook build in a browser and checks the multi-account
// contract: stories render, markup the provider relies on is present, and the pages never show
// guardian, child or linked-account wording (phase 1 has none).
//
//   node scripts/check-stories.mjs <storybook-static dir> [screenshot dir] [story id regex]
//
// Needs the `playwright` package (run it in the pinned mcr.microsoft.com/playwright image).
import { createReadStream, existsSync, mkdirSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright";

const [dir, shots, only] = process.argv.slice(2);
if (!dir) {
	console.error("usage: check-stories.mjs <storybook-static> [screenshot dir]");
	process.exit(2);
}
if (shots) mkdirSync(shots, { recursive: true });

const types = {
	".html": "text/html",
	".js": "text/javascript",
	".css": "text/css",
	".json": "application/json",
	".svg": "image/svg+xml",
	".png": "image/png",
	".woff2": "font/woff2",
};
const server = createServer((req, res) => {
	const path = join(dir, normalize(new URL(req.url, "http://x").pathname));
	if (!path.startsWith(dir) || !existsSync(path) || path.endsWith("/")) {
		res.writeHead(404).end();
		return;
	}
	res.writeHead(200, { "content-type": types[extname(path)] ?? "text/plain" });
	createReadStream(path).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}`;

const index = await (await fetch(`${base}/index.json`)).json();
const stories = Object.values(index.entries).filter(
	(e) => e.type === "story" && (!only || new RegExp(only).test(e.id)),
);

const guardianWords =
	/barn|vårdnadshavare|kopplad|koppla|guardian|child|linked/i;
const problems = [];
const check = (id, ok, what) => {
	if (!ok) problems.push(`${id}: ${what}`);
};

const browser = await chromium.launch();
for (const story of stories) {
	const isChooser = story.id.startsWith("login-account-chooser-ftl--");
	const isConsent = story.id.startsWith("login-login-oauth-grant-ftl--");
	for (const [label, width, height] of [
		["mobile", 390, 844],
		["desktop", 1280, 800],
	]) {
		if (!shots && label === "desktop" && !isChooser && !isConsent) continue;
		const page = await browser.newPage({ viewport: { width, height } });
		const errors = [];
		page.on("pageerror", (e) => errors.push(e.message));
		await page.goto(`${base}/iframe.html?id=${story.id}&viewMode=story`);
		await page
			.waitForFunction(
				() => document.querySelector("#storybook-root")?.innerText.length > 20,
				{ timeout: 45000 },
			)
			.catch(() => {});
		await page.waitForLoadState("networkidle").catch(() => {});
		await page.evaluate(() => document.fonts.ready);
		const root = page.locator("#storybook-root");
		const text = await root.innerText({ timeout: 10000 }).catch(() => "");
		check(story.id, errors.length === 0, `page errors: ${errors}`);
		check(story.id, text.length > 20, "story did not render");
		check(
			story.id,
			!(await page.locator(".sb-errordisplay:visible").count()),
			"error display",
		);
		check(
			story.id,
			(await page.evaluate(() => document.documentElement.scrollWidth)) <=
				width,
			`horizontal overflow at ${width}px`,
		);

		if (label === "mobile" && isChooser) {
			const removing = story.id.endsWith("--remove-mode");
			const count = (selector) => page.locator(selector).count();
			const rows = await count("ul[aria-label=Konton] > li");
			check(
				story.id,
				!guardianWords.test(text),
				`page shows guardian wording: ${text.match(guardianWords)}`,
			);
			check(
				story.id,
				(await count(
					"button[value=addChild], button[name=action][value=guardian]",
				)) === 0,
				"page has a guardian control",
			);
			check(
				story.id,
				!/Fortsätt som|Använd alltid/.test(text) &&
					(await count("input[type=checkbox]")) === 0,
				"one chooser only: no 'continue as', no setting",
			);
			check(
				story.id,
				(await count("button[value=logoutAll]")) === 0,
				"logout all is not on the chooser",
			);
			if (removing) {
				// each row is a remove button in its own form, and there is a way back
				const remove = await count(
					"li > form:has(input[type=hidden][name=selectedAccount]) button[name=action][value=remove]",
				);
				check(story.id, remove === rows, `remove buttons: ${remove}/${rows}`);
				check(
					story.id,
					text.includes("Ta bort från den här enheten"),
					"remove label",
				);
				check(
					story.id,
					(await count("button[name=action][value=done]")) === 1,
					"done button",
				);
				check(
					story.id,
					(await count("button[value=add], button[value=manage]")) === 0,
					"no other actions while removing",
				);
			} else {
				const accounts = await count("li button[name=selectedAccount]");
				check(
					story.id,
					accounts === rows - 1,
					`every account row is a selectedAccount button: ${accounts}/${rows}`,
				);
				check(
					story.id,
					(await count("li:last-child button[name=action][value=add]")) === 1 &&
						text.includes("Använd ett annat konto"),
					"the last row is 'another account'",
				);
				check(
					story.id,
					(await count("button[name=action][value=manage]")) === 1,
					"remove mode toggle",
				);
				check(
					story.id,
					(await count("button[value=remove]")) === 0,
					"no remove buttons outside remove mode",
				);
			}
			const suffixed = (text.match(/· …\d{3}(?!\d)/g) ?? []).length;
			check(
				story.id,
				suffixed === (story.id.endsWith("--same-name") ? 2 : 0),
				`member number endings, only on signed out cards sharing a name: ${suffixed}`,
			);
			if (/expired|remove-mode|same-name/.test(story.id)) {
				check(story.id, text.includes("Utloggad"), "signed out hint");
				const signedOutRows = await page
					.locator("ul[aria-label=Konton] > li")
					.filter({ hasText: "Utloggad" })
					.allInnerTexts();
				check(
					story.id,
					signedOutRows.length > 0 &&
						signedOutRows.every((row) => !/\d{7}|kåren/.test(row)),
					`a signed out card shows the name only: ${signedOutRows}`,
				);
				check(
					story.id,
					(await count("button[disabled], button[aria-disabled]")) === 0,
					"a signed out row stays selectable",
				);
			}
		}
		if (label === "mobile" && story.id.startsWith("login-logout-confirm-ftl")) {
			const offered = await page
				.locator("form:has(input[name=token]) button")
				.filter({ hasText: "Logga ut från alla konton" })
				.count();
			check(
				story.id,
				offered === (story.id.endsWith("--with-logout-all") ? 1 : 0),
				`logout all offered: ${offered}`,
			);
		}
		if (label === "mobile" && isConsent) {
			check(
				story.id,
				(await page.locator("form input[name=code]").count()) === 1,
				"consent code",
			);
			check(
				story.id,
				(await page.locator("button[name=accept]").count()) === 1,
				"accept button",
			);
			check(
				story.id,
				(await page.locator("button[name=cancel]").count()) === 1,
				"cancel button",
			);
			check(story.id, /Dela uppgifter med/.test(text), "consent title");
			check(
				story.id,
				!guardianWords.test(text),
				`consent page shows guardian wording: ${text.match(guardianWords)}`,
			);
			const account = await page
				.locator("section[aria-label='Konto som delar uppgifter']")
				.innerText()
				.catch(() => null);
			check(
				story.id,
				story.id.endsWith("--with-account")
					? account?.includes("Förälder A") &&
							account.includes("Medlemsnummer 9100001")
					: account === null,
				`consent account: ${account}`,
			);
			check(story.id, !text.includes("${"), "raw message key shown");
		}
		if (shots) {
			await page.screenshot({
				path: join(shots, `${story.id}.${label}.png`),
				fullPage: true,
			});
		}
		await page.close();
	}
}
await browser.close();
server.close();

console.log(`${stories.length} stories checked`);
if (problems.length) {
	console.error(problems.join("\n"));
	process.exit(1);
}
