# Ridge Notebook

Ridge Paper is a static engineering notebook for Team Ridge: tabbed pages, a Home dashboard, a block editor with notebook sections (Problem, Build, Brainstorm, Solution, Test, Reflection, Program), code blocks, tables, member assignments, page comments, team to-dos, search and Letter-size PDF export. Serve index.html over HTTPS or run `python3 -m http.server` locally. Test with `node test.cjs` (Node 22.13+ also unit-checks the invite function's input and CORS rules).

## Review (desktop or phone, Archer)

Home shows how many entries are waiting. Mark each one **Reviewed**, or **Send back** with a note; the teammate sees it on their Home and on the page, and it returns to your list once they edit it. The same list is in the workspace menu.

In split view, click the text on either side to edit it there. The competition check also lists unfinished entries.

## Desktop apps (Mac and Windows)

Download from the [desktop release](https://github.com/BlackHawk12222/ridge-paper/releases/tag/desktop), or in the app: workspace menu → **Get the desktop app**. The desktop app is the live website in its own window, so it updates when the site does.

The builds are not signed with a paid developer certificate, so the first launch needs one extra step. Mac: open it, then System Settings → Privacy & Security → **Open Anyway**. Windows: **More info → Run anyway**.

**Updates.** The notebook inside the app is the live website, so changes show up by themselves; an **Update** button appears when a new copy is ready (also under Settings → Check for updates). When the desktop app itself changes, Windows installs it from that button. Mac opens the new download, because an app without a paid Apple certificate cannot replace itself.

The installers are built by `.github/workflows/desktop.yml` when anything in `desktop/` changes on `main`.

## Tidy pages from Notion (Archer)

Workspace menu → **Tidy pages from Notion**: rejoins broken sentences, makes real lists, puts Pros and Cons under their bullet. No words change, and there is an Undo. Lines like “[Photo: …]” show as photo cards until the import replaces them.

## Photos from Notion (Archer)

Workspace menu → **Copy photos from Notion**. Export the Notion notebook as Markdown & CSV with subpages and files, pick the zip, check the list, press **Add them**. Pictures and code files go back after the same sentences. Pages that already have photos are skipped, and **Undo all** takes them off again.

## Camera

The camera button takes the photo first. It lands at the bottom of the page you are on, or today's page, or the last page you opened. Then you can keep it there or send it to another task or page (there's a search box for any page). On desktop, drag it wherever you want.

## Using it

- Top bar: Home, Search (⌘K / Ctrl K), one tab per open page (open tabs are remembered on this device), + for a new page, and New practice. Click the R mark for My work, Team assignments, Trash, Settings & backup, and sign-in.
- Top bar also has a Notebook tab that lists the top-level notebook sections.
- Home: My to-dos and My pages on the left; the alpine welcome illustration (night version in dark mode) with the next-event chip, New practice, New page and Export PDF, then Recent changes with the Notebook check on top; Team to-dos and Quick templates (Practice log, Design iteration, Test report, Code notes) on the right. Everything is computed from the notebook data.
- The previous glass version is kept at `v1/` and as the `v1-glass` tag and branch.
- Editor: type `/` for blocks and notebook sections (keep typing to filter), hover a block for the + and drag handle, click a section pill to change its type. Page properties (Date, Duration, Attending, Focus) are stored in the page body.
- Appearance follows the system light/dark setting; override it in Settings.
- Export PDF on Home prints the whole notebook; the page menu prints the current page.

## Team workflow (Phase 1)

- **Sign in → Home.** Home says hello, then shows what matters for you: new messages from Archer (a blue "new messages" chip appears in the welcome card), your jobs with due dates, team jobs, recent changes, and pages to jump back into. On a phone the panels are tabs under the welcome card.
- **Photos from a phone.** Tap the camera button (top bar, the welcome card's Add photo, or Photo on any page). Pick the page (today's practice is preselected; if there isn't one yet, "Start today's practice" creates it), pick the part of the page (for example the last Build section, or a new Build/Test/Problem/Solution section), add an optional caption, then Take photo or Choose photos. Photos are shrunk to a JPEG under 1 MB on the phone and upload in the background; keep the tab open until the status says Saved. In the editor, type `/photo` to drop photos at the cursor.
- **Locks (Archer only).** Page menu (•••) or right-click → Lock page. A locked page and every page inside it become read only for teammates: a banner explains it, editing, renaming, moving, trashing and adding subpages are off, and the notebook shows a lock on the section. The database enforces the same rule (supabase/phase1.sql), so an old tab cannot get around it; a blocked edit is kept as a separate "saved copy" page instead of being lost.
- **Messages (Archer only).** Write in "Messages to the team" on Home, choose everyone or one teammate, press Enter. Teammates see it at the top of Home and tap Got it; Archer sees who has read each message.
- **Jobs.** Add a job with the + line in My jobs or Team jobs; in Team jobs `@Kyle` assigns it, and the calendar icon sets an optional due date. Late jobs turn red, today/tomorrow turn yellow. Click a job to edit, reassign or delete it. Page assignments (the Assigned property) also take a due date.
- **New practice** opens today's practice if it already exists; otherwise it creates `MM/DD/YYYY - ` in the section where the latest practices live, with the cursor ready for the day's goals.

## Phone and printing (Phase 3)

- **On a phone** there is a bar at the bottom: Home, Notebook, camera, Jobs and Search. Red numbers show unread messages and open jobs. The camera button opens Add photo.
- **Install it like an app:** on iPhone open the site in Safari, tap Share, then Add to Home Screen. On Android, Chrome offers Install. It then opens full screen with the Ridge Paper icon. Phones show this tip once.
- **Printing:** use Export PDF on Home or "Print or save as PDF" in a page's menu. Choose the whole notebook, one section, a date range or this page, and turn the cover page, contents and photos on or off. Pick "Save as PDF" as the printer to get a file.
- Every printed page shows its entry number and section at the top, and the contents list those numbers, so judges can find things.
- **Internal pages:** in a page's menu choose "Don't print (internal page)". That page and its subpages are left out of every printout, and the page shows "Not printed". Choose "Include in print" to undo.

## Team, offline and competition prep (Phase 4)

- **Stay signed in:** the sign-in screen has "Keep me signed in on this device", ticked by default. The app then opens straight into the notebook next time. Untick it on shared computers. R menu → Account → Sign out of this device forgets the sign-in and the offline copy on that device only.
- **Offline:** once signed in with that box ticked, the app opens without internet (the service worker in `sw.js` keeps the app files; the notebook copy lives in the browser). Edits and photos stay on the device and sync when the connection is back, with the usual conflict copies if someone else changed the same page. Supabase data is never put in the service worker cache.
- **Team:** R menu → Team shows who has joined, who is invited but hasn't signed in yet, and who hasn't been invited, with Invite or New link buttons for Archer. Archer also sees a reminder on Home until everyone has joined. It reads `ridge_team()` from supabase/phase4.sql (names and sign-in times only, members only; already applied).
- **Competition check:** tap the event chip on Home, "See all" in the Notebook check, or R menu → Competition check. It lists missing Reflections, Test sections with no data, pages with no photos, untitled entries and practices without Duration or Attending; tap any line to see the pages. It adds up practice hours per person from Duration and Attending and prints an attendance and hours sheet.

## Calmer and simpler (Phase 5)

- **Top bar:** just the notebook name, search, one **+ New** button (today's practice, add photo, blank page, templates), a small sync dot (green synced, amber saving, grey offline) and your avatar. Everything else lives in the **R menu**, now grouped into Notebook, Team and You.
- **Home:** one main button (Start or Continue today's practice) plus Add photo, "Pick up where you left off", messages from Archer (hidden when there are none), jobs with a Mine / Team switch, a readiness ring for the next competition, and recent pages.
- **iPhone photos:** HEIC/HEIF photos work in every browser. Safari opens them directly; elsewhere the app loads the heic-to converter (LGPL, from jsDelivr, pinned to 1.6.7) the first time one is added and turns it into a JPEG before upload. ProRAW (.dng) files get a message asking for a JPEG.
- **Code coloring:** code blocks color keywords, strings, comments, numbers, function names and types for the language picked in the block's menu (Python, C++, C, Java, JavaScript/TypeScript, SQL, JSON, Shell, HTML, CSS). Plain text and Blocks / pseudocode stay uncolored. Printed code is colored too.
- **Printed covers:** the Ridge art is the front cover of a printed notebook. Sections named Build, Experts, Ideation, Innovate, Program or Refinement print their cover art (in `covers/`) in place of the section's own first page. Other sections print as before.
- **Pages:** empty properties stay tucked away behind "+ Add a property". Under each page an **Add section** row offers Problem, Design, Build, Test and Reflection, with the rest under More. Design is for figuring out how to build something: measurements, angles and sketches. On phones, a back button replaces the breadcrumb.
- **Motion:** pages fade in, ticked jobs and read messages fold away, photos pulse while they upload, and dialogs slide up as a sheet on phones. All of it switches off when the device is set to reduce motion.

## Writing in pages (blocks)

- Every line is a block. Type **/** for the block menu, or use shortcuts at the start of a line followed by a space: `#` Goal, `##` Subheading, `-` bullet, `1.` numbered list, `[]` to-do, `>` quote. Every option turns the line you are on into that block, in place.
- **Enter** after a Goal, Subheading or quote starts a normal line. Enter on a to-do makes the next to-do; Enter on an empty one ends the checklist. Inside a section, one blank line stays in the section; Enter on a second blank line leaves it. Bullets and to-dos work inside sections, and **Tab** pulls a list that is just below a section into it. Click below the last block to keep writing.
- **Backspace** at the start of a heading, quote, to-do or bullet turns it back into text. **Tab / Shift+Tab** indent list items.
- **Select and delete:** press Esc (or click ⋮⋮), then Backspace or Delete. Undo stays for 8 seconds.
- **Side by side:** / then 2 columns or 3 columns, ⋮⋮ → Side by side with next block, or drag a block by ⋮⋮ onto the left or right edge of another block. Up to four columns; columns stack on phones and print side by side. Photos added together are placed side by side automatically.

## Moving pages

- **Drag a page tile** in a folder to put it somewhere else. On a phone, hold the tile until it lifts, then drag. Drop on the top or bottom edge (left or right edge in the grid) to place it before or after another page. Drop in the middle of a page to put it inside that page. Drop on the back button to move it up a level.
- **Move…** in a tile's ••• menu or the page menu opens a picker: Move up, Move down, or tap any folder. A new page's notice has a **Move** button.
- The order is saved for everyone and used in print. Each move can be undone from the notice.

## Home and phone

- **Today's page** on Home: set goals, take a photo, add photos, sketch, or open the page and write there.
- While writing on a phone, a toolbar above the keyboard adds blocks, photos, sketches and to-dos, and moves or deletes blocks.

## Design board

**Sketch** (Home, the page menu, the **/** menu or the toolbar) opens a board where 1 square is 0.5 in. Lines show length and angle; boxes and circles show size. The sketch is saved in the page as a picture; tap it to edit it again.

## Moving blocks

- **Computer:** drag the six dots beside a block. A blue line shows where it lands and names the section. Drop near a block's left or right edge to put them side by side.
- **Phone:** tap the list button on a page (or hold a block while not typing) for big rows with drag handles and a "…" menu.
- Dragging a task heading moves everything under it. **Move to…** does the same without dragging. **Undo** or **Ctrl/Cmd+Z** reverses a move.

## Keyboard (computer)

Press **?** (or **Ctrl/Cmd+/** while typing) for the full list.

- **g h** Home, **g n** Notebook, **t** today's page, **/** search, **1–9** tabs, **x** close tab, **[ ]** previous and next page.
- **n** new, **e** start writing, and on Home **o** goal, **j** job.
- **Alt+↑/↓** moves a block or a whole task. **Alt+Shift+M** Move to…, **Alt+Shift+A** Move list, **Ctrl/Cmd+D** duplicate.
- **Alt+Shift+B P S T R D C** adds Build, Problem, Solution, Test, Reflection, Design or Program. **Alt+Shift+1 2 0** makes a goal, subheading or plain text.

## Split view and shortcuts (computer)

- **Split view:** the split button on a page, **Ctrl/Cmd+\**, or **Shift-click** (or right-click) a tab. Edit on the left, read another open tab on the right; **Edit** swaps the sides.
- **[** and **]** go to the previous and next page.

## Goals and photos

- **Tasks** on Home: name today's task, then use its **camera** or **+** button (Build, Problem, Solution, Test, Reflection, Design, Program). Tap the circle when it's done.
- On a page, a new line starting **Problem,** or **Test:** files itself under that subtask when you press Enter or close the keyboard. Undo puts it back.
- Tap a photo to view it full screen, add a caption or delete it.

## Data

Everything lives in `ridge_pages.body` (no schema changes). Page bodies may carry `props`, `kind: "practice"`, `updated`, and `by` (member name of the last editor). Free-form team to-dos live in a hidden system page with id `ridge-todos` (`system: "todos"`, `todos: [...]`, each with an optional `due` date). Archer's messages live in `ridge-news` (`posts: [...]`), and each member's read receipts in `ridge-seen-<Name>`. Locks are `locked`, `lockedBy` and `lockedAt` on a page body. Page assignments also appear as to-dos.

## Demo mode

On localhost only, `index.html?demo=1` loads `demo/ridge-demo.json` and never writes to Supabase or browser storage. It exists for screenshots and design checks. The demo data is not part of the public repository.

## Team access

The browser uses a Supabase publishable key. No private notebook export belongs in this repository. The schema in supabase/schema.sql, the Phase 1 rules in supabase/phase1.sql and the Phase 4 team function in supabase/phase4.sql have already been applied to the RIDGE project. On a fresh database run schema.sql once, then phase1.sql, then phase4.sql. Update the project URL and publishable key in both clients when switching projects.

Every account must exist in Supabase Auth and have a row in ridge_members (its UUID and approved first name). Archer adds teammates from the app (see Invites below); an administrator can still create accounts by hand in the dashboard. No shared password is needed.

## Passwords

- Change password: R menu → Settings & backup → Account → Change password. New password + confirm, at least 8 characters. It calls the Auth `PUT /auth/v1/user` endpoint (the same call as `supabase.auth.updateUser({password, data:{temp_password:false}})`) and shows the result inline.
- Temporary passwords: an account created with `user_metadata.temp_password = true` is sent to a full-screen "Set your password" step right after sign-in, before the notebook opens. Setting the password clears the flag.
- Forgot password: on the sign-in screen, enter the email and click Forgot password? It sends a Supabase recovery email that links back to this page (`redirect_to` = the current page URL).
- Email links: when the page opens from a Supabase invite or recovery link (`#access_token=…&type=invite|recovery`, `?token_hash=…&type=…`, or a PKCE `?code=`), the tokens are removed from the address bar and the "Set your password" screen appears. After saving, the app signs straight in. Expired links show a plain message.
- Supabase dashboard → Authentication → URL Configuration: Site URL `https://blackhawk12222.github.io/ridge-paper/`, and add the same URL (plus `http://localhost:8000/**` for testing) to Redirect URLs. Optionally raise Authentication → Providers → Email → Email OTP Expiration (default 1 hour, max 24 hours) so texted invite links last longer.

## Invites

Archer opens Invite teammates in the R menu (or Invite on the Team screen) and taps Copy invite link. The link looks like `…/ridge-paper/#join=<code>`. Archer texts it to one teammate, who opens it, picks their name (Kyle, Micah or Daniel, whichever are still open), and makes an account with their own email and password. They are signed in and added to ridge_members.

The link works once. The moment someone joins, the code changes, so a forwarded or screenshotted link stops working. Archer opens Invite teammates again to copy the new link for the next person. Make a new link replaces the code at any time (use it if a link was shared by mistake).

How it works:

- supabase/phase7.sql adds `ridge_invite` (one row, the current code; no access for browsers), `ridge_invite_code(fresh)` (Archer only: read or replace the code) and `ridge_invite_check(invite)` (anyone: returns the open names, or null for a wrong or used code).
- The `ridge-join` Edge Function (supabase/functions/ridge-join/index.ts, deployed with Verify JWT off because the person has no account yet) checks the code and the name, swaps the code for a new one in a single update so only one person can use it, creates the account with `auth.admin.createUser` (email already confirmed), and adds the ridge_members row. If account setup fails it puts the old code back so the same person can try again.
- Names are limited to Archer, Kyle, Micah and Daniel by the ridge_members check constraint.

The older `ridge-invite` function (invite by typed email) is still deployed but the app no longer uses it.
 The approved Archer account seeds the initial content from the separate private Ridge-Team-Cloud.html file. Other members open index.html and sign in on the start screen.

## Sync

Photos use the private ridge-photos bucket. Each page uses a separate revision. Writes wait for 1.8 seconds of inactivity. Realtime sends changed rows. Reconnects check page versions and fetch missing updates. If the SDK cannot connect, a visible client checks versions every five minutes. The editor preserves conflicting drafts as separate pages. This is page-level sync, not simultaneous character-level editing.

All approved team members can edit all pages. Assignments organize work. They do not restrict access. Local drafts and, with "Keep me signed in", a sign-in token and an offline copy of the notebook remain in the browser. Use trusted devices only, or untick the box. The first sign-in reads the notebook. Usage depends on active clients and editing frequency.
