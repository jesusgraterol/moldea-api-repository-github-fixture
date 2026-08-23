# Repository reading

Repository analysis operates on one immutable commit snapshot. Metadata may be indexed to establish paths and relationships, while file content is loaded only when the active analysis requires it.

Declared `affectedBy` paths connect canonical project knowledge to implementation areas without making every matching source file part of the canonical `moldea` document set.
