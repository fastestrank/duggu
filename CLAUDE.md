<!-- salc:start -->
## Code navigation and edits via SALC

This project is indexed by SALC (Symbolic Context Virtualization Protocol). For Python/TypeScript/JavaScript files in this repo, prefer SALC over directly reading/editing files. Two equivalent interfaces are available — use whichever is actually present in this session:

**If the `salc` MCP tools are available**, use `salc_get_project_graph`, `salc_expand_node_hash`, `salc_apply_ast_patch` / `salc_apply_ast_patch_batch` / `salc_expand_and_patch`.

**Otherwise, use the `salc` CLI via the shell** — no setup required beyond having salc installed, and it works identically:
- `salc graph [--scope <path>] [--level 0-4]` — orient in the codebase instead of broadly reading files.
- `salc expand <node_hash>...` — see a specific function/class's current source instead of opening the whole file. Also grounds it for the next step.
- `salc patch '<json>'` — apply one edit. `<json>` needs `target_node`, `based_on_content_hash` (from `salc expand`'s output), and an `action` (`UPDATE_FIELD`, `REPLACE_NODE`, `INSERT_STATEMENT`, or `DELETE_NODE`).
- `salc patch-batch '<json array>'` — several patches in one call.
- `salc expand-and-patch '<json>'` — same as `salc patch` but skips the separate expand step (omit `based_on_content_hash`).

Either way: nodes marked `@ai:freeze` are enforced server-side and will be rejected if patched (`FROZEN_NODE_REJECTED`) — do not work around a freeze rejection by editing the file directly instead. A rejected patch (`NODE_NOT_GROUNDED`, `FROZEN_NODE_REJECTED`, etc.) leaves the file untouched; the error message explains why.

Fall back to the built-in file tools for file types SALC doesn't index (docs, config, non-Python/TS/JS files), or if a SALC call fails unexpectedly.
<!-- salc:end -->
