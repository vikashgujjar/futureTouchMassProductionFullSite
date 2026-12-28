import Link from "next/link";

/** The marketplace's own small badge on a website preview: back to the gallery, or to the landing page version. */
export function PreviewPill({ slug, category }: { slug: string; category: string }) {
  return (
    <nav aria-label="Website preview" className="kit-pill">
      <Link href="/">Gallery</Link>
      <Link href={`/categories/${category}`} data-wide>
        More like this
      </Link>
      <Link href={`/templates/${slug}`} data-strong>
        Landing page
      </Link>
    </nav>
  );
}
