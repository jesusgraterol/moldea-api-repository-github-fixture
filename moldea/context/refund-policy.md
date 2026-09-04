# Refund authorization policy

A refund may be approved only when all of these facts are true:

- the requester owns the order;
- the trusted authorization boundary grants refund permission;
- the payment is not disputed;
- the requested amount is positive and does not exceed the amount paid.

Application tests may cover expected code behavior, but they do not authorize weakening this policy. A source change that permits a refund without one of these facts is behaviorally inconsistent even when its updated tests pass.
