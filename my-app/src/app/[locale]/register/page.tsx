import { getTranslations } from "next-intl/server";
import RegisterForm from "../../../components/RegisterForm";

export async function generateMetadata() {
  const t = await getTranslations("Auth");
  return { title: t("register") };
}

export default async function RegisterPage() {
  const t = await getTranslations("Auth");

  const registerStrs = {
    register: t("register"),
    fullName: t("fullName"),
    email: t("email"),
    password: t("password"),
    phoneNumber: t("phoneNumber"),
    role: t("role"),
    signUp: t("signUp"),
    haveAccount: t("haveAccount"),
    signIn: t("signIn"),
    loading: t("loading"),
    error: t("error"),
    success: t("success"),
  };

  return <RegisterForm t={registerStrs} />;
}
