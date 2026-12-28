import { getWriter, SignIn } from "../../staff";
import { mainCategories } from "../data";
import { ProductEditor } from "../ProductEditor";

export const metadata = { title: "منتجات نقي الرابية" };
export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const { payload, user, signedIn, canDelete } = await getWriter();
  if (!user) return <SignIn signedIn={signedIn} what="products" />;
  return <ProductEditor product={null} categories={await mainCategories(payload)} canDelete={Boolean(canDelete)} />;
}
