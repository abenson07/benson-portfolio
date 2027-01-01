import Image from "next/image";

import type { StoryBlock } from "@/content/story-pages";

/** Tiles of the collage, [x, y, width, height] on a 1728×981 canvas. */
const COLLAGE_TILES = [
  [-75, 0, 252, 374],
  [-75, 464, 236, 238],
  [211, 98, 347, 618],
  [184, 773, 360, 208],
  [593, 36, 292, 394],
  [606, 462, 277, 424],
  [929, 295, 229, 208],
  [1201, 48, 328, 495],
  [1575, 260, 252, 374],
] as const;

export function StoryBlockView({ block }: { block: StoryBlock }) {
  return (
    <section className={`story-block story-block--${block.type} story-block--${block.tone}`}>
      <BlockBody block={block} />
    </section>
  );
}

function Copy({ title, body }: { title: string; body: string }) {
  return (
    <div className="story-copy">
      <h2 className="story-copy__title">{title}</h2>
      <p className="story-copy__body">{body}</p>
    </div>
  );
}

function BlockBody({ block }: { block: StoryBlock }) {
  switch (block.type) {
    case "framed":
      return (
        <>
          <div className="story-framed__photo">
            {block.image ? (
              <Image src={block.image} alt="" fill sizes="(max-width: 960px) 80vw, 34vw" />
            ) : null}
          </div>
          <div className="story-aside">
            <Copy title={block.title} body={block.body} />
          </div>
        </>
      );
    case "columns":
      return block.columns.map((column, index) => (
        <div key={index} className="story-columns__column">
          {column.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ));
    case "spread":
      return (
        <>
          <h2 className="story-spread__headline">
            {block.headline.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <Image
            className="story-spread__image"
            src={block.image}
            alt=""
            width={900}
            height={1372}
            sizes="(max-width: 960px) 90vw, 52vw"
          />
          <div className="story-aside">
            <Copy title={block.title} body={block.body} />
          </div>
        </>
      );
    case "centered":
      return <Copy title={block.title} body={block.body} />;
    case "collage":
      return (
        <div className="story-collage">
          {COLLAGE_TILES.map(([x, y, width, height], index) => (
            <div
              key={index}
              className="story-collage__tile"
              style={{
                left: `${(x / 1728) * 100}%`,
                top: `${(y / 981) * 100}%`,
                width: `${(width / 1728) * 100}%`,
                height: `${(height / 981) * 100}%`,
              }}
            >
              {block.images?.[index] ? (
                <Image src={block.images[index]} alt="" fill sizes="25vw" />
              ) : null}
            </div>
          ))}
          {block.kicker ? (
            <p className="story-collage__note story-collage__note--kicker">{block.kicker}</p>
          ) : null}
          <h2 className="story-collage__headline">{block.headline}</h2>
          {block.note ? (
            <p className="story-collage__note story-collage__note--stat">{block.note}</p>
          ) : null}
        </div>
      );
  }
}
