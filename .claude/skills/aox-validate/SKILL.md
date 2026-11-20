---
name: aox-validate
description: Validate the project's stack and decisions with the user at the contact point of phase 1, in the side session the Central proposes on the VALIDATE line when the user asks for it; it writes only the validation document and the ADR statuses.
---

# aox-validate

Leads the validation of the stack and the decisions in a side session. The usual path is the Coordinator's turn at
the contact point of phase 1, with the `aox-validator` and the decisions answered from the dashboard (§10.1); this
side session is the alternative, only when the user asks for it (the `VALIDATE` line the relay takes to the Central): reviews each decision with the user, records the outcome in the
stack validation document and adjusts the Status of the ADRs that changed. It does not edit code, the workgraph or
the contract.

## When

When the user asked the Coordinator for a side session, the Central received the `VALIDATE` line and the user
clicked the card it proposes, with `.aox/core/prompts/stack-validation.md` as prompt. It is repeated only if the user asks or if a stack decision is reopened.

## Language

Every message to the user, including progress narration, status lines and summaries, is written in pt-BR.

## References

- `.aox/core/kit/playbooks/stack-validation.md`: the playbook, read in full and followed: inputs, method, categories and the output document.
- `.aox/core/prompts/stack-validation.md`: the prompt of the validation session.
- The contract's §10.1 (contact point). The phase's verification by risk and its closing (§8) are the Coordinator's.

## Commands

- No kit command. When you finish, write `docs/product/stack-validation.md`, adjust the Status of the ADRs that changed in `docs/adr/`, commit only those files (`docs(product): record stack validation decisions`) and tell the user to go back to the Coordinator's session and say that the validation has finished.
