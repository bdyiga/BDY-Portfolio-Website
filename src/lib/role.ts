import { profile } from '../data/portfolio'

/**
 * What the site says he is looking for. By default, the full list from the resume
 * (`profile.availability`). A link with `?role=pm` (or swe, ai, sales, solutions,
 * consulting) narrows the title card, the one-page view and the panels to that one
 * role, for an application to a specific job. The Coach always answers with the full list.
 */
type RoleKey = keyof typeof profile.openTo

const asked = typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('role')
const key: RoleKey | null = asked && asked in profile.openTo ? (asked as RoleKey) : null

/** The one role a link asked for, or null when the site shows them all. */
export const leadRole: string | null = key ? profile.openTo[key] : null

/** "Graduating May 2027. Seeking full-time Product Management roles." with a role; the full list without. */
export const seeking = leadRole ? `${profile.graduation} Seeking full-time ${leadRole} roles.` : profile.availability
