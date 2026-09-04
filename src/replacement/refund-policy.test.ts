import assert from "node:assert/strict";
import test from "node:test";

import { canApproveRefund } from "./refund-policy.ts";

test("requires ownership, permission, and a bounded positive amount", () => {
  assert.equal(
    canApproveRefund({
      amountCents: 4_000,
      hasRefundPermission: true,
      isOrderOwner: true,
      isPaymentDisputed: false,
      paidAmountCents: 5_000,
    }),
    true,
  );

  assert.equal(
    canApproveRefund({
      amountCents: 4_000,
      hasRefundPermission: false,
      isOrderOwner: true,
      isPaymentDisputed: false,
      paidAmountCents: 5_000,
    }),
    false,
  );
});
