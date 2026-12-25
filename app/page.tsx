import Link from "next/link";
import { products } from "../content/products";
import { Notebook, ProductArt, ProductTags } from "../components/art";
import { Copy } from "../components/controls";

const email = "pundirashish154@gmail.com";

const education = [
  {
    qualification: "B.Tech in Computer Science and Engineering",
    institution: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    years: "2025 – 2028",
    status: "Currently pursuing",
  },
  {
    qualification: "Diploma in Computer Science",
    years: "2023 – 2025",
    status: "Completed",
  },
];

const experiences = [
  {
    company: "Sony India",
    role: "Operations Intern",
    period: "Feb 2026 – Aug 2026",
    description:
      "I worked with customers over email to understand what was going wrong. I guided them through technical fixes when I could and escalated more complex issues to the appropriate team.",
  },
];

function Experience() {
  return (
    <section className="wrap experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">
        Professional <em>experience.</em>
      </h2>
      <ol className="timeline">
        {experiences.map(({ company, role, period, description }) => (
          <li key={company + role + period}>
            <small>{period}</small>
            <h3>{company}</h3>
            <strong>{role}</strong>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero wrap">
          <div>
            <div className="hello">
              <span>✳</span> Hey, I’m Ashish!
            </div>
            <h1>
              I find problems.
              <br />I talk to people.
              <br />I <em className="marker">build products.</em>
            </h1>
            <p>
              I’m Ashish, a product builder with a technical background and a
              curiosity for how people think, behave, and solve everyday
              problems. I enjoy turning real-world challenges into simple,
              thoughtful products, taking ownership from discovery to launch and
              learning from what happens next.
            </p>
            <div className="actions">
              <a className="btn dark" href="#work">
                Explore my work ↓
              </a>
              <a target="_blank" className="textLink" href="/resume/ashish-pundir.pdf">
                View resume →
              </a>
            </div>
          </div>
          <Notebook />
        </section>
        <section className="wrap work" id="work">
          <div className="sectionHead">
            <h2>
              Things I’ve <em>built.</em>
            </h2>
            <span>From first conversations to working products. ⤵</span>
          </div>
          {products.map((p) => (
            <article className={"showcase " + p.slug} key={p.slug}>
              <div className="productCopy">
                <small>{p.category}</small>
                <h3>
                  {p.name}
                  <span>.</span>
                </h3>
                <h4>{p.headline}</h4>
                <p>{p.summary}</p>
                {p.slug === "kirkit" && (
                  <ul className="facts">
                    <li>
                      <strong>20</strong> people interviewed
                    </li>
                    <li>
                      <strong>10+</strong> local teams
                    </li>
                  </ul>
                )}
                <ProductTags tags={p.tags} skills={p.skills} />
                <div className="actions">
                  <Link className="btn dark" href={"/products/" + p.slug}>
                    Explore case study →
                  </Link>
                  <a
                    className="textLink"
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live website ↗
                  </a>
                </div>
              </div>
              <ProductArt slug={p.slug} />
            </article>
          ))}
        </section>
        <section className="wrap process">
          <h2>
            How I approach <em>a problem.</em>
          </h2>
          <ol>
            {[
              [
                "Research",
                "Map the journey. Find friction with evidence, not opinions.",
                "research",
              ],
              [
                "Decide",
                "Frame the trade-off. Choose X over Y with a reason attached.",
                "decisions",
              ],
              [
                "Ship",
                "Build or spec it end-to-end. Live beats slideware.",
                "experience",
              ],
              [
                "Measure",
                "Define success metrics before launch, not after.",
                "reflection",
              ],
            ].map(([title, description, id], index) => (
              <li key={id}>
                <Link href={"/products/kirkit#" + id}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </Link>
              </li>
            ))}
          </ol>
        </section>
        <section className="wrap about" id="about">
          <h2>
            A little more
            <br />
            <em>about me.</em>
          </h2>
          <p>
            I’m Ashish, a product builder with a technical background. I like
            getting close enough to a problem to see the small details, like
            what happens when a cricket scorer needs to undo the last ball.
            Building Kirkit and SetMeow lets me follow those questions from an
            idea to a working product.
          </p>
        </section>
        <Experience />
        <section className="wrap education">
          <h2>Education</h2>
          <ol>
            {education.map(({ qualification, institution, years, status }) => (
              <li key={qualification}>
                <h3>{qualification}</h3>
                {institution && <p>{institution}</p>}
                <p>
                  {years} · {status}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <footer className="site-footer" id="contact">
        <div className="wrap">
          <div className="footer-contact">
            <h2>
              Let’s build something <em>useful.</em>
            </h2>
            <div className="footer-email">
              <a href={`mailto:${email}`}>
                {email} <span aria-hidden="true">→</span>
              </a>
              <Copy email={email} />
            </div>
          </div>
          <div className="footer-details">
            <p>
              <strong>Ashish Pundir</strong>
              <span>Product builder</span>
            </p>
            <ul className="footer-links" aria-label="Profiles and résumé">
              <li>
                <a
                  href="https://www.linkedin.com/in/ashish-pundir-9208662a1/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ASHISHPUNDIR12"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a target="_blank" href="/resume/ashish-pundir.pdf">
                  Résumé <span aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
