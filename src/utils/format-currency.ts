import { formatCurrency } from "@/lib/utils";

export { formatCurrency };

export default formatCurrency;

export interface CurrencyFormatOptions {
    currency?: string;
    locale?: string;
    showDecimals?: boolean;
}

export function formatPrice(
    amount: number,
    options: CurrencyFormatOptions = {}
): string {
    const {
        currency = "USD",
        locale = "en-US",
        showDecimals = true,
    } = options;

    if (!Number.isFinite(amount)) {
        return "—";
    }

    try {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency.toUpperCase(),

            minimumFractionDigits: showDecimals
                ? undefined
                : 0,

            maximumFractionDigits: showDecimals
                ? undefined
                : 0,
        }).format(amount);
    } catch {
        return `${currency.toUpperCase()} ${amount.toFixed(2)}`;
    }
}

export function formatAmountCents(
    amountCents: number,
    currency: string,
    locale = "en-US"
): string {
    if (!Number.isFinite(amountCents)) {
        return "—";
    }

    return formatCurrency(
        amountCents,
        currency,
        locale
    );
}

export function formatCompactCurrency(
    amountCents: number,
    currency: string,
    locale = "en-US"
): string {
    if (!Number.isFinite(amountCents)) {
        return "—";
    }

    const amount = amountCents / 100;

    try {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency.toUpperCase(),
            notation: "compact",
            maximumFractionDigits: 1,
        }).format(amount);
    } catch {
        return formatCurrency(
            amountCents,
            currency,
            locale
        );
    }
}

export function getCurrencySymbol(
    currency: string,
    locale = "en-US"
): string {
    try {
        const formatted = new Intl.NumberFormat(
            locale,
            {
                style: "currency",
                currency: currency.toUpperCase(),
            }
        ).formatToParts(0);

        return (
            formatted.find(
                (part) => part.type === "currency"
            )?.value ?? currency
        );
    } catch {
        return currency;
    }
}

export function formatPercentage(
    value: number,
    decimals = 0
): string {
    if (!Number.isFinite(value)) {
        return "—";
    }

    const precision = Math.min(
        20,
        Math.max(0, Math.trunc(decimals))
    );

    return `${value.toFixed(precision)}%`;
}