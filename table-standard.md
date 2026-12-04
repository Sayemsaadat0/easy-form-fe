# Table Standard

How every data table in Easy Form should look and behave. Rules are drawn from the shadcn/ui `Table` primitive and Ant Design's `Table`, then adapted to our palette (no borders, white / gray / ink, lime accent). Each rule is tagged **[must]**, **[should]** or **[could]**.

Audit of the current tables: see section 9.

---

## 1. Structure and semantics

| Rule | Level | Source |
| --- | --- | --- |
| Use a real `<table>` with `<thead>`, `<tbody>`, `<th scope="col">`. | must | shadcn, AntD |
| Give every table a `<caption>` (can be `sr-only`). | must | shadcn |
| Wrap the table in a horizontal scroll container (`overflow-x-auto`); never let the page scroll sideways. | must | shadcn, AntD `scroll.x` |
| Interactive header cells (sort) are `<button>` inside `<th>` with `aria-sort`. | must | AntD |
| Row actions are real buttons or links with an `aria-label` that names the row. | must | — |
| Build tables from one shared primitive (`Table`, `TableHeader`, `TableRow`, `TableHead`, `TableCell`), not copy-pasted classes. | should | shadcn |

## 2. Spacing and size

Reference values: shadcn header `h-10`, cell `p-2`; AntD "middle" cell `12px 8px`, "small" `8px`, "large" `16px`.

| Token | Value | Notes |
| --- | --- | --- |
| Header height | 40px (`h-10`) | text `text-xs`, `font-medium`, muted color |
| Cell padding | `px-4 py-2.5` (compact) or `px-4 py-3` (default) | one value per table, never mixed |
| Row height, single-line | 44–48px | |
| Row height, two-line (avatar + email) | 56px | acceptable only when the second line adds information |
| Body text | 13–14px | headers 12px |
| First and last cell | same horizontal padding as the rest | the container supplies outer gutter |
| Toolbar to table gap | 0 (toolbar lives in the same surface) | AntD puts filters above, in the same card |
| Footer padding | `px-4 py-3` | |

All cells in one column share the same alignment and padding as their header, so the left edge of the label and the left edge of the content line up.

## 3. Alignment

- Text, dates, status: **left**, header left.
- **Numbers and money: right-aligned, header right-aligned too**, with `tabular-nums` so digits stack. [AntD docs: "numbers should be right aligned"] **[must]**
- Row action column: **right**, fixed width, header right-aligned. **[must]**
- Never right-align the cell but left-align the header (or the reverse).
- Selection checkbox column: fixed `w-10`, no label (or `sr-only` "Select all").

## 4. Visual style (minimal)

- No cell borders, no zebra stripes. **[must]**
- Header: a light tint (`bg-secondary/60`) or no background; the header never competes with the first row. **[must]**
- Row separation: one hairline between rows, or a gap with row cards. Pick one per table. **[must]**
- Hover: a faint row tint (`hover:bg-muted/50`) that does not move layout. shadcn and AntD both ship it. **[should]**
- Selected row: `bg-muted`. **[should]**
- Status and priority use `Pill` with only our tones (lime, neutral, ink). Color is never the only signal: the label is always written out. **[must]**
- Truncate long text with `truncate` plus a `title` or tooltip; never wrap a row to three lines. **[should]**
- Cursor: pointer only on elements that act. **[must]**

## 5. Behaviour

| Behaviour | Rule | Level |
| --- | --- | --- |
| Sticky header | `sticky top-0` inside a scroll area when the table can exceed one screen. | should |
| Fixed action column | Sticky right column needs the **same sticky + background on its `<th>`**, or the header drifts away from the cells on horizontal scroll. | must |
| Sorting | Click toggles asc, desc, none; arrow icon shows state; `aria-sort` set. | should |
| Filtering | Filters live in the toolbar, never inside the header. Show active filters and a clear affordance. Tab counts follow filters. | must |
| Search | Debounced if remote; clears with `Escape`; resets to page 1. | should |
| Selection | Row checkbox plus page-level select-all; bulk actions appear in the toolbar on selection. | could |
| Loading | Skeleton rows with the same height as real rows. No layout jump. | must |
| Empty | One short message, why it is empty, and the action to fix it (for example "Clear filters"). | must |
| Error | Inline message with retry. | should |

## 6. Pagination (AntD pattern)

- Default page size **10**; options 10 / 25 / 50. **[should]**
- Show **total** ("Showing 1–10 of 87"). **[must]**
- Previous / next plus numbered pages with ellipses beyond 7. **[must]**
- Current page uses `aria-current="page"`; disabled arrows are `disabled`. **[must]**
- Filter, search or page-size change returns to page 1. **[must]**
- Footer is part of the table surface, separated by space or one hairline. **[should]**
- Hide pagination when everything fits one page and no size choice is needed. **[could]**

## 7. Responsive

- Below `md`, the table scrolls horizontally inside its container. **[must]**
- Keep identity (first column) and actions reachable: first column sticky left or actions sticky right. **[should]**
- Cards-per-row fallback for 2 or 3 column tables on mobile. **[could]**
- Toolbar wraps: search full width, filters below. **[must]**

## 8. Accessibility

- Visible focus ring on every interactive element in the table. **[must]**
- Keyboard: Tab reaches the row action; menus open with Enter or Space and close with Escape. **[must]**
- Tabs used as filters: `role="tablist"` needs `role="tabpanel"` linked by `aria-controls`, and arrow-key navigation; otherwise use toggle buttons with `aria-pressed`. **[must]**
- Live region announces result counts after filtering (`aria-live="polite"`). **[should]**
- Contrast of muted text on white at least 4.5:1. **[must]**

---

## 9. Audit of our tables

Measured in the browser at 1440px on `/dashboard/users` and `/dashboard/support`.

Legend: ✅ meets, ⚠️ partly, ❌ misses.

### Structure and semantics

| Rule | Users | Support | Notes |
| --- | --- | --- | --- |
| Real table, `scope="col"`, caption | ✅ | ✅ | |
| Scroll container, no page overflow | ✅ | ✅ | No horizontal page scroll |
| Row actions are labelled buttons | ✅ | n/a | "Actions for {name}" |
| Shared table primitive | ❌ | ❌ | Classes are duplicated between `UsersTable.tsx` and `TicketsTable.tsx` |

### Spacing and size

| Rule | Users | Support | Notes |
| --- | --- | --- | --- |
| Header height 40px | ⚠️ 36px | ⚠️ 36px | 4px under the standard |
| Cell padding consistent | ✅ `10px 16px` | ⚠️ `12px 16px` | Two different values across tables |
| Row height | ⚠️ 56–57px | ✅ 49px | Users rows are two-line, so within the 56px rule |
| Body 13px, header 12px | ✅ | ✅ | |
| Toolbar inside the surface | ✅ | n/a | Support has no toolbar |

### Alignment

| Rule | Users | Support | Notes |
| --- | --- | --- | --- |
| Header and cell share alignment | ✅ | ✅ | Left edges verified identical in all 7 columns |
| **Numbers right-aligned** | ❌ | ❌ | Forms and Responses are left-aligned. We changed this last round because the header and cell looked misaligned. The standard fix is to right-align **both** header and cell, not left-align both |
| Action column right | ✅ | n/a | The "…" button sits about 12px inside the header's right edge because the button is 32px wide and the icon is centred |

### Visual style

| Rule | Users | Support | Notes |
| --- | --- | --- | --- |
| No cell borders, no zebra | ✅ | ✅ | |
| Light header tint | ✅ | ✅ | |
| Hairline row separation | ✅ | ✅ | `divide-secondary` |
| Row hover | ❌ | ❌ | Removed on request. shadcn and AntD both include it |
| Selected row state | ❌ | ❌ | No selection |
| Pills use our tones | ✅ | ✅ | Labels always written |
| Truncation with tooltip | ⚠️ | ❌ | Users truncates name and email without `title`; Support wraps long subjects |

### Behaviour

| Rule | Users | Support | Notes |
| --- | --- | --- | --- |
| Sticky header | ❌ | ❌ | `position: static` |
| Sticky action column also sticks its `<th>` | ❌ | n/a | Cell sticks, header does not, so they separate on horizontal scroll |
| Sorting | ❌ | ❌ | No sortable columns |
| Filters in the toolbar, with a clear affordance | ✅ | n/a | Date range has ✕; search and plan have no "clear all" |
| Tab counts follow filters | ✅ | n/a | |
| Loading skeleton | ❌ | ❌ | Static sample data, nothing to load yet |
| Empty state | ⚠️ | ❌ | Users shows "No users match your filters." with no clear-filters action; Support has none |
| Selection and bulk actions | ❌ | ❌ | Optional |

### Pagination

| Rule | Users | Support | Notes |
| --- | --- | --- | --- |
| Total shown | ✅ | ❌ | Support has no pagination |
| Prev / next, numbers, ellipsis | ✅ | ❌ | |
| Page size options | ⚠️ | ❌ | 5 / 10 / 25, default 5. Standard default is 10 |
| Reset to page 1 on filter change | ✅ | n/a | |
| `aria-current`, disabled arrows | ✅ | n/a | |

### Responsive and accessibility

| Rule | Users | Support | Notes |
| --- | --- | --- | --- |
| Horizontal scroll inside container | ✅ | ✅ | `min-w-176` |
| Identity or actions stay reachable | ⚠️ | ❌ | Users has a sticky action cell; Support has none |
| Visible focus ring | ✅ | n/a | |
| Tabs pattern | ❌ | n/a | `role="tab"` buttons with no `tabpanel`, no arrow-key movement |
| Live region for result count | ✅ | n/a | |
| Dropdown keyboard and Escape | ✅ | n/a | Radix |

### Summary

- **Meets:** semantics, no-border minimal look, hairline separation, pills, filters, pagination mechanics, focus, menu keyboard support.
- **Fix first:** (1) right-align numeric columns, header and cell together; (2) extract one shared `Table` primitive and use it in both tables; (3) restore a faint row hover or confirm we want none; (4) sticky `<th>` for the action column; (5) header height 40px and one cell padding value.
- **Then:** empty state with a clear-filters action, `title` on truncated text, Support gets search and pagination through the shared primitive, page-size default 10, tabs become `aria-pressed` toggles or get panels.
- **Later, when the backend exists:** loading skeletons, sorting, selection and bulk actions.

Two decisions are yours: row hover (you asked to remove it, the standard keeps it) and numeric alignment (standard is right-aligned header and cell; we currently left-align both).
