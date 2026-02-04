"use client";

import { Eye, MousePointerClick, TrendingUp, Award, ArrowUpRight, Target, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCampaignStats } from "@/hooks/use-instagram-data";
import { cn } from "@/lib/utils";

interface StatConfig {
  key: string;
  title: string;
  getValue: (stats: any) => string;
  getChange: (stats: any) => string;
  icon: any;
  gradient: string;
}

const statConfigs: StatConfig[] = [
  {
    key: "views",
    title: "Total Views",
    getValue: (stats) => stats?.totalViews?.toLocaleString() ?? "0",
    getChange: (stats) => `+${stats?.viewsGrowth ?? 0}%`,
    icon: Eye,
    gradient: "from-ig-pink to-ig-orange",
  },
  {
    key: "clicks",
    title: "Total Clicks",
    getValue: (stats) => stats?.totalClicks?.toLocaleString() ?? "0",
    getChange: (stats) => `+${stats?.clicksGrowth ?? 0}%`,
    icon: MousePointerClick,
    gradient: "from-ig-orange to-ig-yellow",
  },
  {
    key: "engagement",
    title: "Engagement Rate",
    getValue: (stats) => `${stats?.engagementRate ?? 0}%`,
    getChange: (stats) => `+${stats?.engagementGrowth ?? 0}%`,
    icon: TrendingUp,
    gradient: "from-chart-3 to-chart-4",
  },
  {
    key: "performance",
    title: "Top Ad Performance",
    getValue: (stats) => `${stats?.topPerformance ?? 0}%`,
    getChange: () => "Best",
    icon: Award,
    gradient: "from-ig-purple to-ig-pink",
  },
];

export function StatsCards() {
  const { stats, isLoading } = useCampaignStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="border-border/50 bg-card/50">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-7 w-28" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <Skeleton className="h-11 w-11 rounded-xl" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statConfigs.map((config) => {
        const Icon = config.icon;
        return (
          <Card
            key={config.key}
            className="group relative overflow-hidden bg-card border-border hover:border-primary/30 transition-all duration-300"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {config.title}
                  </span>
                  <span className="text-2xl font-bold text-foreground">
                    {config.getValue(stats)}
                  </span>
                  <div className="flex items-center gap-1 text-chart-4">
                    <ArrowUpRight className="h-3 w-3" />
                    <span className="text-xs font-medium">{config.getChange(stats)}</span>
                  </div>
                </div>
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br",
                    config.gradient
                  )}
                >
                  <Icon className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>
              {/* Subtle gradient overlay on hover */}
              <div
                className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br",
                  config.gradient
                )}
              />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
