// A restaurant review from the only critic who reviews by screaming.
const review: string =
  "Five stars — the open kitchen finally understands me: I screamed through the flambé, the staff applauded the 'ambience,' and nobody once offered to change my battery.";

function assertOneLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.includes("\n")) {
    throw new Error("review must be exactly one non-empty line");
  }
  return trimmed;
}

console.log(assertOneLine(review));
