/**
 * Temple listing/search page with keyword search, structured filters,
 * and pagination.
 */

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchBar } from "@/components/common/SearchBar";
import { FilterPanel } from "@/components/common/FilterPanel";
import { TempleGrid } from "@/components/temple/TempleGrid";
import { Pagination } from "@/components/common/Pagination";
import { Spinner } from "@/components/ui/Spinner";
import { useTempleSearch } from "@/hooks/queries/useTemples";
import { useDebounce } from "@/hooks/useDebounce";
import type { TempleSearchParams } from "@/types/temple";

export default function TempleList() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<TempleSearchParams>({
    keyword: searchParams.get("keyword") ?? undefined,
    status: "verified",
    page: 1,
    page_size: 12,
  });

  const debouncedKeyword = useDebounce(filters.keyword, 400);
  const { data, isLoading } = useTempleSearch({ ...filters, keyword: debouncedKeyword });

  useEffect(() => {
    const keywordFromUrl = searchParams.get("keyword");
    if (keywordFromUrl) {
      setFilters((prev) => ({ ...prev, keyword: keywordFromUrl, page: 1 }));
    }
  }, [searchParams]);

  const totalPages = data?.meta.total_pages ?? 1;

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Explore Temples
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {data ? `${data.meta.total} temples found` : "Search verified temples across India"}
        </p>
      </div>

      <div className="mb-6">
        <SearchBar
          size="lg"
          placeholder="Search by name, city, or state..."
          onSearch={(value) => setFilters((prev) => ({ ...prev, keyword: value, page: 1 }))}
        />
      </div>

      <div className="mb-8 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
        <FilterPanel
          filters={filters}
          onChange={(next) => setFilters({ ...next, page: 1 })}
          onReset={() => setFilters({ status: "verified", page: 1, page_size: 12 })}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : (
        <>
          <TempleGrid temples={data?.items ?? []} />
          <div className="mt-10">
            <Pagination
              page={filters.page ?? 1}
              totalPages={totalPages}
              onPageChange={(page) => setFilters((prev) => ({ ...prev, page }))}
            />
          </div>
        </>
      )}
    </div>
  );
}
