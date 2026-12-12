// The score in scripts/christmas-music.py numbers pieces in catalogue order.
export function musicUrl(index) {
  if (!Number.isInteger(index) || index < 0 || index >= 30) {
    throw new RangeError("Unknown Christmas lesson index");
  }
  return `/christmas/music/${String(index + 1).padStart(2, "0")}.mp3`;
}
