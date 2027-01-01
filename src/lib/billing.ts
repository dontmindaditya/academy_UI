/**
 * TEMPORARY ADAPTER STUB
 * Replace this file with the real backend implementation from your backend repository.
 * See docs/ui-handoff.md and docs/openapi.json for the production contract.
 */
export async function getAcademyBilling(..._args: any[]): Promise<any> {
  return {
    canCancel: false,
    currentPlanProps: {
      billing: {
        plan: null,
        status: "inactive",
        cancelAtPeriodEnd: false,
        currentPeriodEnd: null,
      },
      usage: {
        students: 0,
        staff: 1,
        videos: 0,
        videoGb: 0,
        storageMb: 0,
      },
    },
    portalProps: {
      paymentsEnabled: false,
    },
    planSelectorProps: {
      currentPlanId: null,
      paymentsEnabled: false,
    },
    cancelProps: {
      cancelAtPeriodEnd: false,
      currentPeriodEnd: null,
    },
  };
}

export async function getAvailablePlans(..._args: any[]): Promise<any[]> {
  return [];
}
