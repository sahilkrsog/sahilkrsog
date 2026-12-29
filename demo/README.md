# One question, three readers

A small Node.js example of document search with firm and file permissions. Two fictional firms both have a document numbered `104` called `INV-104.pdf`. A filename alone cannot identify whose invoice to return.

## Try it

Use Node.js 20 or newer. Run these commands in the root of the profile repository. The example uses local fixtures and has no packages, network calls or API keys.

```sh
git clone https://github.com/sahilkrsog/sahilkrsog.git
cd sahilkrsog
node demo/run.mjs
```

| Reader | Query | Expected result |
| --- | --- | --- |
| `cedar` | balance due | Page 2 · ₹18,400 |
| `maple` | balance due | Page 1 · ₹7,250 |
| `reviewer` | balance due | No matching passage |

Try searching for “advance”. Only the Cedar invoice mentions an advance. Then change the query to “design fee” to find the first page of Cedar’s invoice.

```sh
node demo/run.mjs cedar advance
node demo/run.mjs maple advance
node demo/run.mjs cedar "design fee"
node --test demo/search.test.mjs
```

## Why filter before ranking?

If the search picks the top page across both firms first, a tie can put Cedar’s document in Maple’s only result slot. Removing that page afterward leaves Maple with no answer, even though its own invoice matches.

[The search function](./search.mjs) checks firm membership, document permissions and filename before it reads a page. It gives one point for each distinct search term found on a page. The first page wins a tie. A zero score returns no result.

[The tests](./search.test.mjs) reverse the order of the documents, try an unapproved reader and include a document that throws an error if its pages are read. [The fixtures](./fixtures.mjs) contain all the sample data.

## Scope

The reader names are simulated identities. In a real application the server would derive the firm and grants from authenticated access and enforce them in the data store. This example illustrates the retrieval step with keyword matching. It does not authenticate users or call a language model.

[Back to Sahil’s profile](https://github.com/sahilkrsog)
