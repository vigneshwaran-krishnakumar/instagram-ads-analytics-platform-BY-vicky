"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Navbar } from "@/components/dashboard/navbar";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { AdCards } from "@/components/dashboard/ad-cards";
import { AnalyticsCharts } from "@/components/dashboard/analytics-charts";
import { AudiencePanel } from "@/components/dashboard/audience-panel";
import { RecommendationCard } from "@/components/dashboard/recommendation-card";
import { AccountPanel } from "@/components/dashboard/account-panel";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
      />

      {/* Main Content */}
      <div
        className={cn(
          "transition-all duration-300",
          "ml-0 lg:ml-64",
          sidebarCollapsed && "lg:ml-16"
        )}
      >
        {/* Top Navbar */}
        <Navbar />

        {/* Dashboard Content */}
        <main className="p-4 lg:p-6 pt-20 lg:pt-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              {activeSection === "overview" && "Dashboard Overview"}
              {activeSection === "campaigns" && "Campaign Management"}
              {activeSection === "audience" && "Audience Insights"}
              {activeSection === "top-ads" && "Top Performing Ads"}
              {activeSection === "recommendations" && "AI Recommendations"}
              {activeSection === "account" && "Account Settings"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {activeSection === "overview" && "Track your Instagram ad performance at a glance"}
              {activeSection === "campaigns" && "Manage and optimize your active campaigns"}
              {activeSection === "audience" && "Understand your audience demographics and preferences"}
              {activeSection === "top-ads" && "Analyze your best performing advertisements"}
              {activeSection === "recommendations" && "Get AI-powered suggestions to improve your campaigns"}
              {activeSection === "account" && "Manage your account and Instagram connection"}
            </p>
          </div>

          {/* Content based on active section */}
          {activeSection === "overview" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <StatsCards />

              {/* Charts */}
              <AnalyticsCharts />

              {/* Bottom Section: Ads + Audience */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <AdCards />
                </div>
                <div>
                  <AudiencePanel />
                </div>
              </div>

              {/* Recommendation */}
              <RecommendationCard />
            </div>
          )}

          {activeSection === "campaigns" && (
            <div className="space-y-6">
              <StatsCards />
              <AdCards />
            </div>
          )}

          {activeSection === "audience" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AudiencePanel />
              <AnalyticsCharts />
            </div>
          )}

          {activeSection === "top-ads" && (
            <div className="space-y-6">
              <AdCards />
              <AnalyticsCharts />
            </div>
          )}

          {activeSection === "recommendations" && (
            <div className="space-y-6">
              <RecommendationCard />
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <AnalyticsCharts />
                </div>
                <div>
                  <AudiencePanel />
                </div>
              </div>
            </div>
          )}

          {activeSection === "account" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AccountPanel />
              <div className="space-y-6">
                <StatsCards />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
