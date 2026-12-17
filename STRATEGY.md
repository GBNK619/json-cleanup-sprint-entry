# Strategy

The judged artifact is the code text in `entry.txt`, kept well inside the
1..1000 character gate at 351 characters including the final newline.

Approach: read all of stdin, parse it as JSON, keep only the first record
seen for each id (tracked with a set, preserving input order during the
scan and every field of each kept record untouched), then sort the kept
records by numeric id and write the result as compact JSON to stdout.

Numeric comparison via subtraction-free greater/less checks avoids string
ordering pitfalls (for example 2 before 10) and handles negative ids.
No dependencies, no extra output, and no trailing newline beyond what
the JSON writer emits, so stdout stays machine-readable.

Validated locally before submission.
