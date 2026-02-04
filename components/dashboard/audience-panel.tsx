"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useAudienceInsights } from "@/hooks/use-instagram-data";
import { cn } from "@/lib/utils";
import { Users, Heart, UserCircle, MapPin } from "lucide-react";

const genderColors: Record<string, string> = {
  Female: "bg-ig-pink",
  Male: "bg-chart-3",
  Other: "bg-ig-yellow",
};

const genderIconColors: Record<string, string> = {
  Female: "text-ig-pink",
  Male: "text-chart-3",
  Other: "text-ig-yellow",
};

export function AudiencePanel() {
  const { insights, isLoading } = useAudienceInsights();

  if (isLoading) {
    return (
      <Card className="bg-card border-border">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-3 w-52" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Skeleton className="h-4 w-28" />
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between">
                  <Skeleton className="h-3 w-12" />
                  <Skeleton className="h-3 w-8" />
                </div>
                <Skeleton className="h-2 w-full" />
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <Skeleton className="h-4 w-24" />
            <div className="flex flex-wrap gap-2">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-7 w-24 rounded-full" />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!insights) return null;

  const { ageGroups, interests, genderData, topLocations } = insights;

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Users className="h-4 w-4 text-primary" />
          </div>
          <div>
            <CardTitle className="text-foreground">Audience Preferences</CardTitle>
            <CardDescription>Demographic and interest breakdown</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Age Distribution */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <UserCircle className="h-4 w-4 text-muted-foreground" />
            Age Distribution
          </h3>
          <div className="space-y-2.5">
            {ageGroups.map((group) => (
              <div key={group.range} className="group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{group.range}</span>
                  <span className="text-xs font-medium text-foreground">{group.percentage}%</span>
                </div>
                <Progress
                  value={group.percentage}
                  className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-ig-pink [&>div]:to-ig-orange"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <Heart className="h-4 w-4 text-muted-foreground" />
            Top Interests
          </h3>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <div
                key={interest.name}
                className="group relative px-3 py-1.5 rounded-full bg-secondary border border-border text-xs text-foreground hover:border-primary/30 transition-colors cursor-default"
              >
                <span>{interest.name}</span>
                <span className="ml-1.5 text-primary font-medium">{interest.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gender Split */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3">Gender Split</h3>
          <div className="flex h-3 rounded-full overflow-hidden mb-3">
            {genderData.map((gender) => (
              <div
                key={gender.gender}
                className={cn("transition-all", genderColors[gender.gender])}
                style={{ width: `${gender.percentage}%` }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between">
            {genderData.map((gender) => (
              <div key={gender.gender} className="flex items-center gap-1.5">
                <div className={cn("h-2.5 w-2.5 rounded-full", genderColors[gender.gender])} />
                <span className="text-xs text-muted-foreground">{gender.gender}</span>
                <span className={cn("text-xs font-medium", genderIconColors[gender.gender])}>
                  {gender.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Locations */}
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            Top Locations
          </h3>
          <div className="space-y-2">
            {topLocations.slice(0, 3).map((loc, index) => (
              <div key={loc.location} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground w-4">{index + 1}.</span>
                  <span className="text-sm text-foreground">{loc.location}</span>
                </div>
                <span className="text-xs font-medium text-primary">{loc.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
