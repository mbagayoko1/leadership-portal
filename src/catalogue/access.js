// Who can open which course. Admins decide account by account (the "Full
// course access" switch in Users). Admins and mentors always have full
// access. Accounts created before the catalogue existed have no setting and
// keep full access; new self-registered accounts start with free courses and
// previews only.
//
// This is an access rule in the browser, not a protection: the course
// content ships with the site. Real enforcement needs the server-side
// entitlements described in prompts/online-courses.md.
import { FREE, COURSES } from "./config.js";

export const hasFullAccess = u => !!u && (u.role === "admin" || u.role === "mentor" || u.fullAccess !== false);
export const isPaid = id => COURSES.includes(id) && !FREE.includes(id);
export const canOpen = (id, u) => !isPaid(id) || hasFullAccess(u);
