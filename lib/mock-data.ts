// Mock data for Instagram Ads Analytics Dashboard

export interface Ad {
  id: number;
  name: string;
  image: string;
  views: number;
  clicks: number;
  engagement: number;
  category: string;
}

export interface ViewData {
  date: string;
  views: number;
  clicks: number;
}

export interface AgeGroup {
  range: string;
  percentage: number;
}

export interface Interest {
  name: string;
  percentage: number;
}

export interface GenderData {
  gender: string;
  percentage: number;
}

export const ads: Ad[] = [
  {
    id: 1,
    name: "Summer Collection",
    image: "/ads/fashion-1.jpg",
    views: 125400,
    clicks: 8420,
    engagement: 6.7,
    category: "Fashion"
  },
  {
    id: 2,
    name: "Tech Gadgets Pro",
    image: "/ads/tech-1.jpg",
    views: 189200,
    clicks: 15680,
    engagement: 8.3,
    category: "Technology"
  },
  {
    id: 3,
    name: "Travel Adventures",
    image: "/ads/travel-1.jpg",
    views: 98700,
    clicks: 5230,
    engagement: 5.3,
    category: "Travel"
  },
  {
    id: 4,
    name: "Gourmet Delights",
    image: "/ads/food-1.jpg",
    views: 156800,
    clicks: 9850,
    engagement: 6.3,
    category: "Food"
  },
  {
    id: 5,
    name: "Fitness Goals",
    image: "/ads/fitness-1.jpg",
    views: 112300,
    clicks: 7890,
    engagement: 7.0,
    category: "Health"
  }
];

export const viewsOverTime: ViewData[] = [
  { date: "Jan 1", views: 12500, clicks: 890 },
  { date: "Jan 8", views: 18200, clicks: 1240 },
  { date: "Jan 15", views: 15800, clicks: 1120 },
  { date: "Jan 22", views: 22400, clicks: 1680 },
  { date: "Jan 29", views: 28900, clicks: 2150 },
  { date: "Feb 5", views: 25600, clicks: 1920 },
  { date: "Feb 12", views: 31200, clicks: 2480 },
  { date: "Feb 19", views: 35800, clicks: 2890 },
  { date: "Feb 26", views: 42100, clicks: 3420 },
  { date: "Mar 5", views: 38500, clicks: 3150 },
  { date: "Mar 12", views: 45200, clicks: 3780 },
  { date: "Mar 19", views: 52800, clicks: 4250 },
];

export const ageGroups: AgeGroup[] = [
  { range: "13-17", percentage: 8 },
  { range: "18-24", percentage: 32 },
  { range: "25-34", percentage: 35 },
  { range: "35-44", percentage: 15 },
  { range: "45-54", percentage: 7 },
  { range: "55+", percentage: 3 },
];

export const interests: Interest[] = [
  { name: "Fashion & Style", percentage: 45 },
  { name: "Technology", percentage: 38 },
  { name: "Travel", percentage: 32 },
  { name: "Food & Dining", percentage: 28 },
  { name: "Fitness", percentage: 24 },
  { name: "Entertainment", percentage: 20 },
];

export const genderData: GenderData[] = [
  { gender: "Female", percentage: 58 },
  { gender: "Male", percentage: 39 },
  { gender: "Other", percentage: 3 },
];

export const totalStats = {
  totalViews: 682400,
  totalClicks: 47070,
  engagementRate: 6.9,
  topPerformance: 8.3,
  viewsGrowth: 23.5,
  clicksGrowth: 18.2,
  engagementGrowth: 12.8,
};

export const getBestPerformingAd = (): Ad => {
  return ads.reduce((best, ad) => ad.engagement > best.engagement ? ad : best, ads[0]);
};

export const getRecommendedAd = () => {
  const bestAd = getBestPerformingAd();
  return {
    ad: bestAd,
    reasons: [
      `Highest engagement rate at ${bestAd.engagement}%`,
      `${bestAd.views.toLocaleString()} total impressions`,
      "Preferred by 18-34 age group (67% of engagement)",
      `Strong CTR of ${((bestAd.clicks / bestAd.views) * 100).toFixed(2)}%`
    ]
  };
};
