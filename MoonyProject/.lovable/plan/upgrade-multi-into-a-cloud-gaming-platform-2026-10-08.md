# Upgrade MULTI into a cloud-gaming platform

## Goal
Create an original cloud-gaming experience inspired by EasyFun and CloudMoon without copying their protected text or artwork. Keep the existing launcher features, but give the product a stronger public starting page, a dedicated Mac download page, and a broader game catalog that includes Roblox.

## What will change
- Replace the current `/` screen with a polished public starting page focused on instant browser play, cloud availability, popular games, and clear entry points into the launcher.
- Move the current launcher home to `/app` and keep Library, Cloud Gaming, Downloads, Profile, and Settings available from the in-app navigation.
- Add `/download` with a Mac-focused installer experience, requirements, setup steps, and a working simulated download action.
- Expand the catalog with Roblox and several recognizable game categories while clearly distinguishing playable demos from service availability claims.
- Refresh the visual system into a distinctive dark gaming style with stronger contrast, green cloud-status accents, game-first imagery, and responsive navigation.
- Improve cloud-game browsing with categories, search, one-click play actions, server/quality controls, and clearer game availability states.
- Update every page’s title and sharing description, and keep all buttons and navigation functional.

## Technical details
- Use TanStack Router routes for `/`, `/app`, and `/download`; update all internal links together.
- Reuse the existing launcher state for simulated installs, downloads, and cloud session notifications.
- Add original generated supporting artwork where needed; do not reuse EasyFun or CloudMoon assets.
- Keep the Mac installer action explicitly presented as a preview download until a real installer file is supplied.
- Verify the public starting page, launcher, cloud play flow, library search, and Mac download page at desktop and mobile widths.
