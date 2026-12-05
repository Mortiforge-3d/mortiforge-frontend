
import Link from "next/link";
import { Container } from "../layout/container";

type PaginationProps = {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  category: string;
  search: string;
};

export function Pagination({
  pagination,
  category,
  search,
}: PaginationProps) {
  const { page, totalPages, total } = pagination;

  if (totalPages <= 1) return null;

  function getHref(targetPage: number) {
    const params = new URLSearchParams();

    params.set("page", String(targetPage));

    if (category) params.set("category", category);
    if (search) params.set("search", search);

    return `/products?${params.toString()}`;
  }

  return (
    <Container>
      <div className="mb-20 mt-20 flex items-center justify-center gap-6 body-font">
        {page > 1 ? (
          <Link
            href={getHref(page - 1)}
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            ← Previous
          </Link>
        ) : (
          <span className="text-muted-foreground/40">← Previous</span>
        )}

        <span className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </span>

        {page < totalPages ? (
          <Link
            href={getHref(page + 1)}
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Next →
          </Link>
        ) : (
          <span className="text-muted-foreground/40">Next →</span>
        )}
      </div>

      <p className="mb-12 text-center text-xs text-muted-foreground">
        {total} products found
      </p>
    </Container>
  );
}