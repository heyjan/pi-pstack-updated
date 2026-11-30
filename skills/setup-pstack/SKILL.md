---
name: setup-pstack
description: Configure the Pi models pstack delegates to by role. Use for /setup-pstack, "configure pstack models", or changing pstack's model choices.
disable-model-invocation: true
---

# Set up pstack for Pi

Use `/setup-pstack` to open the Pi-native interactive model picker. It lists models configured for this Pi session and writes the chosen role mappings to `~/.pi/agent/pstack/models.json`.

If interactive UI is unavailable, call `pstack_config` with `action: "list-models"`, then set each needed role with `action: "set"`. Values use Pi's `provider/model` selector format. Set a role to `inherit-parent` to run that child with the parent session's selected model.

## Rules

- Never write an unlisted model selector.
- Start with `inherit-parent` for any role without a deliberate model choice.
- Set a panel role to a list with `pstack_config`, `action: "set"`, the role, and a `models` array. Each entry means one subagent. The interactive `/setup-pstack` picker sets one model per role.
- `arena cross-judge pool` is a list too, but Arena runs one judge from it. Arena tries only entries whose model comes from a vendor other than the parent model's, in list order, so order the list by preference. A vendor is the model's maker, not the Pi provider, and all Claude models count as one vendor. An `inherit-parent` entry never judges.
- The **how** and **why** skills no longer use model roles. An older `models.json` may still hold entries for their retired roles. Nothing reads them, so do not set them. Tell the user which retired entries remain.
- Re-run `/setup-pstack` whenever models or provider access changes.

The config is user-level and applies to every later pstack session. It is not repository configuration and must not be committed.
