import lzString from "lz-string"

export function encodeMarkdown(md: string): string {
  return lzString.compressToEncodedURIComponent(md)
}

export function decodeMarkdown(encoded: string): string {
  return lzString.decompressFromEncodedURIComponent(encoded) ?? ""
}
