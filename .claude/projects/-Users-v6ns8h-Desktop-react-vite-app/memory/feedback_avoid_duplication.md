---
name: feedback_avoid_duplication
description: Don't duplicate styles/values across variants — apply shared rules at the top level first
metadata:
  type: feedback
---

Apply shared styles once at the top level instead of duplicating them across variants or conditions.

**Why:** User called out adding `borderRight: 'none'` to both MuiDrawer variants when it could be set once at the root level.

**How to apply:** Before adding the same property to multiple variants/branches, check if it can be hoisted to a shared parent or top-level rule.
