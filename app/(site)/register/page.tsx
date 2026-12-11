import type { Metadata } from "next";

import { AccountLayout } from "@/modules/account/ui/account-layout";
import { AccountForm } from "@/modules/account/ui/account-form";

export const metadata: Metadata = {
  title: "ساخت حساب کاربری | حسن صباح",
};

export default function RegisterPage() {
  return (
    <AccountLayout>
      <AccountForm mode="register" />
    </AccountLayout>
  );
}
