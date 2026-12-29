import { card } from "@/lib/card";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, a blog by ${site.author}`;
const Image = () => card(site.line, "shops");
export default Image;
