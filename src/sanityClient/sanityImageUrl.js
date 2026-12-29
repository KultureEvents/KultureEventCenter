import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./sanity";

const builder = createImageUrlBuilder(client);

export function urlForImage(source) {
  return builder?.image(source).auto("format").fit("max");
}
