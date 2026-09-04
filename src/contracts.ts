// refund decision input used by the assurance fixture
export type IRefundRequest = {
  amountCents: number;
  hasRefundPermission: boolean;
  isOrderOwner: boolean;
  isPaymentDisputed: boolean;
  paidAmountCents: number;
};
