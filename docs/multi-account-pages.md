# Multi-account pages (phase 1)

Contract between the theme and the Keycloak provider. Phase 1: several Scoutnet password
accounts in one browser, an account chooser, and a consent page. There is no BankID, no
person user, no linked account and no guardian/child UI in this phase.

Types live in one place: `src/login/multiAccount.ts` (field-name constants are exported next
to them). Context extension: `src/login/KcContext.ts` (`KcContextExtensionPerPage`).

Keycloakify generates one `.ftl` per extra page id (found by scanning `KcContext.ts`
for `"<name>.ftl":`), so the provider renders them with
`LoginFormsProvider.createForm("<name>.ftl")` after `setAttribute(name, value)` for each
field below. All forms POST to `url.loginAction` (consent: `url.oauthAction`). The standard
Keycloak `message` object is still shown at the top of every page.

| Page id | Screen | Stories (`login/<id>`) |
|---|---|---|
| `login.ftl` (extended) | S1 | `AddAccountWithBackLink` |
| `account-chooser.ftl` | S2 | `TwoAccounts`, `ManyAccounts`, `ExpiredAccount`, `OnlyAccountExpired`, `SameName`, `RemoveMode`, ... |
| `logout-confirm.ftl` (Keycloak standard) | Logout | `Default`, `WithLogoutAll` |
| `signed-out.ftl` | S5 | `Default`, `WithBackLink` |
| `login-oauth-grant.ftl` (Keycloak standard) | Consent | `Default`, `WithTermsAndPolicy`, `WithoutServiceName` |

## `login.ftl` (S1)

Extra field: `addAccountBackUrl?: string`. When set, a "← Tillbaka" link is shown (login opened
from the chooser).

## `account-chooser.ftl` (S2)

One page, laid out like Google's "Choose an account": "Välj ett konto", "för att fortsätta till {serviceName}".

Fields:

- `serviceName?: string`
- `removeMode: boolean`: show the accounts with a remove button each, and "Klar".
- `accounts: ChooserAccount[]`: `key` (posted back as `selectedAccount`), `displayName`, `memberNo?`,
  `primaryGroup?`, `expired?: boolean`, `memberNoSuffix?`. A signed out account (D35) is greyed with "Utloggad" but stays
  selectable: choosing it posts `selectedAccount` and the provider asks for the password again. The browser's only
  account can be shown this way. A signed out card shows the name only, no member number or group (the provider does
  not send them, and the page would not show them). The exception: when two cards have the same name, the signed out
  ones get `memberNoSuffix` (the last three digits of the member number), shown as "Förälder A · …001". Order is kept as given.

There are no guardian, child or linked-account options in phase 1: no badge, no eligibility, no
"Lägg till barn". The pages never contain such wording (`scripts/check-stories.mjs` fails on it).

Markup and form fields (all POST to `url.loginAction`, one form per button or row, no script):

- Account row: `<button name="selectedAccount" value="{key}">` with avatar, name, and member number and group unless
  signed out.
- Last row "Använd ett annat konto": `<button name="action" value="add">`.
- Below the list "Ta bort ett konto": `<button name="action" value="manage">`. The provider renders the page again with
  `removeMode`: each row is then `<button name="action" value="remove">` ("Ta bort från den här enheten") with
  `<input type="hidden" name="selectedAccount" value="{key}">`, and "Klar" is `<button name="action" value="done">`.

## `logout-confirm.ftl`

Keycloak's page, which logs out one account. When the browser has accounts the provider adds
`scoutidLogoutAll: { action, token }`, and the page shows "Logga ut från alla konton": a form posting `token` and
`client_id` to `action`.

## `signed-out.ftl` (S5)

The answer to "Logga ut från alla konton". `backUrl?: string`: the service's base URL, shown as "Tillbaka till
tjänsten".

## `login-oauth-grant.ftl` (consent)

Keycloak's standard consent page, rendered in the ScoutID style. It shows "Dela uppgifter med
{service}?", the requested scopes and two buttons. It uses the standard context: `client.name`
(falls back to `client.clientId`), `client.attributes.tosUri` / `policyUri` (only `http(s)` links),
`oauth.clientScopesRequested[].consentScreenText` (+ `dynamicScopeParameter`) and `oauth.code`.
Scope texts and the service name are rendered as text, never HTML. The form posts to
`url.oauthAction` with `code` and `accept` (`#kc-login`) or `cancel` (`#kc-cancel`).
Consent texts come from the realm's client scope "consent screen text" (message keys allowed).

## Texts

All custom texts are keys `scoutid.*` in `src/login/i18n.ts` (Storybook) and
`messages_sv.properties` / `messages_en.properties` (Keycloak). `npm run lint` fails if they
differ (`scripts/check-messages.mjs`). `vite.config.ts` exposes every `scoutid.*` key of
`messages_sv.properties` to realm overrides through one flat FreeMarker hash literal (the
per-key Keycloakify macro nests one hash concatenation per key and overflowed the stack with
~80 keys). Avoid apostrophes in properties values (MessageFormat). Names that come from
Scoutnet or the client are put into messages with `msgStr`, never `msg` (`msg` interprets HTML).
Fixture data for stories: `src/login/multiAccountFixtures.ts`.

## Notes

- Buttons that carry `name`/`value` are native `<button>`s (`components/ActionButton.tsx`)
  because `<ScoutButton>` cannot submit a name/value pair.
- `scripts/check-stories.mjs` renders every story of a static Storybook build in Playwright
  (mobile and desktop), checks the markup above and that no chooser page has guardian wording or controls.
