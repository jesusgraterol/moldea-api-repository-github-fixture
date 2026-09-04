# Refund service fixture

This fixture contains a realistic refund-policy application used to validate bounded repository comparison, relationship scope, on-demand source reads, and PR Assurance behavior.

The canonical refund policy owns one exact implementation binding and focused `affectedBy` paths. Analytics and generated source areas remain deliberately unrelated so an assurance run can prove that it avoids unnecessary blob reads and semantic work.
