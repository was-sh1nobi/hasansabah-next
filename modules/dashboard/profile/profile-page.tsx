"use client";

import { useState, type FormEvent } from "react";

import { DashboardContent } from "@/modules/dashboard/ui/dashboard-data";
import { useSaveName } from "@/modules/dashboard/api/use-dashboard-mutations";

import type { Profile } from "@/modules/dashboard/model";

export default function ProfilePage() {
  return <DashboardContent>{({ profile }) => <ProfileForm profile={profile} />}</DashboardContent>;
}

function ProfileForm({ profile }: { profile: Profile }) {
  const { mutateAsync: saveName, isPending: pending } = useSaveName();
  const [name, setName] = useState(profile.name);
  const [message, setMessage] = useState<"saved" | "error" | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    try {
      await saveName(name.trim());
      setName(name.trim());
      setMessage("saved");
    } catch {
      setMessage("error");
    }
  }

  return (
    <>
      <h1 className="font-display mb-4 text-3xl sm:text-5xl">اطلاعات حساب</h1>
      <form onSubmit={submit} className="max-w-xl space-y-4 rounded-2xl border border-olive-dark/25 bg-cream/65 p-4 sm:p-7">
        <div>
          <p className="text-sm text-ink-muted">شماره موبایل یا ایمیل ورود</p>
          <p dir="auto" className="mt-1 w-fit max-w-full wrap-anywhere font-semibold">{profile.identifier}</p>
        </div>

        <label className="block text-sm" htmlFor="profile-name">نام و نام خانوادگی</label>
        <input
          id="profile-name"
          name="name"
          autoComplete="name"
          value={name}
          required
          disabled={pending}
          minLength={2}
          maxLength={80}
          onChange={(event) => {
            setName(event.target.value);
            setMessage(null);
          }}
          className="w-full rounded-xl border border-olive-dark/45 bg-transparent px-3 py-2"
        />

        <button type="submit" disabled={pending || name.trim().length < 2 || name.trim() === profile.name} className="cursor-pointer rounded-full bg-olive-dark px-4 py-2.5 text-sm text-cream hover:bg-olive disabled:cursor-default disabled:opacity-55">
          {pending ? "در حال ذخیره…" : "ذخیرهٔ تغییرات"}
        </button>
        {message === "saved" && <p role="status" className="text-sm text-olive-dark">تغییرات ذخیره شد.</p>}
        {message === "error" && <p role="alert" className="text-sm text-red-800">ذخیره ممکن نشد. دوباره امتحان کنید.</p>}
      </form>
    </>
  );
}
