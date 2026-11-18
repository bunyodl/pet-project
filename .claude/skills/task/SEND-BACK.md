# Send-back: a reviewed task comes back to you

The branch of the [`task`](SKILL.md) skill for a builder whose task was reviewed with the verdict
`changes-requested`. Everything in `SKILL.md` still applies; this adds what a send-back needs.

1. **Read every round.** In the work folder, read each `reviews/GM-###-round-N.md` of your task, the
   newest last, before touching code. The findings are your worklist.
2. **Fix every blocker and every should-fix.** A `note` is fixed when it is cheap and in your owned
   paths; otherwise say why not.
3. **Use the finding's own check.** Each finding has a "Verify the fix" line: run it, or make the
   observation it names, after your change. The next round runs the same line.
4. **Answer, never argue with the code.** A finding you believe is wrong gets an answer with the
   reason and the evidence. A test is never deleted, skipped or weakened to make a finding go away,
   and a finding that needs a path outside your owned paths is reported, not patched.
5. **Record it.** In the task file's Verification section add one line per finding id: fixed (the
   change, and the check that shows it), fixed differently (what you did instead, and why), or not
   fixed (why). Put the same list, one line per finding, in NOTES of your final message.
6. **Commit** as further commits on the same branch. Earlier commits stay as they are.

Done when every finding id of every round has a line, and `pnpm verify` passes on the final tree.
