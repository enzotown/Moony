<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep `/` as the public product entrance and `/app` as the signed-in-style launcher shell so visitors can evaluate the service before entering the launcher.
- Keep cloud-session previews in the shared launcher provider with reusable preview and dialog views so every cloud-play entry uses the same cancellable flow.
- Until a real streaming service is connected, queue positions and session preparation are transient demonstrations, explicitly labeled, and must never claim a live game started.
- Define launcher context identity separately from hot-reloaded provider components so preview updates cannot split provider and consumer references.
- Pre-optimize shared React UI dependencies and reject outdated optimizer requests so the preview cannot mix incompatible React module generations.
- Keep publisher destinations and optional Steam app IDs in the shared game catalog; local actions hand off to official clients and must not imply that browser code detected or installed games.
- Store downloaded publisher media through Lovable Assets pointers and use the catalog's artwork in both public and launcher views so imagery stays consistent.
- Reuse GameDiscovery for public home, download home, and launcher home; keep its recommendation source in the shared catalog so those screens stay consistent.
- Browser games come from `src/lib/browser-games.ts` (built-in list + developer-published `published_games` rows) and render through ArcadeShell/ArcadeHome and `/play/$gameId`; Steam/Roblox catalog routes stay but are hidden from the arcade navigation for now. Why: one source for every arcade screen.
- Developer submissions start as pending (enforced by a database trigger) and only approved games are public; reviewers are users with the admin role in `user_roles`. Why: games are quality-reviewed before going live.
- Cloud gaming early access is gated by admin-made codes (access_codes) redeemed through the redeem_access_code database function into cloud_access; /admin holds game requests and code management. Why: only invited players reach cloud gaming and codes can't be read by players.
- Personal libraries live in `library_items` (owner-only RLS) via src/lib/library.ts; game-page saves write there. Moony OS was removed at the user's request.

- Mini games are in-app React games (src/components/mini/MiniGames.tsx) listed in `miniGameList` with `mini: true`; the play page renders them instead of an iframe. Why: they need no outside site and work offline from embeds.
- Keyboard and controller input go through `useControls` in src/lib/gamepad.ts (Standard Gamepad mapping, which covers Razer Kishi). Why: one input path for every Moony screen.
- Admins hide built-in games via `hidden_games` (filtered in browserGamesQuery) and may delete community games. Why: built-in games live in code but the owner must be able to pull them.
- Visual styles are `data-theme` overrides of the tokens in src/styles.css, chosen via src/lib/theme.ts and stored per device. Why: styles are a display preference, not account data.
- Landscape and Portrait reuse ConsoleHome and ConsoleToolbar inside ArcadeShell, with a shared subscribed theme store across navigation; gameplay stays on the shared play route. Why: selecting a game must preserve console styling instead of opening a different experience.
- Mark controller support only on games with implemented input; external embeds own their input and cannot receive synthetic Moony keyboard events across origins. Why: controller collections must not promise unsupported gameplay.
- Keep additional publisher-only catalog listings in extra-games.ts with explicit outbound labels; launch audio is gesture-triggered, optional and device-local. Why: catalog expansion must not imply redistribution rights or autoplay audio.
