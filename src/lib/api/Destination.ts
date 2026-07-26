"use server";
import { DestinationFilterParams, PaginatedDestinations, Destination } from "@/types";
import { publicFetch } from "../core/server";

export async function fetchDestinations(
    filters: DestinationFilterParams
): Promise<PaginatedDestinations> {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.continent) params.set("continent", filters.continent);
    if (filters.categories?.length) params.set("categories", filters.categories.join(","));
    if (filters.budgetLevel?.length) params.set("budgetLevel", filters.budgetLevel.join(","));
    if (filters.minRating) params.set("minRating", String(filters.minRating));
    if (filters.minDuration) params.set("minDuration", String(filters.minDuration));
    if (filters.maxDuration) params.set("maxDuration", String(filters.maxDuration));
    if (filters.activityLevel?.length) params.set("activityLevel", filters.activityLevel.join(","));
    if (filters.bestFor?.length) params.set("bestFor", filters.bestFor.join(","));
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    if (filters.page) params.set("page", String(filters.page));
    if (filters.limit) params.set("limit", String(filters.limit));

    const queryString = params.toString();
    return publicFetch(`/api/destinations${queryString ? `?${queryString}` : ""}`);
}

export async function fetchDestinationById(id: string): Promise<Destination> {
    return publicFetch(`/api/destinations/${id}`);
}