import { DEFAULT_WIDTH, DEFAULT_HEIGHT } from "../Constants";

/**
 * Resizes a Picsum image URL by replacing its width and height
 * with the default values defined in `Constants`.
 * @param {string} uri - The original Picsum image URL (must include `/id/{id}/{width}/{height}`).
 * @returns {string} A new Picsum image URL with the default width and height applied.
 */
export const resizeImage = (uri: string): string => {
  const match = uri.match(/(https:\/\/picsum\.photos\/id\/\d+)\/\d+\/\d+/);
  if (!match) return uri; // fallback if URL doesn't match expected pattern

  const baseUrl = match[1];
  return `${baseUrl}/${DEFAULT_WIDTH}/${DEFAULT_HEIGHT}`;
};
