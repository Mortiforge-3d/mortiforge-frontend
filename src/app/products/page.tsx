import {
  ProductsHero,
  ProductsFilter,
  ProductsGrid,
  Pagination,
} from "../../components/products";

import {
  getProducts,
  getPublicCategories,
} from "../../lib/products";

type ProductsPageProps = {
  searchParams: Promise<{
    page?: string;
    category?: string;
    search?: string;
  }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;

  const page = Math.max(1, Number(params.page) || 1);
  const category = params.category || "";
  const search = params.search || "";

  const [categories, result] = await Promise.all([
    getPublicCategories(),
    getProducts({
      page,
      limit: 12,
      category: category || undefined,
      search: search || undefined,
    }),
  ]);

  return (
    <>
      <ProductsHero search={search} category={category} />

      <ProductsFilter
        categories={categories}
        selectedCategory={category}
        search={search}
      />

      <ProductsGrid products={result.products} />

      <Pagination
  pagination={result.pagination}
  category={category}
  search={search}
/>
    </>
  );
}