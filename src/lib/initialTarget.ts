import { SERVICES_PATH } from "./router";

/** Section asked for by the link that opened the site, such as /servicios/paginas-web#planes. */
let target: string | null = null;

/** Service pages only: the home scenes are built to be entered from the top. */
export function captureInitialTarget() {
  const { hash, pathname } = window.location;
  if (pathname.startsWith(`${SERVICES_PATH}/`) && /^#[a-z][\w-]*$/i.test(hash)) target = hash;
  return target;
}

export const initialTarget = () => target;
