"use client"

import Link from "next/link"
import { useState, useTransition } from "react"
import { unstable_rethrow } from "next/navigation"

import {
  ChevronDown,
  Loader2,
  LogOut,
  ShieldCheck,
  UserRound,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { getInitials } from "@/lib/utils"

import type { ActionResult } from "@/types/action-result"

interface StaffUserMenuProps {
  user: {
    name: string
    email: string
    image?: string | null
    role?: string
  }

  accountHref: string
  securityHref?: string

  logoutAction: () => Promise<ActionResult | void>
}

export default function StaffUserMenu({
  user,
  accountHref,
  securityHref,
  logoutAction,
}: StaffUserMenuProps) {
  const [pending, startTransition] = useTransition()

  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")

  function handleLogout() {
    if (pending) return

    setError("")

    startTransition(async () => {
      try {
        const result = await logoutAction()

        if (result && "error" in result) {
          setError(result.error)
          return
        }

        window.location.replace("/login")
      } catch (error) {
        unstable_rethrow(error)
        setError("Unable to sign out. Please try again.")
      }
    })
  }

  return (
    <DropdownMenu
      open={open}
      onOpenChange={(value) => {
        if (!pending) {
          setOpen(value)
          setError("")
        }
      }}
    >
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          className="flex items-center gap-2.5 rounded-lg p-1.5 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Avatar className="size-8 border border-border">
            {user.image && (
              <AvatarImage
                src={user.image}
                alt={user.name}
              />
            )}

            <AvatarFallback className="bg-muted text-xs font-semibold text-foreground">
              {getInitials(user.name || user.email)}
            </AvatarFallback>
          </Avatar>

          <div className="hidden max-w-36 text-left xl:block">
            <p className="truncate text-sm font-medium text-foreground">
              {user.name}
            </p>

            {user.role && (
              <p className="truncate text-xs capitalize text-muted-foreground">
                {user.role}
              </p>
            )}
          </div>

          <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64 rounded-xl border-border bg-card p-1.5"
      >
        <DropdownMenuLabel className="px-3 py-3 font-normal">
          <p className="truncate text-sm font-medium text-foreground">
            {user.name}
          </p>

          <p className="mt-1 truncate text-xs text-muted-foreground">
            {user.email}
          </p>

          {user.role && (
            <span className="mt-3 inline-flex rounded-md bg-muted px-2 py-1 text-xs font-medium capitalize text-foreground">
              {user.role}
            </span>
          )}
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link
            href={accountHref}
            className="cursor-pointer gap-3 px-3 py-2.5 text-sm text-foreground/90"
          >
            <UserRound className="size-4 text-muted-foreground" />
            My account
          </Link>
        </DropdownMenuItem>

        {securityHref && (
          <DropdownMenuItem asChild>
            <Link
              href={securityHref}
              className="cursor-pointer gap-3 px-3 py-2.5 text-sm text-foreground/90"
            >
              <ShieldCheck className="size-4 text-muted-foreground" />
              Security
            </Link>
          </DropdownMenuItem>
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem
          disabled={pending}
          closeOnClick={false}
          onClick={() => {
            handleLogout()
          }}
          className="cursor-pointer gap-3 px-3 py-2.5 text-sm text-red-600 focus:bg-red-50 focus:text-red-700"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <LogOut className="size-4" />
          )}

          {pending ? "Signing out..." : "Sign out"}
        </DropdownMenuItem>

        {error && (
          <p
            role="alert"
            className="px-3 py-2 text-xs leading-5 text-red-600"
          >
            {error}
          </p>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}