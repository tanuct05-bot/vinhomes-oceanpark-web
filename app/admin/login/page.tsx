"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import { login } from "@/lib/actions/auth";
import { SITE_NAME } from "@/lib/seo";

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(login, undefined);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <form action={formAction} className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-md">
        <div className="mb-4 flex flex-col items-center text-center">
          <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-brand/15 text-brand-dark">
            <Lock size={22} />
          </span>
          <h1 className="text-lg font-bold">Đăng nhập quản trị</h1>
          <p className="text-sm text-muted">{SITE_NAME}</p>
        </div>

        <label className="mb-1 block text-sm font-medium">Mật khẩu</label>
        <input
          type="password"
          name="password"
          required
          autoFocus
          className="w-full rounded-lg border border-border px-3 py-2 text-sm outline-none focus:border-brand"
        />

        {state?.error && <p className="mt-2 text-sm text-red-600">{state.error}</p>}

        <button
          type="submit"
          disabled={isPending}
          className="mt-4 w-full rounded-lg bg-brand py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {isPending ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </div>
  );
}
