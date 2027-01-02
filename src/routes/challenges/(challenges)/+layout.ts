import { challenges } from "#lib/challenges.ts";
import { findBySlug } from "#lib/slug.ts";

import type { LayoutLoad } from "./$types";

export const prerender = true;

export const load: LayoutLoad = ({ url }) => {
    return { challenges, challenge: findBySlug(challenges, url, "Challenge") };
};
