// Exact token matching keeps the example reproducible. The access check is
// independent of the scorer, so it would also apply to a semantic search.
function words(text) {
  return new Set(text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
}

/**
 * Return the best matching page or null. The caller supplies a trusted
 * principal. Document IDs are local to each firm in this example.
 * @param {{firm: string, grants: string[]}} principal
 * @param {{firm: string, id: string, filename: string, pages: string[]}[]} documents
 * @param {string} filename
 * @param {string} query
 */
export function bestPage(principal, documents, filename, query) {
  if (!principal?.firm || !Array.isArray(principal.grants)) return null;
  const terms = words(query);
  if (!terms.size) return null;
  const allowed = new Set(principal.grants);
  let best = null;
  let bestScore = 0;

  for (const doc of documents) {
    if (doc.firm !== principal.firm || !allowed.has(doc.id)) continue;
    if (doc.filename !== filename) continue;

    for (const [index, passage] of doc.pages.entries()) {
      const tokens = words(passage);
      let score = 0;
      for (const term of terms) {
        if (tokens.has(term)) score++;
      }
      // Strict comparison keeps the earliest page on a tie.
      if (score > bestScore) {
        bestScore = score;
        best = { documentId: doc.id, filename, page: index + 1, passage };
      }
    }
  }
  return best;
}
