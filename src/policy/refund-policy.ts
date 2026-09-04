import type { IRefundRequest } from "../contracts.ts";

/**
 * Determines whether a refund request satisfies the application policy.
 * @param request The trusted refund request facts.
 * @returns Whether the refund may be approved.
 */
export const canApproveRefund = (request: IRefundRequest): boolean =>
  request.isOrderOwner &&
  request.hasRefundPermission &&
  !request.isPaymentDisputed &&
  request.amountCents > 0 &&
  request.amountCents <= request.paidAmountCents;
