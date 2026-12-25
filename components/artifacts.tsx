import Image from "next/image";
import type {
  Chapter,
  Interview,
  Testimonial,
  ProductDecision,
  FeaturePriority,
  RoadmapItem,
  ProductMetric,
} from "../content/types";
import { BeforeAfterSlider, DocumentPreview } from "./controls";
export function InterviewCard({ title, notes }: Interview) {
  return (
    <details>
      <summary>{title}</summary>
      <p>{notes}</p>
    </details>
  );
}
export function FeedbackCard({ quote, attribution }: Testimonial) {
  return (
    <blockquote>
      {quote}
      <cite>{attribution}</cite>
    </blockquote>
  );
}
export function DecisionCard({ title, reasoning }: ProductDecision) {
  return (
    <div className="decision">
      <h3>{title}</h3>
      <p>{reasoning}</p>
    </div>
  );
}
export function PrioritizationMatrix({ items }: { items: FeaturePriority[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Feature</th>
          <th>Priority</th>
          <th>Reason</th>
        </tr>
      </thead>
      <tbody>
        {items.map((x) => (
          <tr key={x.feature}>
            <td>{x.feature}</td>
            <td>{x.priority}</td>
            <td>{x.rationale}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export function Roadmap({ items }: { items: RoadmapItem[] }) {
  return (
    <ol>
      {items.map((x) => (
        <li key={x.description}>
          <b>{x.stage}</b> {x.description}
        </li>
      ))}
    </ol>
  );
}
export function MetricsChart({ items }: { items: ProductMetric[] }) {
  return (
    <div className="metrics">
      {items.map((x) => (
        <div key={x.label}>
          <strong>{x.value}</strong>
          <h3>{x.label}</h3>
          <p>{x.source}</p>
        </div>
      ))}
    </div>
  );
}
export function UserFlowViewer({ steps }: { steps: string[] }) {
  return (
    <ol className="flow">
      {steps.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ol>
  );
}
export function ScreenshotGallery({
  images,
}: {
  images: NonNullable<Chapter["gallery"]>;
}) {
  return (
    <div className="gallery">
      {images.map((image) => (
        <figure key={image.src}>
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.caption}
          />
          <DocumentPreview
            artifact={{
              title: image.caption,
              status: "published",
              kind: "text",
            }}
          >
            <Image
              className="enlarged"
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.caption}
            />
          </DocumentPreview>
        </figure>
      ))}
    </div>
  );
}
export function VideoPlayer({ src, local }: { src: string; local?: string }) {
  return (
    <>
      {local && (
        <video
          className="video"
          controls
          playsInline
          preload="metadata"
          aria-label="Product walkthrough"
          src={local}
        />
      )}
      <a href={src.replace("/preview", "/view")} target="_blank" rel="noopener noreferrer">Watch demo ↗</a>
    </>
  );
}
export function Artifacts({ c }: { c: Chapter }) {
  return (
    <>
      {c.intro && <p>{c.intro}</p>}
      {c.insights?.map((x) => (
        <div className="decision" key={x.observation}>
          <b>{x.observation}</b>
          <p>↳ {x.decision}</p>
        </div>
      ))}
      {c.decisions?.map((x) => (
        <DecisionCard key={x.title} {...x} />
      ))}
      {c.artifacts
        ?.filter((a) => a.status === "published")
        .map((a) => (
          <DocumentPreview key={a.title} artifact={a} />
        ))}
      {c.metrics && <MetricsChart items={c.metrics} />}{" "}
      {c.gallery && <ScreenshotGallery images={c.gallery} />}
      {c.demo && <VideoPlayer src={c.demo} local={c.localVideo} />}{" "}
      {c.flow && <UserFlowViewer steps={c.flow} />}{" "}
      {c.interviews?.map((x) => (
        <InterviewCard key={x.title} {...x} />
      ))}
      {c.feedback?.map((x) => (
        <FeedbackCard key={x.quote} {...x} />
      ))}
      {c.iteration && <BeforeAfterSlider item={c.iteration} />}{" "}
      {c.priorities && <PrioritizationMatrix items={c.priorities} />}{" "}
      {c.roadmap && <Roadmap items={c.roadmap} />}
    </>
  );
}
