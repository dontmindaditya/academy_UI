import { Receipt } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface Purchase {
  course: string;
  amountCents: number;
  currency: string;
  status: string;
  at: string;
}

interface PurchaseHistoryProps {
  purchases: Purchase[];
  locale?: string;
}

function formatAmount(amountCents: number, currency: string, locale: string) {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(amountCents / 100);
  } catch {
    return `${currency.toUpperCase()} ${(amountCents / 100).toFixed(2)}`;
  }
}

function formatDate(date: string, locale: string) {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    return "Unavailable";
  }

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

export default function PurchaseHistory({
  purchases,
  locale = "en-US",
}: PurchaseHistoryProps) {
  return (
    <Card className="min-w-0 rounded-xl border border-border bg-card shadow-none">
      <CardHeader className="p-6 pb-4">
        <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
          Purchase history
        </CardTitle>
        <CardDescription className="break-normal text-[13px] text-muted-foreground">
          Review your course transactions and payment status.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pb-6">
        {purchases.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Receipt
              aria-hidden="true"
              className="size-6 text-muted-foreground"
              strokeWidth={1.75}
            />
            <p className="mt-3 text-sm font-medium text-foreground">
              No purchases yet
            </p>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Your purchase history will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="px-4 text-xs font-medium text-muted-foreground">
                      Course
                    </TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground">
                      Date
                    </TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground">
                      Amount
                    </TableHead>
                    <TableHead className="text-xs font-medium text-muted-foreground">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {purchases.map((purchase, index) => (
                    <TableRow
                      key={`${purchase.at}-${purchase.course}-${index}`}
                      className="border-border"
                    >
                      <TableCell className="px-4 py-3.5 text-sm font-medium text-foreground">
                        {purchase.course}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground tabular-nums">
                        <time dateTime={purchase.at}>
                          {formatDate(purchase.at, locale)}
                        </time>
                      </TableCell>
                      <TableCell className="font-mono text-sm font-medium text-foreground tabular-nums">
                        {formatAmount(
                          purchase.amountCents,
                          purchase.currency,
                          locale
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="border border-border bg-muted font-medium capitalize text-foreground"
                        >
                          {purchase.status.replaceAll("_", " ")}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="divide-y divide-border md:hidden">
              {purchases.map((purchase, index) => (
                <div
                  key={`${purchase.at}-${purchase.course}-${index}`}
                  className="space-y-2 py-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="min-w-0 break-normal text-sm font-medium text-foreground">
                      {purchase.course}
                    </p>
                    <Badge
                      variant="secondary"
                      className="shrink-0 border border-border bg-muted font-medium capitalize text-foreground"
                    >
                      {purchase.status.replaceAll("_", " ")}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <time dateTime={purchase.at}>
                      {formatDate(purchase.at, locale)}
                    </time>
                    <span className="font-mono font-medium text-foreground">
                      {formatAmount(
                        purchase.amountCents,
                        purchase.currency,
                        locale
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
