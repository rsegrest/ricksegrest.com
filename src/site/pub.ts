/** A path to a file in /public, respecting Vite’s base URL. Production serves from "/"; the LAN preview builds with
    --base /site/ so it can sit beside the comps on the Samba preview server. Use this for any public asset in code. */
export const pub = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, "");
