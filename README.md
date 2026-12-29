![Sahil Kumar — Backend engineering and applied AI](./assets/profile.svg)

[LinkedIn](https://www.linkedin.com/in/sahilkumarofficial/) &nbsp;·&nbsp; [Run the search demo](https://github.com/sahilkrsog/sahilkrsog/tree/main/demo) &nbsp;·&nbsp; [All repositories](https://github.com/sahilkrsog?tab=repositories)

At **Bynd AI**, I built a retrieval-augmented generation (RAG) pipeline and a PDF viewer for financial researchers. They could ask a question across several filings, then click a citation to see the highlighted passage in a 500-page report.

Now I’m building **Orvanta** with Java and Spring Boot to help Indian chartered accountants manage client documents. Here’s a small example of how I approach file permissions.

## One question, three readers

Two fictional firms upload `INV-104.pdf`. Each reader searches for **“balance due”**. Open a result to see which page they get.

<details>
<summary><strong>Cedar · Accountant</strong></summary>

> **₹18,400** &nbsp; · &nbsp; INV-104.pdf, page 2<br>
> Advance received ₹5,600. Balance due ₹18,400.

Page 1 mentions when payment is due. Page 2 matches both search terms and gives the remaining amount.

</details>

<details>
<summary><strong>Maple · Accountant</strong></summary>

> **₹7,250** &nbsp; · &nbsp; INV-104.pdf, page 1<br>
> Hosting fee ₹7,250. Balance due ₹7,250.

Both firms use the same filename and document ID. The search checks the firm first, so Cedar’s invoice never enters Maple’s results.

</details>

<details>
<summary><strong>Cedar · Reviewer without invoice access</strong></summary>

> No matching passage.

The reviewer belongs to Cedar but doesn’t have permission to read this invoice. A restricted document and a missing document give the same response.

</details>

[Read the search function](https://github.com/sahilkrsog/sahilkrsog/blob/main/demo/search.mjs) · [See the tests](https://github.com/sahilkrsog/sahilkrsog/blob/main/demo/search.test.mjs) · [Try a different query](https://github.com/sahilkrsog/sahilkrsog/tree/main/demo#try-it)

## Selected code

| Project | Where to start |
| --- | --- |
| [Grocery inventory](https://github.com/sahilkrsog/Grocery-inventory-management) | Follow an item from the [React client](https://github.com/sahilkrsog/Grocery-inventory-management/blob/main/client/src/App.js) through [Express](https://github.com/sahilkrsog/Grocery-inventory-management/blob/main/server/src/routes/addItem.js) to [MongoDB](https://github.com/sahilkrsog/Grocery-inventory-management/blob/main/server/src/persistence/mongodb.js). |
| [Banking services](https://github.com/sahilkrsog/banking-microservices-system) | Explore the [shared API response](https://github.com/sahilkrsog/banking-microservices-system/blob/master/common-lib/src/main/java/com/banking/common/dto/ApiResponse.java) and [domain exception](https://github.com/sahilkrsog/banking-microservices-system/blob/master/common-lib/src/main/java/com/banking/common/exception/InsufficientFundsException.java) in this Java 21 project in progress. |
| [YourShop](https://github.com/sahilkrsog/yourShop-e-commerce--frontend) | See how a [product card](https://github.com/sahilkrsog/yourShop-e-commerce--frontend/blob/main/pages/components/ProductItem.js) links to a [dynamic product page](https://github.com/sahilkrsog/yourShop-e-commerce--frontend/blob/main/pages/product/%5Bslug%5D.js) in Next.js. |

**My usual stack** &nbsp; TypeScript, Node.js, NestJS, PostgreSQL, Redis, React and Azure.
