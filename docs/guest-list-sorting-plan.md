# Guest list sorting — implementation plan

Sorting for the Guests list view (`/guests`), across all sortable data types: text, date,
count and currency.

## 1. Data model

`src/lib/types.ts`

```ts
export interface Guest {
  // ...existing fields
  lastVisitAt: string; // ISO date, e.g. "2026-03-12"
}
```

`lastVisitAt` is new. Today the only sortable fields are text (`name`) and numbers
(`visits`, `totalSpend`, `comps`), so there is no date to sort by — and "when was this
guest last in" is the field a host actually reaches for. Stored as an ISO string so it
stays serialisable and comparable lexicographically as well as via `Date`.

Backfill all eight guests in `src/lib/data.ts` with dates consistent with their visit
counts (frequent guests recent, `New` guests further out or very recent first visit).

### Sort descriptor

New file `src/lib/sorting.ts`:

```ts
export type SortDirection = "asc" | "desc";

export type GuestSortField =
  | "name"
  | "lastVisitAt"
  | "visits"
  | "totalSpend"
  | "comps";

export type GuestSortValueType = "text" | "date" | "number" | "currency";

export interface GuestSortOption {
  field: GuestSortField;
  label: string;              // "Spend"
  type: GuestSortValueType;   // drives icon + direction wording
  defaultDirection: SortDirection;
  ascLabel: string;           // "Low to high" / "A to Z" / "Oldest first"
  descLabel: string;          // "High to low" / "Z to A" / "Newest first"
}

export const GUEST_SORT_OPTIONS: GuestSortOption[] = [...];
```

Per-type defaults, because the useful direction differs by type:

| Field       | Type     | Default | asc label     | desc label    |
| ----------- | -------- | ------- | ------------- | ------------- |
| name        | text     | asc     | A to Z        | Z to A        |
| lastVisitAt | date     | desc    | Oldest first  | Newest first  |
| visits      | number   | desc    | Low to high   | High to low   |
| totalSpend  | currency | desc    | Low to high   | High to low   |
| comps       | number   | desc    | Low to high   | High to low   |

### Comparator

```ts
export function compareGuests(
  a: Guest,
  b: Guest,
  field: GuestSortField,
  direction: SortDirection
): number;
```

- text → `Intl.Collator(undefined, { sensitivity: "base", numeric: true }).compare`,
  not `localeCompare` per call (one collator instance, correct for accented names).
- date → `Date.parse` difference; missing dates sort last regardless of direction.
- number / currency → numeric difference.
- Stable tiebreak on `name` ascending, then `id`, so equal values never reshuffle
  between renders.

`sortGuests(guests, field, direction)` returns a new array (never mutate the module-level
`guests` export — it is shared with the home page and guest profiles).

## 2. Page state

`src/app/guests/page.tsx`

```ts
const [sortField, setSortField] = useState<GuestSortField>("name");
const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
```

Two handlers:

- `handleSortFieldChange(field)` — switching field resets direction to that field's
  `defaultDirection`. Picking "Spend" should mean highest spenders first without a second
  click; keeping a stale `asc` from a name sort would surface the cheapest guests.
- `toggleSortDirection()` — flips the current direction only.

Compose into the existing memo chain after filtering:

```ts
const sortedGuests = useMemo(
  () => sortGuests(filteredGuests, sortField, sortDirection),
  [filteredGuests, sortField, sortDirection]
);
```

Render `sortedGuests` in both branches. Sorting applies to gallery view too — a sort that
silently stops working when you switch to cards is a bug, not a scope boundary. The list
view gets the full control; gallery reuses the same state.

Persist `sortField` / `sortDirection` in `sessionStorage` (or URL search params, if we
want shareable "top spenders" links) so the choice survives navigating into a guest
profile and back. Recommend URL params: `?sort=totalSpend&dir=desc`.

## 3. Presentation

`src/components/GuestListRow.tsx`

- Add a **Last visit** column after Comps, using the existing caption label +
  `text-data-h-4` value pattern. Format with a shared
  `formatLastVisit(iso)` helper → `"Mar 12"`, or `"Today"` / `"Yesterday"` for recency.
- Accept an optional `activeSortField` prop so the sorted metric can be emphasised in
  each row (used by the column-highlight design direction; harmless for the others).

New `src/components/GuestSortControl.tsx` — owns the whole sort affordance so the page
stays declarative and the design direction can be swapped without touching page logic:

```tsx
interface GuestSortControlProps {
  field: GuestSortField;
  direction: SortDirection;
  onFieldChange(field: GuestSortField): void;
  onDirectionToggle(): void;
}
```

Built from existing primitives: `DropdownMenu` (already used in `GuestListRow`) or
`Select` for the field, `IconButton` for the direction flip, `Badge` if we go with the
chip direction. No new dependencies.

Type icons, one per data type, from `@subframe/core`: `FeatherType` (text),
`FeatherCalendar` (date), `FeatherHash` (number), `FeatherDollarSign` (currency).

## 4. Accessibility

- Column-header direction: each header is a `<button>` inside a `role="columnheader"`,
  carrying `aria-sort="ascending" | "descending" | "none"`.
- Control direction: the dropdown gets an accessible name ("Sort guests by"), the
  direction toggle an `aria-pressed` plus a label that states the resulting order
  ("Sort high to low"), not just an arrow glyph.
- Announce the result with a visually-hidden `aria-live="polite"` region:
  "Sorted by spend, high to low. 8 guests."
- Full keyboard reachability — the sort control sits in tab order between the search
  field and the view toggle.

## 5. Empty / edge states

- Empty result set: the existing "No guests found" card renders unchanged; the sort
  control stays visible and enabled so the user can recover without clearing it.
- Single guest: control stays enabled, no special casing.
- Guests missing `lastVisitAt` (future real data): sort last, render `—` in the column.

## 6. Sequencing

1. `lastVisitAt` on the type + data backfill, `formatLastVisit` helper.
2. `src/lib/sorting.ts` with options table and comparator.
3. Last-visit column in `GuestListRow`.
4. Page state + `sortedGuests` memo, wired to a plain temporary control.
5. `GuestSortControl` in the chosen visual direction, plus a11y and URL persistence.

Steps 1–4 are independent of which design direction wins; only step 5 depends on it.
