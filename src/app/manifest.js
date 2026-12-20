import { profile } from "./data/profile";

export default function manifest() {
  return {
    name: `${profile.name} — Applied AI Engineer`,
    short_name: "M. Yasir Ismail",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d12",
    theme_color: "#0b0d12",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
