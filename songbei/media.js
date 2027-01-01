// The portable edition stores data URLs in inert script elements. Resolve them
// on first use by the normal loaders, without intercepting fetch or Audio.
export function mediaURL(path) {
  return globalThis.document?.getElementById?.('media:' + path)?.textContent ?? path
}
