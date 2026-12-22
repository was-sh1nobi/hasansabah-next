"use client";

import { useState } from "react";
import { useUser } from "@/modules/account/ui/user-provider";
import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import { dashboardPreview } from "@/modules/dashboard/dashboard-preview";
import type { DashboardData } from "@/modules/dashboard/model";
import { ProfileForm } from "./profile-form";
import { ProfileSummary } from "./profile-summary";
import { styles } from "./profile.styles";

export default function ProfilePage() {
  const { status } = useUser();
  const preview = dashboardPreview && status !== "authenticated";

  return (
    <DashboardContent>
      {(data) => <ProfileView key={`${preview}:${data.profile.identifier}`} data={data} preview={preview} />}
    </DashboardContent>
  );
}

function ProfileView({ data, preview }: { data: DashboardData; preview: boolean }) {
  const [savedName, setSavedName] = useState(data.profile.name);

  return (
    <div className={styles.grid}>
      <ProfileForm profile={data.profile} preview={preview} savedName={savedName} onSaved={setSavedName} />
      <ProfileSummary name={savedName} preview={preview} walletCredit={data.walletCredit} loyaltyPoints={data.loyaltyPoints} />
    </div>
  );
}
