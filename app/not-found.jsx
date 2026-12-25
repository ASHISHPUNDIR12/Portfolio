import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap study" id="main">
      <h1>Page unavailable</h1>
      <p>This address doesn’t match a page in the notebook.</p>
      <Link className="btn" href="/#work">
        <span aria-hidden="true">←</span> Back to products
      </Link>
    </main>
  );
}
