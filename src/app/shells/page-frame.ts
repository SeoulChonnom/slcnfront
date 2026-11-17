import { matchPath } from 'react-router-dom';
import { MAIN_ROUTE_PATTERNS } from '@/app/router/route-constants';

/**
 * The three desktop page frames (DESIGN.md section 5, The Page Frame Rule).
 * A route gets exactly one, by template type; the widths live in tokens.css
 * and the rule set that applies them in components-pc.css. There is no way to
 * ask for a fourth width.
 */
export type PageFrame = 'shell' | 'standard' | 'text';

const INSPECTION = `${MAIN_ROUTE_PATTERNS.root}/inspection`;

// First match wins, so literal segments precede the `:param` routes they
// would otherwise be swallowed by.
const FRAME_ROUTES: ReadonlyArray<readonly [PageFrame, string]> = [
  // Forms, wizards and error pages.
  ['text', MAIN_ROUTE_PATTERNS.travelRegister],
  ['text', MAIN_ROUTE_PATTERNS.travelEdit],
  ['text', MAIN_ROUTE_PATTERNS.tripRegister],
  ['text', `${INSPECTION}/register`],
  ['text', `${INSPECTION}/:areaId/visit/:visitId/edit`],
  ['text', `${INSPECTION}/:areaId/visit/:visitId/property/:propertyId/edit`],
  ['text', MAIN_ROUTE_PATTERNS.notFound],
  // Lists, catalogs, the calendar and the home timeline.
  ['shell', MAIN_ROUTE_PATTERNS.root],
  ['shell', MAIN_ROUTE_PATTERNS.travelList],
  ['shell', MAIN_ROUTE_PATTERNS.tripList],
  ['shell', MAIN_ROUTE_PATTERNS.calendarMonth],
  ['shell', MAIN_ROUTE_PATTERNS.calendarWeek],
  ['shell', MAIN_ROUTE_PATTERNS.shoesCatalog],
  ['shell', INSPECTION],
  // Detail and reading pages, and admin tables.
  ['standard', `${INSPECTION}/questions`],
  ['standard', `${INSPECTION}/:areaId`],
  ['standard', `${INSPECTION}/:areaId/property/:propertyId`],
  ['standard', MAIN_ROUTE_PATTERNS.travelDetail],
  ['standard', MAIN_ROUTE_PATTERNS.tripDetail],
  ['standard', MAIN_ROUTE_PATTERNS.shoeDetail],
];

/**
 * Frame for a desktop pathname. The house finder is the one page whose <main>
 * is left unframed: its section dividers, data-asof strip and sticky bar are
 * full-bleed, which a framed <main> would cut. It still sits on the shell
 * frame (house.css sizes `.house-wrap` from the frame tokens), so it returns
 * `null`. An
 * unknown path is redirected to the 404 page, so it takes that page's frame.
 */
export function resolvePageFrame(pathname: string): PageFrame | null {
  if (matchPath({ path: MAIN_ROUTE_PATTERNS.house }, pathname)) {
    return null;
  }

  for (const [frame, path] of FRAME_ROUTES) {
    if (matchPath({ path }, pathname)) {
      return frame;
    }
  }

  return 'text';
}
