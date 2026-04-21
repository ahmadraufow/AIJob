import { getTranslations } from "next-intl/server";
import LoginForm from "../../../components/LoginForm";

export async function generateMetadata() {
  const t = await getTranslations("Auth");
  return { title: t("login") };
}

export default async function LoginPage() {
  const t = await getTranslations("Auth");

  const loginStrs = {
    login: t("login"),
    email: t("email"),
    password: t("password"),
    signIn: t("signIn"),
    noAccount: t("noAccount"),
    signUp: t("signUp"),
    loading: t("loading"),
    error: t("error"),
    success: t("success"),
  };

  return <LoginForm t={loginStrs} />;
}
