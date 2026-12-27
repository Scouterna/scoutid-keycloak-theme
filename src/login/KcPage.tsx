import type { ClassKey } from "keycloakify/login";
import DefaultPage from "keycloakify/login/DefaultPage";
import { lazy, Suspense } from "react";
import { useI18n } from "./i18n";
import type { KcContext } from "./KcContext";
import Template from "./Template";

import "./style.css";

import "@scouterna/ui-webc/style.css";
import "@fontsource-variable/source-sans-3/index.css";

const doMakeUserConfirmPassword = true;

const UserProfileFormFields = lazy(
	() => import("keycloakify/login/UserProfileFormFields"),
);
const Login = lazy(() => import("./pages/Login"));
const ErrorPage = lazy(() => import("./pages/Error"));
const LogoutConfirm = lazy(() => import("./pages/LogoutConfirm"));
const AccountChooser = lazy(() => import("./pages/AccountChooser"));
const SignedOut = lazy(() => import("./pages/SignedOut"));
const LoginOauthGrant = lazy(() => import("./pages/LoginOauthGrant"));

export default function KcPage(props: { kcContext: KcContext }) {
	const { kcContext } = props;

	const { i18n } = useI18n({ kcContext });

	return (
		<Suspense>
			{(() => {
				switch (kcContext.pageId) {
					case "login.ftl":
						return (
							<Login
								{...{ kcContext, i18n, classes }}
								Template={Template}
								doUseDefaultCss={false}
							/>
						);
					case "error.ftl":
						return (
							<ErrorPage
								{...{ kcContext, i18n, classes }}
								Template={Template}
								doUseDefaultCss={false}
							/>
						);
					case "logout-confirm.ftl":
						return (
							<LogoutConfirm
								{...{ kcContext, i18n, classes }}
								Template={Template}
								doUseDefaultCss={false}
							/>
						);
					case "account-chooser.ftl":
						return (
							<AccountChooser
								{...{ kcContext, i18n, classes }}
								Template={Template}
								doUseDefaultCss={false}
							/>
						);
					case "signed-out.ftl":
						return (
							<SignedOut
								{...{ kcContext, i18n, classes }}
								Template={Template}
								doUseDefaultCss={false}
							/>
						);
					case "login-oauth-grant.ftl":
						return (
							<LoginOauthGrant
								{...{ kcContext, i18n, classes }}
								Template={Template}
								doUseDefaultCss={false}
							/>
						);
					default:
						return (
							<DefaultPage
								kcContext={kcContext}
								i18n={i18n}
								classes={classes}
								Template={Template}
								doUseDefaultCss={false}
								UserProfileFormFields={UserProfileFormFields}
								doMakeUserConfirmPassword={doMakeUserConfirmPassword}
							/>
						);
				}
			})()}
		</Suspense>
	);
}

const classes = {} satisfies { [key in ClassKey]?: string };
