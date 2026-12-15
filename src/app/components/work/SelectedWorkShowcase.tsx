import Image from "next/image";
import Link from "next/link";

import { SHOWCASE_ITEMS, type ShowcaseItem } from "../../data/work";

function WorkCardThumb({ item }: { item: ShowcaseItem }) {
  if (item.mediaKind === "logo") {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-border px-6 py-8">
        <Image
          src={item.image}
          alt=""
          width={200}
          height={64}
          className="h-auto max-h-14 w-auto max-w-[85%] object-contain"
          sizes="(max-width: 1024px) 45vw, 220px"
        />
      </div>
    );
  }

  if (item.mediaKind === "appIcon") {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-border px-6 py-8">
        <Image
          src={item.image}
          alt=""
          width={112}
          height={112}
          className="h-24 w-24 rounded-2xl object-cover"
          sizes="96px"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
      <Image
        src={item.image}
        alt=""
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
    </div>
  );
}

function WorkCardBody({ item }: { item: ShowcaseItem }) {
  return (
    <div className="flex flex-1 flex-col p-4">
      <h3 className="text-base font-medium leading-snug">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
    </div>
  );
}

function WorkCard({ item }: { item: ShowcaseItem }) {
  const inner = (
    <article className="flex h-full flex-col overflow-hidden border border-border bg-card">
      <WorkCardThumb item={item} />
      <WorkCardBody item={item} />
    </article>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full no-underline"
        aria-label={item.title}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={item.href} className="block h-full no-underline">
      {inner}
    </Link>
  );
}

export default function SelectedWorkShowcase() {
  return (
    <ul className="grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {SHOWCASE_ITEMS.map((item) => (
        <li key={item.id} className="min-h-full">
          <WorkCard item={item} />
        </li>
      ))}
    </ul>
  );
}