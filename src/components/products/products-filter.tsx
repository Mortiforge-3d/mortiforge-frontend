
import Link from "next/link";
import { Container } from "../layout/container";

type Category = {
  id: string;
  name: string;
  slug: string;
};

type ProductsFilterProps = {
  categories: Category[];
  selectedCategory: string;
  search: string;
};

export function ProductsFilter({
  categories,
  selectedCategory,
  search,
}: ProductsFilterProps) {
  function getHref(category: string) {
    const params = new URLSearchParams();

    if (category) params.set("category", category);
    if (search) params.set("search", search);

    const query = params.toString();
    return query ? `/products?${query}` : "/products";
  }

  return (
    <Container>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href={getHref("")}
          className={`rounded-full border px-6 py-3 text-sm uppercase tracking-wide transition-all duration-300 ${
            !selectedCategory
              ? "border-primary bg-primary/10 text-primary"
              : "border-border text-muted-foreground hover:border-primary hover:text-primary"
          }`}
        >
          All
        </Link>

        {categories.map((category) => {
          const isActive = selectedCategory === category.slug;

          return (
            <Link
              key={category.id}
              href={getHref(category.slug)}
              className={`rounded-full border px-6 py-3 text-sm uppercase tracking-wide transition-all duration-300 ${
                isActive
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {category.name}
            </Link>
          );
        })}
      </div>
    </Container>
  );
}