export function extractASIN(url: string) {
  const match = url.match(/\/dp\/([A-Z0-9]{10})/);

  return match ? match[1] : null;
}