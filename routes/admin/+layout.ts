import { getToken } from "$lib/auth";
import { redirect } from "@sveltejs/kit";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = () => {
  if (!getToken()) {
    throw redirect(302, "/login");
  }
  return {};
};
