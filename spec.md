# Mopai Redeem Codes

## Current State
App has a Hero section (redeem code input), Rewards section (grid of available codes), Redemption History sidebar, and Admin Panel. Backend supports addCode, redeemCode, getAvailableCodes, getMyRedemptions, and deactivate.

## Requested Changes (Diff)

### Add
- TasksSection component: a new section below HeroSection showing daily tasks users can complete to get a redeem code revealed
- Tasks are static frontend tasks (e.g. "Follow us on YouTube", "Share this app", "Like our page") with a "Complete Task" button
- Completing a task reveals a specific promo code (from the existing pool) that the user can then copy or auto-fill into the redeem input
- Tasks have a visually distinct card layout with icons, task description, reward label, and a CTA button
- Completing a task marks it as done (localStorage) so it shows a checkmark for that session/day

### Modify
- HomePage.tsx: insert <TasksSection /> between HeroSection and RewardsSection

### Remove
- Nothing removed

## Implementation Plan
1. Create `src/frontend/src/components/TasksSection.tsx` with 5 sample tasks, each linked to a promo code
2. Each task card: icon, title, description, reward badge, Complete button
3. On complete: mark done in localStorage, reveal the code, show copy button + auto-fill button (calls prefillHeroCode)
4. Add TasksSection to HomePage between HeroSection and RewardsSection
