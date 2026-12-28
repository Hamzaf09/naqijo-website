import { notFound } from "next/navigation";
import { contentToBlocks } from "@/lib/article-blocks";
import { mapMedia } from "@/lib/payload/map";
import { ArticleEditor } from "../ArticleEditor";
import { getWriter, SignIn } from "../staff";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { payload, user, signedIn, canDelete } = await getWriter();
  if (!user) return <SignIn signedIn={signedIn} />;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const doc = await payload.findByID({
    collection: "posts", id, locale: "ar", draft: true, depth: 1, disableErrors: true, user, overrideAccess: false,
  });
  if (!doc) notFound();
  const cover = mapMedia(doc.coverImage);

  return (
    <ArticleEditor
      canDelete={Boolean(canDelete)}
      article={{
        id,
        title: doc.title ?? "",
        excerpt: doc.excerpt ?? "",
        author: doc.author === "team" ? "team" : "founder",
        cover: cover && typeof doc.coverImage === "object" && doc.coverImage
          ? { id: Number(doc.coverImage.id), url: cover.src }
          : null,
        blocks: contentToBlocks(doc.content),
        published: doc._status === "published",
        path: `/ar/${doc.kind === "guide" ? "guides" : "blog"}/${doc.slug}`,
      }}
    />
  );
}
