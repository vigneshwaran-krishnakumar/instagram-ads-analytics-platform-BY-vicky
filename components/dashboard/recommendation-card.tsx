"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useRecommendations } from "@/hooks/use-instagram-data";
import { Sparkles, Check, ArrowRight, Zap, TrendingUp, Target, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const impactColors = {
  high: "bg-green-500/20 text-green-400 border-green-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  low: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

export function RecommendationCard() {
  const { recommendations, isLoading } = useRecommendations();

  if (isLoading) {
    return (
      <Card className="relative overflow-hidden bg-card border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-ig-orange/10" />
        <CardContent className="relative p-6">
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </div>
              <Skeleton className="h-20 w-full rounded-xl" />
              <div className="flex gap-2">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-28" />
              </div>
            </div>
            <div className="lg:w-80">
              <Skeleton className="h-40 w-full rounded-xl" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!recommendations) return null;

  const { recommendedAd, reasons, actionItems } = recommendations;

  return (
    <Card className="relative overflow-hidden bg-card border-border">
      {/* Gradient background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-ig-orange/10" />
      
      <CardContent className="relative p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Left: Recommendation Header */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-ig-orange">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Smart Recommendation</h3>
                <p className="text-xs text-muted-foreground">AI-powered insights</p>
              </div>
            </div>

            <div className="bg-secondary/50 rounded-xl p-4 border border-border mb-4">
              <p className="text-sm text-foreground leading-relaxed">
                Based on audience engagement analysis,{" "}
                <span className="font-semibold text-primary">
                  Ad #{recommendedAd.id} ({recommendedAd.name})
                </span>{" "}
                is recommended for promotion to maximize your campaign ROI.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {recommendedAd.badges.map((badge) => (
                  <Badge 
                    key={badge}
                    variant="secondary"
                    className="text-xs capitalize"
                  >
                    {badge.replace("-", " ")}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Action Items */}
            <div className="space-y-2 mb-4">
              <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Recommended Actions
              </h4>
              <div className="grid gap-2">
                {actionItems.slice(0, 2).map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/30 border border-border"
                  >
                    <Badge 
                      variant="outline" 
                      className={cn("text-xs capitalize", impactColors[item.impact])}
                    >
                      {item.impact}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button className="bg-gradient-to-r from-primary to-ig-orange text-primary-foreground hover:opacity-90 transition-opacity">
                <Zap className="h-4 w-4 mr-2" />
                Boost This Ad
              </Button>
              <Button variant="outline" className="border-border text-foreground hover:bg-secondary bg-transparent">
                View All Actions
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Right: Reasons */}
          <div className="lg:w-80 bg-secondary/30 rounded-xl p-4 border border-border">
            <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <Check className="h-4 w-4 text-chart-4" />
              Why this ad?
            </h4>
            <ul className="space-y-2.5">
              {reasons.map((reason, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            {/* Performance Preview */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Estimated uplift
                </span>
                <span className="font-semibold text-chart-4">+15-25%</span>
              </div>
              <div className="flex items-center justify-between text-xs mt-2">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Time to results
                </span>
                <span className="font-medium text-foreground">3-5 days</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
