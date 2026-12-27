/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

/**
 * IMPORTANT: Translation duplication required for Keycloakify v11
 *
 * This file defines translations for Storybook development environment.
 * The same translations MUST also be maintained in messages_*.properties files
 * for the actual Keycloak deployment.
 *
 * When adding/modifying translations:
 * 1. Update this file for Storybook to work
 * 2. Update messages_en.properties and messages_sv.properties for deployment
 *
 * @see: https://docs.keycloakify.dev/features/i18n
 */
const { useI18n, ofTypeI18n } = i18nBuilder
	.withThemeName<ThemeName>()
	.withCustomTranslations({
		en: {
			// Override default Keycloak field labels
			loginAccountTitle: "Sign in",
			usernameOrEmail: "Username",
			username: "Username",
			// Additional UI texts
			usernameHelpText:
				"Membership number, personal identity number, or primary email address",
			"identity-provider-login-label": "Or sign in with",
			doTryAnotherWay: "Try another way",
			// Login page
			"scoutid.login.subheadline": "Sign in with your ScoutID to continue.",
			"scoutid.login.rememberMeHelp":
				"Stay signed in on this device for up to 30 days. Otherwise you are signed out after 60 minutes or when you close the browser. Do not use on a shared computer.",
			// Help section
			"scoutid.help.title": "Need help signing in?",
			"scoutid.help.email.heading": "Having trouble signing in with email?",
			"scoutid.help.email.body":
				"If multiple members share the same email address in Scoutnet — for example if both a child and their parent are members — signing in with email may fail. Use your membership number or personal identity number (Personnummer) instead.",
			"scoutid.help.scoutid.heading": "Do I have a ScoutID?",
			"scoutid.help.scoutid.body":
				"To sign in you need an account in the member system Scoutnet. Most scouts have one automatically — if you haven't signed in before you can reset your password using the link above. If you are a member through Equmenia contact",
			"scoutid.help.scoutid.after": "to be added manually.",
			// Error page
			"scoutid.error.restart": "Start signing in again",
			"scoutid.error.back": "Back to the service",
			// Login: add account
			"scoutid.login.back": "Back",
			// Account chooser
			"scoutid.chooser.title": "Choose an account",
			"scoutid.chooser.subtitle": "to continue to {0}",
			"scoutid.chooser.listLabel": "Accounts",
			"scoutid.chooser.expired": "Signed out",
			"scoutid.chooser.other": "Use another account",
			"scoutid.chooser.manage": "Remove an account",
			"scoutid.chooser.remove": "Remove from this device",
			"scoutid.chooser.done": "Done",
			"scoutid.logoutAll": "Sign out of all accounts",
			// Signed out
			"scoutid.signedOut.title": "You are signed out",
			"scoutid.signedOut.body":
				"You are signed out of all accounts in this browser.",
			"scoutid.signedOut.back": "Back to the service",
			// Consent
			"scoutid.consent.title": "Share information with {0}?",
			"scoutid.consent.accountLabel": "Account sharing information",
			"scoutid.consent.memberNo": "Member number {0}",
			"scoutid.consent.listLabel": "Information shared",
			"scoutid.consent.accept": "Share",
			"scoutid.consent.decline": "Decline",
			"scoutid.consent.tos": "Terms of service",
			"scoutid.consent.policy": "Privacy policy",
		},
		sv: {
			// Override default Keycloak field labels
			loginAccountTitle: "Logga in",
			usernameOrEmail: "Användarnamn",
			username: "Användarnamn",
			// Additional UI texts
			usernameHelpText: "Medlemsnummer, personnummer eller primär epostadress",
			"identity-provider-login-label": "Eller logga in med",
			doTryAnotherWay: "Prova ett annat sätt",
			// Login page
			"scoutid.login.subheadline":
				"Logga in med ditt ScoutID för att fortsätta.",
			"scoutid.login.rememberMeHelp":
				"Förbli inloggad i upp till 30 dagar på den här enheten. Annars loggas du ut efter 60 minuter eller när webbläsaren stängs. Använd inte på en delad dator.",
			// Help section
			"scoutid.help.title": "Behöver du hjälp att logga in?",
			"scoutid.help.email.heading": "Problem med att logga in med e-post?",
			"scoutid.help.email.body":
				"Om flera medlemmar delar samma e-postadress i Scoutnet, till exempel om både vårdnadshavare och barn är medlemmar, kan inloggning med e-post misslyckas. Använd då istället medlemsnummer eller personnummer.",
			"scoutid.help.scoutid.heading": "Har jag ett ScoutID?",
			"scoutid.help.scoutid.body":
				"För att logga in behöver du en inloggning i medlemssystemet Scoutnet. De flesta scouter har det automatiskt, har du inte loggat in tidigare kan du återställa lösenordet genom länken ovan. Om du är medlem genom Equmenia kontakta",
			"scoutid.help.scoutid.after": "för att läggas till manuellt.",
			// Error page
			"scoutid.error.restart": "Börja om inloggningen",
			"scoutid.error.back": "Tillbaka till tjänsten",
			// Login: add account
			"scoutid.login.back": "Tillbaka",
			// Account chooser
			"scoutid.chooser.title": "Välj ett konto",
			"scoutid.chooser.subtitle": "för att fortsätta till {0}",
			"scoutid.chooser.listLabel": "Konton",
			"scoutid.chooser.expired": "Utloggad",
			"scoutid.chooser.other": "Använd ett annat konto",
			"scoutid.chooser.manage": "Ta bort ett konto",
			"scoutid.chooser.remove": "Ta bort från den här enheten",
			"scoutid.chooser.done": "Klar",
			"scoutid.logoutAll": "Logga ut från alla konton",
			// Signed out
			"scoutid.signedOut.title": "Du är utloggad",
			"scoutid.signedOut.body":
				"Du är utloggad från alla konton i den här webbläsaren.",
			"scoutid.signedOut.back": "Tillbaka till tjänsten",
			// Consent
			"scoutid.consent.title": "Dela uppgifter med {0}?",
			"scoutid.consent.accountLabel": "Konto som delar uppgifter",
			"scoutid.consent.memberNo": "Medlemsnummer {0}",
			"scoutid.consent.listLabel": "Uppgifter som delas",
			"scoutid.consent.accept": "Dela",
			"scoutid.consent.decline": "Neka",
			"scoutid.consent.tos": "Användarvillkor",
			"scoutid.consent.policy": "Integritetspolicy",
		},
	})
	.build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
