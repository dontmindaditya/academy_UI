import type { Metadata } from "next";

import ProfileForm from "@/components/account/profile-form";
import AccountSecurity from "@/components/account/account-security";
import NotificationSettings from "@/components/account/notification-settings";
import DataExport from "@/components/account/data-export";
import PurchaseHistory from "@/components/account/purchase-history";
import DeleteAccountDialog from "@/components/account/delete-account-dialog";

import { requireStudent } from "@/lib/auth";
import { getStudentAccount } from "@/lib/account";
import { saveName, saveNews, deleteAccount } from "./actions";

export const metadata: Metadata = {
  title: "My account",
  description: "Manage your personal information, security and preferences.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const context = await requireStudent();
  const account = await getStudentAccount(context.academy.id, context.user.id);

  const isStudent = context.role === "student";

  const purchases = (account.purchases ?? []).map(
    (purchase: {
      course: string;
      amountCents: number;
      currency: string;
      status: string;
      at: string;
    }) => ({
      course: purchase.course,
      amountCents: purchase.amountCents,
      currency: purchase.currency,
      status: purchase.status,
      at: purchase.at,
    })
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-foreground">
          My account
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Manage your personal information, security and preferences.
        </p>
      </div>

      <div className="@container w-full min-w-0">
        <div className="grid grid-cols-1 gap-6 @min-[900px]:grid-cols-2">
          <ProfileForm
            name={account.name || context.user.name}
            email={account.email || context.user.email}
            emailVerified={Boolean(
              account.emailVerified ?? context.user.emailVerified
            )}
            saveNameAction={saveName}
          />

          <AccountSecurity />

          <NotificationSettings
            newsByEmail={Boolean(account.news)}
            saveNewsAction={saveNews}
          />

          <DataExport />

          <div className="col-span-full min-w-0">
            <PurchaseHistory purchases={purchases} />
          </div>

          <div className="col-span-full min-w-0">
            <DeleteAccountDialog
              isStudent={isStudent}
              deleteAccountAction={deleteAccount}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
