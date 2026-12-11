import type { Metadata } from "next";

import { AccountLayout } from "@/modules/account/ui/account-layout";
import { AccountForm } from "@/modules/account/ui/account-form";

export const metadata: Metadata = {
  title: "ورود به حساب کاربری | حسن صباح",
};

export default function LoginPage() {
  return (
    <AccountLayout>
      <AccountForm mode="login" />
    </AccountLayout>
  );
}
