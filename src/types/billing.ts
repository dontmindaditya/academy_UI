export interface Purchase {
    course: string;
    amountCents: number;
    currency: string;
    status: string;
    at: string;
}

export interface SalesOrder {
    id: string;

    courseTitle: string;

    studentName?: string;
    studentEmail?: string;

    amountCents: number;
    currency: string;

    status: string;
    createdAt: string;
}

export interface PlatformPlan {
    id: string;
    name: string;

    price: string;
    currency: string;

    fee: number;

    maxStudents: number;
    maxStaff: number;
    maxVideos: number;
    maxVideoGb: number;
    maxStorageMb: number;

    sort: number;

    customDomain: boolean;
    active: boolean;
}

export interface PlanOption {
    id: string;
    name: string;
}

export interface PlanUsage {
    students: number;
    staff: number;
    videos: number;
    videoGb: number;
    storageMb: number;
}

export interface AcademyBilling {
    plan: PlatformPlan | null;
    paymentsEnabled: boolean;

    subscriptionStatus?: string | null;
    cancelAtPeriodEnd?: boolean;

    currentPeriodEnd?: string | null;
}

export interface StripeConnection {
    connected: boolean;
    paymentsEnabled: boolean;

    country?: string | null;
    currency?: string | null;
}

export interface SalesSummary {
    totalRevenueCents: number;
    totalOrders: number;
    totalRefundsCents: number;
    currency: string;
}

export interface SaveCurrencyInput {
    currency: string;
}

export interface ConnectStripeInput {
    country: string;
}

export interface BillingSearchParams {
    payment?: string;
}