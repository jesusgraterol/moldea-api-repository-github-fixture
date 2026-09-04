import type { IRefundRequest } from "../contracts.ts";

import { canApproveRefund } from "../replacement/refund-policy.ts";

// result returned by the example refund service
export type IRefundDecision = {
  isApproved: boolean;
  reason: "approved" | "policy_rejected";
};

/**
 * Evaluates a refund without performing a payment side effect.
 * @param request The trusted refund request facts.
 * @returns The deterministic policy decision.
 */
export const evaluateRefund = (request: IRefundRequest): IRefundDecision => {
  const isApproved = canApproveRefund(request);

  return {
    isApproved,
    reason: isApproved ? "approved" : "policy_rejected",
  };
};
