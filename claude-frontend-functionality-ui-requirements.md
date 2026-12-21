# LeetCode Pattern Learning Studio

## Frontend Functionality & UI Design Requirements

**Purpose:** Build a complete, polished, interactive DSA learning
application from scratch. This document defines the product behavior,
frontend functionality, and visual design. The attached CSV is the
authoritative source for the problem catalogue and its metadata.

------------------------------------------------------------------------

## 1. Product goal

Create a learning-focused application that helps students understand not
only the final answer to a LeetCode problem, but also:

-   Which problem-solving pattern applies and why.
-   How a brute-force solution works.
-   How an optimized solution improves on it.
-   How the algorithm changes the input or internal data structures step
    by step.
-   How to implement the optimized solution in Java, Python, and
    TypeScript.
-   How to recognize when the same pattern can be used in another
    problem.

The application must teach through interaction. It must not be only a
problem list with code snippets.

## 2. Source data and problem catalogue

Use the attached CSV file as the single source of truth for the initial
catalogue:

`leetcode_147_problems.csv`

The CSV contains **147 problems** and these columns:

  Column         Meaning
  -------------- -----------------------------------------
  `id`           LeetCode problem number
  `pattern`      Pattern/category identifier
  `problem`      Problem title
  `difficulty`   `E` (Easy), `M` (Medium), or `H` (Hard)
  `companies`    Company names separated by `\|`

The supplied file currently contains 17 patterns and 147 rows.
Difficulty distribution is 29 Easy, 98 Medium, and 20 Hard.

### Data rules

1.  Read and use the attached CSV; do not manually recreate the problem
    list.
2.  Preserve every problem ID, title, pattern, difficulty, and company
    association exactly as supplied.
3.  Parse `companies` as a list by splitting on `|`; trim whitespace but
    do not invent or remove company associations.
4.  Convert the difficulty codes for display:
    -   `E` → Easy
    -   `M` → Medium
    -   `H` → Hard
5.  Display human-readable pattern names in the UI while preserving the
    original pattern identifier in data.
6.  Group problems by pattern. Within each group, sort by difficulty
    (Easy, Medium, Hard), then title.
7.  Show the total problem count and progress based on the supplied
    catalogue.
8.  Do not silently omit rows. Validate that all 147 CSV records are
    loaded.
9.  The CSV provides catalogue metadata only. It does **not** provide
    problem statements, examples, constraints, explanations, algorithm
    traces, or source code. Create those learning materials separately
    and verify them for correctness. Never pretend that missing content
    came from the CSV.
10. If learning content for a problem is not yet complete, label it
    clearly as "Content in progress" rather than showing fabricated or
    generic content.

### Pattern groups in the supplied CSV

The pattern identifiers are:

-   `arrays_hashing`
-   `two_pointers`
-   `sliding_window`
-   `stack_monotonic`
-   `binary_search`
-   `linked_list`
-   `trees_dfs_bfs`
-   `tries`
-   `heap_priority_queue`
-   `backtracking`
-   `graphs`
-   `dp_1d`
-   `dp_2d`
-   `greedy`
-   `intervals`
-   `math_geometry`
-   `bit_manipulation`

## 3. Application layout

Design a responsive single-page learning workspace with three main
regions:

1.  **Top header** -- app identity, global progress, and navigation
    controls.
2.  **Left sidebar** -- search, filters, pattern groups, and problem
    navigation.
3.  **Main workspace** -- selected problem, explanations, code, and
    interactive visualization.

On desktop, use a two-column layout: a collapsible sidebar and a
flexible main workspace. The main workspace must expand when the sidebar
is collapsed. On smaller screens, turn the sidebar into a drawer that
can be opened and closed.

The page and sidebar should scroll independently where appropriate. The
footer must never cover content or controls.

## 4. Visual design direction

### Overall style

Use a modern developer-learning interface with a dark navy foundation,
cyan/teal accent, restrained borders, and clear typography. The
interface should feel focused, technical, and calm rather than crowded
or game-like.

Suggested design tokens (adjust where needed for contrast and
consistency):

  Token              Suggested value
  ------------------ -----------------
  Main background    `#0B1120`
  Panel background   `#111A2B`
  Raised surface     `#172338`
  Hover surface      `#1D2B42`
  Border             `#26364D`
  Primary text       `#E6EDF7`
  Secondary text     `#91A1B8`
  Accent             `#22D3C5`
  Easy               Green
  Medium             Amber
  Hard               Red

Use the accent color for active navigation, primary actions, selected
tabs, and key visualization states. Do not use bright colors everywhere.
Difficulty colors should be consistent throughout the app.

### Typography and spacing

-   Use a readable modern sans-serif font for interface text.
-   Use a monospaced font for code and algorithm values.
-   Establish a consistent spacing scale and alignment.
-   Use clear hierarchy for problem title, section headings, labels, and
    helper text.
-   Keep code and visualization areas large enough to be useful.
-   Provide visible hover, focus, active, disabled, and selected states.

### Header

Include:

-   Application name/logo area.
-   Overall solved count, such as `12 / 147 solved`.
-   A compact progress indicator.
-   Sidebar toggle.
-   Optional theme or settings control only if it has a working purpose.

Keep the header compact so it does not consume too much vertical space.

### Left sidebar

Include:

-   Overall progress and solved/total count.
-   Search input.
-   Difficulty filters: All, Easy, Medium, Hard.
-   Company filter populated from the CSV company values.
-   Expandable/collapsible pattern groups.
-   Problem rows showing problem ID, title, difficulty, and solved
    state.
-   Active problem styling.
-   Pattern-level solved/total count where practical.

Sidebar behavior:

-   Sidebar has its own vertical scrolling.
-   Pattern groups can expand and collapse independently.
-   Search should match problem ID, title, pattern name, and company.
-   Filters should combine logically; clearing a filter restores the
    full list.
-   Collapsing the sidebar gives the main workspace the available width.
-   On mobile, the sidebar opens as an overlay/drawer and closes after a
    problem is selected.

### Main workspace

Organize the selected problem into clearly separated sections or tabs:

1.  Problem
2.  Approach
3.  Code
4.  Visualizer

Keep the selected problem title and difficulty visible near the top.
Avoid making users navigate away from the problem to understand its
solution.

## 5. Functional requirements

### FR-01: Problem navigation

-   Load the complete 147-problem catalogue from the attached CSV.
-   Select a problem from the sidebar and display its learning
    workspace.
-   Clearly indicate the selected problem.
-   Provide Previous and Next problem navigation.
-   Preserve the current filters and expanded pattern state when moving
    between problems.
-   Show a useful empty state if no problems match the current search or
    filters.

### FR-02: Search and filters

-   Search by problem ID, title, pattern, or company.
-   Filter by difficulty.
-   Filter by company.
-   Allow filters to be cleared individually and together.
-   Show the number of matching problems.
-   Search and filtering must work together rather than overwrite each
    other.
-   Handle case differences and extra whitespace gracefully.

### FR-03: Problem details

For each completed problem, provide:

-   Problem title and LeetCode ID.
-   Pattern and difficulty.
-   Company tags from the CSV.
-   A concise problem description.
-   Input/output examples with explanations.
-   Constraints.
-   Important observations and edge cases.

Do not invent problem statements or constraints. Verify the details
against the actual problem definition. If a section has not been
authored or verified, show an explicit incomplete state.

### FR-04: Learning approach

Explain the solution in a teaching sequence:

1.  **Understand the problem** -- restate the task in simple language.
2.  **Key observation** -- explain the insight that leads to the
    pattern.
3.  **Brute-force approach** -- describe the straightforward method, its
    logic, and complexity.
4.  **Optimized approach** -- explain the improved algorithm step by
    step and why it works.
5.  **Complexity analysis** -- state time and space complexity, with a
    short justification.
6.  **Common mistakes** -- explain likely edge cases or implementation
    pitfalls.

Use short, understandable explanations. Avoid unexplained jargon. Where
useful, explain why a particular pattern or data structure is
appropriate.

### FR-05: Code examples

Provide the optimized solution in three languages:

-   Java
-   Python
-   TypeScript

Requirements:

-   Language tabs switch the displayed code.
-   Each language has a working Copy button with visible success
    feedback.
-   Code must solve the selected problem, not be generic pseudocode.
-   Keep code formatting and syntax highlighting readable.
-   Include necessary imports and a clear function/class signature
    appropriate to the problem.
-   Use consistent algorithmic logic across all three languages.
-   Explain important lines or sections where it helps learning.
-   Do not show a language tab as complete if its implementation has not
    been verified.

### FR-06: Interactive algorithm visualizer

This is a core feature, not a decorative enhancement.

Every supported problem must have a visualization that represents the
actual algorithm for that problem. The visualization must be driven by
the selected problem's algorithm and input, not by a generic animation
reused across unrelated problems.

#### Input controls

-   Provide an editable sample input for the selected problem.
-   Allow users to restore the default example.
-   Validate input and show helpful errors for invalid values.
-   Where appropriate, allow users to enter custom arrays, strings,
    matrices, trees, graphs, or other required structures.
-   Clearly show the input that the algorithm is currently processing.

#### Step controls

Provide working controls:

-   Play
-   Pause
-   Previous step
-   Next step
-   Reset
-   Playback speed

Also show:

-   Current step number and total steps, when known.
-   A short explanation of what happens in the current step.
-   Current variable values and relevant data-structure contents.
-   The result or output as it develops.

#### Visualization behavior

Use suitable visual representations for the algorithm, for example:

-   Arrays with index labels and highlighted positions.
-   Two pointers and sliding-window boundaries.
-   Hash maps and sets with key/value updates.
-   Stacks and queues with push/pop operations.
-   Linked-list nodes and pointer movement.
-   Trees with traversal order and visited nodes.
-   Graphs with visited/unvisited states and traversal edges.
-   Heaps with tree layout and heap operations.
-   Intervals, matrices, or dynamic-programming tables where
    appropriate.

The visualization must:

1.  Use the actual user-provided input.
2.  Follow the same logical operations as the displayed algorithm.
3.  Update values, pointers, highlights, and data structures accurately
    at each step.
4.  Explain why each operation occurs.
5.  Produce the correct final result.
6.  Support stepping backward and forward deterministically.
7.  Reset completely to the initial state.
8.  Avoid showing visual states that contradict the code or explanation.

A useful implementation approach is to generate a sequence of algorithm
states (a trace) from the input, then render those states. The trace
should be deterministic so Previous, Next, and Reset work reliably.
D3.js or SVG may be used for visual rendering, but the algorithm state
and trace logic must remain separate from the rendering layer.

If a problem does not yet have a correct problem-specific visualizer,
mark it as "Visualizer in progress." Do not display an unrelated
visualization as if it explains that problem.

### FR-07: Solved progress

-   Allow the user to mark a problem as Solved or Unsolved.
-   Show solved status in the problem list and problem workspace.
-   Update overall and per-pattern progress immediately.
-   Persist progress in browser local storage.
-   Preserve progress after refresh.
-   Provide a way to reset progress with a confirmation step.
-   If feasible, provide export/import of progress as a local JSON file.
    This is progress data only; it must not alter the CSV catalogue.

### FR-08: Empty, loading, and incomplete states

Provide clear states for:

-   No search results.
-   Invalid custom input.
-   Missing learning content.
-   Missing code for a language.
-   Visualizer not yet implemented.
-   Unexpected application errors.

Do not use fake progress, placeholder code, or misleading success
messages.

## 6. Responsive behavior

### Desktop

-   Sidebar and main workspace visible side by side.
-   Sidebar can collapse.
-   Code and visualization may appear side by side when there is enough
    width; otherwise stack them.
-   Main content should use available width without making text lines
    excessively long.

### Tablet

-   Sidebar can collapse or become a drawer.
-   Stack dense content areas when needed.
-   Keep controls large enough to use comfortably.

### Mobile

-   Sidebar is a drawer with an obvious open/close control.
-   Main workspace uses a single-column layout.
-   Code blocks scroll horizontally without breaking the page.
-   Visualization scales to the available width.
-   Playback controls remain accessible.
-   Avoid horizontal page overflow.

## 7. Accessibility and usability

-   All interactive controls must be keyboard accessible.
-   Use semantic buttons, inputs, labels, and headings.
-   Provide visible keyboard focus.
-   Do not rely on color alone to communicate difficulty, solved status,
    or visualization state.
-   Maintain sufficient text and control contrast.
-   Provide accessible names for icon-only controls.
-   Respect reduced-motion preferences.
-   Use readable font sizes and adequate click/tap targets.

## 8. Technical expectations

-   Build the application from scratch as a frontend project.
-   Keep it suitable for static hosting and embedding in a Google Sites
    page.
-   Do not require a backend, user account, database, or runtime API for
    core functionality.
-   Use browser local storage for local progress.
-   Keep catalogue data, learning content, algorithm logic, and
    visualization rendering clearly separated.
-   Use modular, maintainable code and consistent naming.
-   Use HTML, CSS, and JavaScript; a frontend framework may be selected
    by the implementer if it materially improves maintainability, but
    the delivered app must remain deployable as a static site.
-   D3.js is optional; SVG, Canvas, or plain DOM are also acceptable
    where they best fit the visualization.
-   Do not make external services mandatory for the application to work.
-   Do not introduce features that require a server unless explicitly
    approved.

## 9. Content quality and correctness

Correctness is more important than the number of problems that appear
finished.

For every problem marked complete:

-   Verify the problem metadata against the CSV.
-   Verify the problem description, examples, and constraints.
-   Verify the optimized algorithm and its complexity.
-   Verify Java, Python, and TypeScript solutions.
-   Test normal cases, edge cases, and relevant boundary cases.
-   Verify that the visualizer follows the same algorithm and produces
    the correct result.
-   Confirm that the visualizer works with custom input, not only the
    default sample.

Keep completion status at the individual problem and feature level. Do
not mark a problem fully complete when one of its required learning
components is missing or unverified.

## 10. Acceptance criteria

The application is acceptable when:

-   [ ] All 147 CSV rows load, with no missing or duplicated problem
    records.
-   [ ] IDs, titles, pattern identifiers, difficulty, and company
    associations match the CSV.
-   [ ] All 17 pattern groups are available in the sidebar.
-   [ ] Search works across ID, title, pattern, and company.
-   [ ] Difficulty and company filters work individually and together.
-   [ ] Sidebar expand/collapse and independent scrolling work.
-   [ ] The main workspace expands when the sidebar is collapsed.
-   [ ] Problem navigation and Previous/Next work.
-   [ ] Problem details clearly distinguish verified content from
    incomplete content.
-   [ ] Approach explanations include brute force, optimization, and
    complexity.
-   [ ] Java, Python, and TypeScript tabs work and show verified
    solutions where marked complete.
-   [ ] Copy buttons copy the correct language's code.
-   [ ] Visualizer controls work and accurately step through the
    selected algorithm.
-   [ ] Custom input is validated and changes the visualization trace.
-   [ ] Solved progress updates immediately and persists after refresh.
-   [ ] The layout works on desktop, tablet, and mobile.
-   [ ] No visible control is inert or misleading.
-   [ ] The application can be deployed as a static site.

## 11. Instructions to the implementation agent

Build the application from scratch using this document and the attached
CSV.

1.  First inspect the CSV structure and validate all 147 rows and 17
    pattern groups.
2.  Design and implement the complete responsive UI described above.
3.  Use the CSV as the authoritative catalogue; do not replace it with a
    manually typed list.
4.  Implement real interactions for navigation, search, filters, code
    tabs, copy, visualizer controls, and solved progress.
5.  Build problem-specific learning content, code, and visualizer
    traces. Do not use generic placeholder content to make the interface
    look complete.
6.  Prioritize a correct, polished end-to-end experience. Clearly label
    any problem or feature that remains incomplete.
7.  Test the application in a browser at desktop and mobile widths. Test
    the controls, custom inputs, persistence, and console errors.
8.  At handoff, report what is complete, what is incomplete, what was
    tested, and how to run and statically deploy the application.

**Do not assume an existing application or codebase. This is a
from-scratch build.**
