import type { ShopItem, UserProfile } from "../types";
// The whole course. Tests build it from the lesson files (courseBuild.ts); the app reads the copy made from those
// files when it is bundled (courseContent.ts, lessonPacks.ts), and holds a lesson's questions only while they are
// in use, the way Duolingo loads a lesson when it opens.
import { CONTENT_SETUP, COURSE, LESSONS_BY_ID } from "./courseContent";

export { CONTENT_SETUP, COURSE, LESSONS_BY_ID };

const now = new Date();
const today = `${now.getFullYear()}-${`${now.getMonth() + 1}`.padStart(2, "0")}-${`${now.getDate()}`.padStart(2, "0")}`;

export const STARTER_USER: UserProfile = {
  id: 1001,
  username: "learner",
  displayName: "New Learner",
  avatarInitials: "NL",
  foundationAssessmentSkipped: false,
  soundEffectsEnabled: true,
  reducedSoundEffects: false,
  reviewHeartRestoreUsed: false,
  streakDays: 0,
  totalXp: 0,
  dailyGoalXp: 40,
  gems: 120,
  hearts: {
    current: 5,
    max: 5,
    unlimited: false,
    lastRefillDate: today
  },
  completedLessonIds: [],
  completedNodeIds: [],
  claimedRewardIds: []
};


// Hearts come from the daily refill, three videos, a heart pack or Premium, never from gems: gems are a score the
// path's chests and videos pay out, so there is no gem chest to buy either.
export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "no-ads-monthly",
    type: "monthly_membership",
    tier: "no_ads_monthly",
    name: "Monthly no ads",
    localizedDescription: "Learn with no ads.",
    price: 2.99,
    currencyType: "USD",
    productId: "no_ads_monthly",
    removesAds: true,
    durationDays: 30,
    benefits: ["No ads"]
  },
  {
    id: "no-ads-yearly",
    type: "yearly_membership",
    tier: "no_ads_yearly",
    name: "Yearly no ads",
    localizedDescription: "A full year with no ads, for less than 6 months of the monthly plan.",
    price: 19.99,
    currencyType: "USD",
    productId: "no_ads_yearly",
    removesAds: true,
    durationDays: 365,
    highlightBadge: "44% off yearly",
    benefits: ["No ads", "Lower yearly price"]
  },
  {
    id: "membership-monthly",
    type: "monthly_membership",
    tier: "premium_monthly",
    name: "Monthly premium",
    localizedDescription: "No ads, unlimited hearts, and every premium lesson.",
    price: 6.99,
    currencyType: "USD",
    productId: "membership_monthly",
    unlimitedHearts: true,
    removesAds: true,
    durationDays: 30,
    benefits: ["No ads and unlimited hearts", "Every premium unit"]
  },
  {
    id: "membership-yearly",
    type: "yearly_membership",
    tier: "premium_yearly",
    name: "Yearly premium",
    localizedDescription: "A full year of no ads, unlimited hearts, and every premium lesson.",
    price: 49.99,
    currencyType: "USD",
    productId: "membership_yearly",
    unlimitedHearts: true,
    removesAds: true,
    durationDays: 365,
    highlightBadge: "40% off yearly",
    benefits: ["Everything in monthly premium", "Lower yearly price"]
  },
  {
    id: "heart-pack-small",
    type: "heart_pack",
    name: "Heart pack",
    localizedDescription: "Add five hearts for a longer study session.",
    price: 0.99,
    currencyType: "USD",
    productId: "heart_pack_small",
    heartsGranted: 5
  },
  {
    id: "watch-ad-heart",
    type: "rewarded_ad",
    name: "Watch and recover",
    localizedDescription: "Earn one heart after three short sponsor breaks.",
    price: 0,
    currencyType: "rewarded_ad",
    heartsGranted: 1
  },
  {
    id: "watch-ad-gems",
    type: "rewarded_ad",
    name: "Watch for dates",
    localizedDescription: "Earn 20 dates after a short sponsor break, up to five times a day.",
    price: 0,
    currencyType: "rewarded_ad",
    gemsGranted: 20
  }
];

export const allNodes = COURSE.sections.flatMap((section) => section.nodes);

export function findNodeByLessonId(lessonId: string) {
  return allNodes.find((node) => node.lessonIds.includes(lessonId));
}
