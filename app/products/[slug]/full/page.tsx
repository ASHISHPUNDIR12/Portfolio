import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../../../content/products";
import { Contents } from "../../../../components/controls";
import { resume } from "../../../../components/portfolio";
import { PortfolioNav } from "../../../../components/portfolio-nav";
import { Artifacts } from "../../../../components/artifacts";
import { ProductArt, ProductTags } from "../../../../components/art";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}
async function product({ params }: Props) {
  const { slug } = await params;
  return products.find((x) => x.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await product(props);
  return {
    title: p.name + " — Ashish Pundir",
    description: p.summary,
    openGraph: {
      title: p.name + " | Product case study",
      description: p.summary,
    },
  };
}
export default async function Study(props: Props) {
  const p = await product(props),
    next = products[(products.indexOf(p) + 1) % products.length];
  const chapters = p.chapters.filter((c) =>
    Object.entries(c).some(
      ([k, v]) =>
        !["id", "title"].includes(k) &&
        (k === "artifacts"
          ? c.artifacts?.some((a) => a.status === "published")
          : Array.isArray(v)
            ? v.length
            : !!v),
    ),
  );
  return (
    <div className="full-study"><PortfolioNav resume={resume} /><main id="main" className="wrap study">
      <Link className="study-back" href="/#work">← All products</Link>
      <section id="overview" className={"cover " + p.slug}>
        <div>
          <small>{p.category}</small>
          <h1>
            {p.name}
            <em>.</em>
          </h1>
          <p className="cover-headline">{p.headline}</p>
          <p>{p.summary}</p>
          <small>Role · Product builder</small>
          {p.skills && <ProductTags tags={p.tags} skills={p.skills} />}
          <div className="actions">
            <a className="btn dark" href={p.live} target="_blank" rel="noopener noreferrer">
              Open live product ↗
            </a>
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
          </div>
        </div>
        <ProductArt slug={p.slug} />
      </section>
      <div className="reader">
        <Contents
          items={[
            { id: "overview", title: "Overview" },
            ...chapters.map(({ id, title }) => ({ id, title })),
          ]}
        />
        <div>
          {chapters.map((c) => (
            <section key={c.id} id={c.id}>
              <h2>{c.title}</h2>
              <Artifacts c={c} />
            </section>
          ))}
        </div>
      </div>
      <Link
        className={"nextProduct " + next.slug}
        href={"/products/" + next.slug + "/full"}>
        <small>NEXT PRODUCT</small>
        <h2>{next.name} →</h2>
        <p>{next.headline}</p>
      </Link>
    </main></div>
  );
}

