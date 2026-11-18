# Send-back: reviewed task returns

Branch of [`task`](SKILL.md) for verdict `changes-requested`. `SKILL.md` still applies.

1. **Read every round**: each `reviews/GM-###-round-N.md` (work folder), newest last, before code. Findings = worklist.
2. **Fix every blocker and should-fix.** `note`: fix if cheap and in owned paths, else say why not.
3. **Use finding's own check**: run its "Verify the fix" line after change. Next round runs same line.
4. **Answer, never argue with code.** Finding you think wrong → answer with reason + evidence. Never delete/skip/weaken test to clear a finding. Finding needing path outside owned paths → report, not patch.
5. **Record**: task file Verification, one line per finding id: fixed (change + check), fixed differently (what + why), or not fixed (why). Same list in NOTES of final message.
6. **Commit** as further commits on same branch; earlier commits stay.

Done when every finding id of every round has a line and `pnpm verify` passes on final tree.
