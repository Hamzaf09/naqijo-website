import { ArticleEditor } from "../ArticleEditor";
import { getWriter, SignIn } from "../staff";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const { user, signedIn, canDelete } = await getWriter();
  return user ? <ArticleEditor article={null} canDelete={Boolean(canDelete)} /> : <SignIn signedIn={signedIn} />;
}
