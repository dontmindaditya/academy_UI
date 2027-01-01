import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DataExport() {
  return (
    <Card className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card shadow-none">
      <CardHeader className="p-6 pb-4">
        <CardTitle className="text-[17px] font-semibold tracking-tight text-foreground">
          Export your data
        </CardTitle>
        <CardDescription className="break-normal text-[13px] text-muted-foreground">
          Download a copy of your personal information and learning activity.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 px-6 pb-6">
        <p className="break-normal text-sm leading-6 text-muted-foreground">
          Your export includes your account details, enrolled courses, learning
          progress, and purchase history.
        </p>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          File format: JSON
        </p>
      </CardContent>

      <CardFooter className="mt-auto flex justify-end border-t border-border px-6 py-4">
        <Button asChild variant="outline" className="h-9 shrink-0 px-4">
          <a href="/account/export">
            <Download className="size-4 shrink-0" aria-hidden="true" />
            <span>Export data</span>
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
