import { ArticleEditor } from "../ArticleEditor";
import { getWriter, SignIn } from "../staff";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const { user, signedIn } = await getWriter();
  return user ? <ArticleEditor article={null} canDelete={false} /> : <SignIn signedIn={signedIn} />;
}
