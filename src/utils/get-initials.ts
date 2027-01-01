import { getInitials } from "@/lib/utils";

export { getInitials };

export default getInitials;

export function getFirstName(
    fullName: string
): string {
    return fullName.trim().split(/\s+/)[0] || "";
}

export function getLastName(
    fullName: string
): string {
    const parts = fullName
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    return parts.length > 1
        ? parts[parts.length - 1]
        : "";
}

export function getDisplayName(
    name?: string | null,
    email?: string | null
): string {
    if (name?.trim()) {
        return name.trim();
    }

    if (email?.trim()) {
        return email.split("@")[0];
    }

    return "User";
}

export function getAvatarInitials(
    name?: string | null,
    email?: string | null
): string {
    const displayName = getDisplayName(
        name,
        email
    );

    return getInitials(displayName);
}

const avatarColors = [
    "bg-muted text-foreground",
    "bg-muted text-foreground",
    "bg-muted text-foreground",
    "bg-muted text-foreground/90",
    "bg-muted text-foreground",
] as const;

export function getAvatarColor(
    value: string
): string {
    const index = Array.from(value).reduce(
        (total, character) =>
            total + (character.codePointAt(0) ?? 0),
        0
    );

    return avatarColors[
        index % avatarColors.length
    ];
}