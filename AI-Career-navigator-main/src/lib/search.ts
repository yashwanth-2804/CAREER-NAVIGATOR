// types
export type QAItem = { q: string; a: string };

// normalize string (lowercase, remove special chars, collapse spaces)
function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Jaccard similarity between two strings
function jaccard(a: string, b: string): number {
  const A = new Set(normalize(a).split(" "));
  const B = new Set(normalize(b).split(" "));
  if (A.size === 0 || B.size === 0) return 0; // safer edge case handling

  let inter = 0;
  for (const t of A) if (B.has(t)) inter++;

  const uni = A.size + B.size - inter;
  return uni === 0 ? 0 : inter / uni;
}

// find best match from dataset (original function)
export function bestMatch(
  message: string,
  data: QAItem[]
): { item: QAItem; score: number } | null {
  const msg = normalize(message);
  let best: { item: QAItem; score: number } | null = null;

  for (const item of data) {
    const score = jaccard(msg, item.q);
    if (!best || score > best.score) {
      best = { item, score };
    }
  }

  return best;
}

// NEW: Enhanced matching with better text understanding
export async function betterMatch(
  message: string,
  data: QAItem[]
): Promise<{ item: QAItem; score: number } | null> {
  try {
    // Use string-similarity for better text matching
    const stringSimilarity = await import('string-similarity');
    const questions = data.map(item => item.q);
    
    const matches = stringSimilarity.findBestMatch(message, questions);
    const bestMatch = matches.bestMatch;
    
    if (bestMatch.rating > 0.3) {
      const bestItem = data.find(item => item.q === bestMatch.target);
      if (bestItem) {
        return { item: bestItem, score: bestMatch.rating };
      }
    }
  } catch (error) {
    console.error("Enhanced matching failed, using fallback:", error);
  }
  
  // Fallback to original Jaccard similarity
  return bestMatch(message, data);
}