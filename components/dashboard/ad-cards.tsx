"use client";

import { Eye, MousePointerClick, Trophy, Play, TrendingUp, Sparkles, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdsWithMetrics } from "@/hooks/use-instagram-data";
import { cn } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  Fashion: "bg-pink-500/20 text-pink-400",
  Technology: "bg-blue-500/20 text-blue-400",
  Travel: "bg-emerald-500/20 text-emerald-400",
  Food: "bg-orange-500/20 text-orange-400",
  Health: "bg-purple-500/20 text-purple-400",
};

const categoryGradients: Record<string, string> = {
  Fashion: "from-pink-600/30 to-purple-600/30",
  Technology: "from-blue-600/30 to-cyan-600/30",
  Travel: "from-emerald-600/30 to-teal-600/30",
  Food: "from-orange-600/30 to-red-600/30",
  Health: "from-purple-600/30 to-pink-600/30",
};

const badgeConfig = {
  "best-performer": {
    icon: Trophy,
    label: "Best Performer",
    className: "bg-primary text-primary-foreground",
  },
  "trending": {
    icon: TrendingUp,
    label: "Trending",
    className: "bg-chart-4/20 text-chart-4",
  },
  "high-roi": {
    icon: DollarSign,
    label: "High ROI",
    className: "bg-green-500/20 text-green-400",
  },
  "recommended": {
    icon: Sparkles,
    label: "Recommended",
    className: "bg-accent/20 text-accent",
  },
};

export function AdCards() {
  const { ads, isLoading } = useAdsWithMetrics();

  if (isLoading) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <Skeleton className="h-6 w-52 mb-2" />
              <Skeleton className="h-4 w-72" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="rounded-xl border border-border overflow-hidden">
                <Skeleton className="aspect-square" />
                <div className="p-3 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-3/4" />
                  <Skeleton className="h-2 w-full" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const bestAd = ads?.find(ad => ad.badges.includes("best-performer"));

  return (
    <Card className="bg-card border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Ad Performance Comparison</h2>
            <p className="text-sm text-muted-foreground">Compare engagement across all active campaigns</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          {ads?.map((ad) => {
            const isBest = ad.badges.includes("best-performer");
            const primaryBadge = ad.badges[0];
            
            return (
              <div
                key={ad.id}
                className={cn(
                  "group relative rounded-xl overflow-hidden border transition-all duration-300",
                  isBest
                    ? "border-primary ring-1 ring-primary/20"
                    : "border-border hover:border-primary/30"
                )}
              >
                {/* Badges Stack */}
                <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
                  {ad.badges.slice(0, 2).map((badge) => {
                    const config = badgeConfig[badge];
                    if (!config) return null;
                    const Icon = config.icon;
                    return (
                      <Badge key={badge} className={cn("gap-1 shadow-lg text-xs", config.className)}>
                        <Icon className="h-3 w-3" />
                        {config.label}
                      </Badge>
                    );
                  })}
                </div>

                {/* Ad Image Placeholder */}
                <div
                  className={cn(
                    "relative aspect-square bg-gradient-to-br",
                    categoryGradients[ad.category]
                  )}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-foreground/60">
                      <div className="p-3 rounded-full bg-foreground/10 backdrop-blur-sm group-hover:scale-110 transition-transform">
                        <Play className="h-6 w-6" />
                      </div>
                    </div>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute bottom-2 right-2">
                    <Badge className={cn("text-xs", categoryColors[ad.category])}>
                      {ad.category}
                    </Badge>
                  </div>
                </div>

                {/* Ad Info */}
                <div className="p-3 bg-card">
                  <h3 className="font-medium text-foreground text-sm mb-2 truncate">
                    {ad.name}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      <span>{(ad.views / 1000).toFixed(1)}K</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MousePointerClick className="h-3 w-3" />
                      <span>{(ad.clicks / 1000).toFixed(1)}K</span>
                    </div>
                  </div>

                  {/* Engagement Progress */}
                  <div className="relative">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Engagement</span>
                      <span className={cn(
                        "text-xs font-semibold",
                        isBest ? "text-primary" : "text-foreground"
                      )}>
                        {ad.engagement}%
                      </span>
                    </div>
                    <Progress
                      value={ad.engagement * 10}
                      className={cn(
                        "h-1.5",
                        isBest ? "[&>div]:bg-primary" : "[&>div]:bg-chart-2"
                      )}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
