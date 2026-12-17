# Ridge Notebook

Ridge Paper is a static engineering notebook for Team Ridge: tabbed pages, a Home dashboard, a block editor with notebook sections (Problem, Build, Brainstorm, Solution, Test, Reflection, Program), code blocks, tables, member assignments, page comments, team to-dos, search and Letter-size PDF export. Serve index.html over HTTPS or run `python3 -m http.server` locally. Test with `node test.cjs`.

## Using it

- Top bar: Home, Search (⌘K / Ctrl K), one tab per open page (open tabs are remembered on this device), + for a new page, and New practice. Click the R mark for My work, Team assignments, Trash, Settings & backup, and sign-in.
- Top bar also has a Notebook tab that lists the top-level notebook sections.
- Home: My to-dos and My pages on the left; the alpine welcome illustration (night version in dark mode) with the next-event chip, New practice, New page and Export PDF, then Recent changes with the Notebook check on top; Team to-dos and Quick templates (Practice log, Design iteration, Test report, Code notes) on the right. Everything is computed from the notebook data.
- The previous glass version is kept at `v1/` and as the `v1-glass` tag and branch.
- Editor: type `/` for blocks and notebook sections (keep typing to filter), hover a block for the + and drag handle, click a section pill to change its type. Page properties (Date, Duration, Attending, Focus) are stored in the page body.
- Appearance follows the system light/dark setting; override it in Settings.
- Export PDF on Home prints the whole notebook; the page menu prints the current page.

## Data

Everything lives in `ridge_pages.body` (no schema changes). Page bodies may carry `props`, `kind: "practice"`, `updated`, and `by` (member name of the last editor). Free-form team to-dos live in a hidden system page with id `ridge-todos` (`system: "todos"`, `todos: [...]`). Page assignments also appear as to-dos.

## Demo mode

On localhost only, `index.html?demo=1` loads `demo/ridge-demo.json` and never writes to Supabase or browser storage. It exists for screenshots and design checks. The demo data is not part of the public repository.

## Team access

The browser uses a Supabase publishable key. No private notebook export belongs in this repository. The schema in supabase/schema.sql has already been applied to the RIDGE project. Only run it once on a fresh database. Update the project URL and publishable key in both clients when switching projects.

An administrator must create each individual account in Supabase Auth and add its UUID and approved first name to ridge_members. No shared password is needed. The approved Archer account seeds the initial content from the separate private Ridge-Team-Cloud.html file. Other members open index.html and sign in on the start screen.

## Sync

Photos use the private ridge-photos bucket. Each page uses a separate revision. Writes wait for 1.8 seconds of inactivity. Realtime sends changed rows. Reconnects check page versions and fetch missing updates. If the SDK cannot connect, a visible client checks versions every five minutes. The editor preserves conflicting drafts as separate pages. This is page-level sync, not simultaneous character-level editing.

All approved team members can edit all pages. Assignments organize work. They do not restrict access. Local drafts remain in the browser. Use trusted devices only. The first sign-in reads the notebook. Usage depends on active clients and editing frequency.
