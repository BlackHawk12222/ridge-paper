# Ridge Paper redesign plan (functionality first)

## Decisions
- The app replaces Notion as the notebook judges see.
- A day holds general **tasks**; each task holds **subtasks** (Build, Design, Program, Problem, Solution, Test, Reflection).
- Phones open on today's tasks, each with Camera and +.
- Desktop: review what the team added, organize entries, check judging readiness, long writing and code.
- Blocks, dragging and hit areas get rebuilt.

## Phases
1. **Blocks.** One block behavior for notes, photos, tasks and subtasks. Targets at least 44px on phones. Long-press to drag, a clear drop line, drag between tasks and subtasks, "Move to" menu, undo.
2. **Tasks and subtasks.** Name a task, then talk. Words are filed by the label spoken ("problem, the arm hit the bar"), otherwise into Build, with one tap to move. No rewriting of anyone's words. Only subtasks with content show. Old pages stay as they are.
3. **Phone home.** Today's tasks with Camera and + on each, add a task, then jobs and messages. (No Talk button: the keyboard mic does it.)
4. **Desktop.** Review list per person (reviewed / send back with a note), edit on both sides of split view, readiness list (missing photos, empty results, unfinished entries).
5. **Replace Notion.** (Words were already copied. Photos come in through the in-app importer; blank pages are left out of the PDF.) Check storage room, copy old entries word for word with photos, then a judge-ready PDF export with section covers, reading guide and code files.

## Open
- Filing spoken notes: by spoken label and simple word rules (proposed), or something smarter.
- Nothing has been tried on a real iPhone.
