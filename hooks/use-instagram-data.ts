"use client";

import useSWR from "swr";
import {
  fetchAdsWithMetrics,
  fetchCampaignStats,
  fetchViewsOverTime,
  fetchAudienceInsights,
  fetchRecommendations,
  type AdWithMetrics,
  type CampaignStats,
  type AudienceInsights,
} from "@/lib/instagram-api";
import type { ViewData } from "@/lib/mock-data";

// SWR fetcher wrapper
const fetcher = (fetchFn: () => Promise<any>) => fetchFn();

export function useAdsWithMetrics() {
  const { data, error, isLoading, mutate } = useSWR(
    "ads-with-metrics",
    () => fetcher(fetchAdsWithMetrics),
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000,
    }
  );

  return {
    ads: data,
    isLoading,
    isError: error,
    refresh: mutate,
  };
}

export function useCampaignStats() {
  const { data, error, isLoading, mutate } = useSWR(
    "campaign-stats",
    () => fetcher(fetchCampaignStats),
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000,
    }
  );

  return {
    stats: data,
    isLoading,
    isError: error,
    refresh: mutate,
  };
}

export function useViewsOverTime() {
  const { data, error, isLoading, mutate } = useSWR(
    "views-over-time",
    () => fetcher(fetchViewsOverTime),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    viewsData: data,
    isLoading,
    isError: error,
    refresh: mutate,
  };
}

export function useAudienceInsights() {
  const { data, error, isLoading, mutate } = useSWR(
    "audience-insights",
    () => fetcher(fetchAudienceInsights),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    insights: data,
    isLoading,
    isError: error,
    refresh: mutate,
  };
}

export function useRecommendations() {
  const { data, error, isLoading, mutate } = useSWR(
    "recommendations",
    () => fetcher(fetchRecommendations),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    recommendations: data,
    isLoading,
    isError: error,
    refresh: mutate,
  };
}

// Refresh all data
export function useRefreshAllData() {
  const { refresh: refreshAds } = useAdsWithMetrics();
  const { refresh: refreshStats } = useCampaignStats();
  const { refresh: refreshViews } = useViewsOverTime();
  const { refresh: refreshAudience } = useAudienceInsights();
  const { refresh: refreshRecs } = useRecommendations();

  return async () => {
    await Promise.all([
      refreshAds(),
      refreshStats(),
      refreshViews(),
      refreshAudience(),
      refreshRecs(),
    ]);
  };
}
