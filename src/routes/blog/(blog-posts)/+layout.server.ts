import { posts } from "#lib/posts.ts";
import { findBySlug } from "#lib/slug.ts";

import type { LayoutServerLoad } from "./$types";

export const prerender = true;

export const load: LayoutServerLoad = ({ url }) => {
    return { posts, post: findBySlug(posts, url, "Post") };
};
