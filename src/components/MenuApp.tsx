"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  ChefHat,
  Coffee,
  Copy,
  Info,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  BRAND_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MealPeriod,
  type MenuItem,
} from "@/data/menu";
import { DietaryBadge } from "./DietaryBadge";

type DietaryFilter = "all" | "veg" | "non-veg";

interface TrayEntry {
  key: string;
  item: MenuItem;
  variant?: string;
  quantity: number;
}

const BREAKFAST_LIMIT = 2;

function getEntryKey(itemId: string, variant?: string): string {
  return variant ? `${itemId}::${variant}` : itemId;
}

export function MenuApp() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [mealPeriod, setMealPeriod] = useState<MealPeriod>("breakfast");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("all");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Track chosen variant per item card (for Paratha & Eggs To Order)
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({
    "bf-paratha": "Aloo",
    "bf-eggs-to-order": "Sunny side up",
  });

  // Separate trays for Breakfast (capped at 2) and Lunch & Dinner (free pick)
  const [breakfastTray, setBreakfastTray] = useState<TrayEntry[]>([]);
  const [lunchDinnerTray, setLunchDinnerTray] = useState<TrayEntry[]>([]);

  // UI feedback states
  const [ruleError, setRuleError] = useState<string | null>(null);
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [guestNote, setGuestNote] = useState("");
  const [villaName, setVillaName] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsHydrated(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  const currentTray =
    mealPeriod === "breakfast" ? breakfastTray : lunchDinnerTray;
  const setCurrentTray =
    mealPeriod === "breakfast" ? setBreakfastTray : setLunchDinnerTray;

  const breakfastCount = useMemo(
    () => breakfastTray.reduce((sum, entry) => sum + entry.quantity, 0),
    [breakfastTray]
  );

  const currentTotalCount = useMemo(
    () => currentTray.reduce((sum, entry) => sum + entry.quantity, 0),
    [currentTray]
  );

  const periodCategories = useMemo(
    () => MENU_CATEGORIES.filter((cat) => cat.mealPeriod === mealPeriod),
    [mealPeriod]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (item.mealPeriod !== mealPeriod) return false;
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (dietaryFilter === "veg" && item.dietary !== "V") return false;
      if (dietaryFilter === "non-veg" && item.dietary === "V") return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.variants?.some((v) => v.toLowerCase().includes(q)) ?? false)
      );
    });
  }, [mealPeriod, activeCategory, dietaryFilter, searchQuery]);

  const groupedSections = useMemo(() => {
    return periodCategories
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((section) => section.items.length > 0);
  }, [periodCategories, filteredItems]);

  function handlePeriodSwitch(next: MealPeriod) {
    setMealPeriod(next);
    setActiveCategory("all");
    setRuleError(null);
    setIsConfirmed(false);
  }

  function handleAddItem(item: MenuItem) {
    const variant = item.variants
      ? selectedVariants[item.id] ?? item.variants[0]
      : undefined;
    const key = getEntryKey(item.id, variant);

    if (mealPeriod === "breakfast" && breakfastCount >= BREAKFAST_LIMIT) {
      setRuleError(
        "Breakfast allows 2 items total across Indian Hot & Continental. Remove an item from your tray to swap."
      );
      return;
    }

    setRuleError(null);
    setIsConfirmed(false);
    setCurrentTray((prev) => {
      const existing = prev.find((e) => e.key === key);
      if (existing) {
        return prev.map((e) =>
          e.key === key ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { key, item, variant, quantity: 1 }];
    });
  }

  function handleDecrementKey(key: string) {
    setRuleError(null);
    setIsConfirmed(false);
    setCurrentTray((prev) =>
      prev
        .map((e) => (e.key === key ? { ...e, quantity: e.quantity - 1 } : e))
        .filter((e) => e.quantity > 0)
    );
  }

  function handleIncrementKey(key: string) {
    if (mealPeriod === "breakfast" && breakfastCount >= BREAKFAST_LIMIT) {
      setRuleError(
        "Breakfast allows 2 items total. Remove an item before adding another."
      );
      return;
    }
    setRuleError(null);
    setIsConfirmed(false);
    setCurrentTray((prev) =>
      prev.map((e) => (e.key === key ? { ...e, quantity: e.quantity + 1 } : e))
    );
  }

  function handleClearTray() {
    setCurrentTray([]);
    setRuleError(null);
    setIsConfirmed(false);
  }

  function handleResetFilters() {
    setSearchQuery("");
    setDietaryFilter("all");
    setActiveCategory("all");
  }

  function buildFormattedSummary(): string {
    const periodLabel =
      mealPeriod === "breakfast" ? "Breakfast (Choose 2)" : "Lunch & Dinner";
    const lines: string[] = [
      `${BRAND_INFO.name} · ${BRAND_INFO.location} — ${periodLabel}`,
      villaName.trim() ? `Villa / Guest: ${villaName.trim()}` : "",
      "---",
      ...currentTray.map((entry) => {
        const variantPart = entry.variant ? ` (${entry.variant})` : "";
        const qtyPart = entry.quantity > 1 ? ` × ${entry.quantity}` : "";
        return `• ${entry.item.name}${variantPart}${qtyPart} [${entry.item.dietary}]`;
      }),
      guestNote.trim() ? `---\nNote: ${guestNote.trim()}` : "",
    ];
    return lines.filter(Boolean).join("\n");
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildFormattedSummary());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setRuleError("Could not copy automatically. Please screenshot your tray.");
    }
  }

  function handleConfirmMeal() {
    if (currentTray.length === 0) return;
    setIsConfirmed(true);
  }

  return (
    <div className="min-h-screen flex flex-col pb-32">
      {/* Top Hospitality Banner */}
      <header className="relative border-b border-[#E5DCCF] bg-gradient-to-b from-[#F5EFE6] to-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D8CBB8] bg-white/80 px-3 py-1 text-xs font-semibold tracking-widest uppercase text-[#8C3B2B]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {BRAND_INFO.name} · {BRAND_INFO.location}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#1F1A17] leading-tight">
                {BRAND_INFO.headline}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base text-[#5C4E45]">
                <span className="font-medium text-[#1F1A17]">
                  “{BRAND_INFO.tagline}”
                </span>
                <span aria-hidden="true" className="text-[#C4B5A2]">
                  •
                </span>
                <span>{BRAND_INFO.subTagline}</span>
                <span aria-hidden="true" className="text-[#C4B5A2]">
                  •
                </span>
                <span className="italic">{BRAND_INFO.promise}</span>
              </div>
            </div>

            {/* Meal Period Switcher */}
            <div
              className="inline-flex p-1.5 rounded-2xl bg-[#EAE1D3] border border-[#DFD3C1] self-start md:self-auto"
              role="tablist"
              aria-label="Meal periods"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mealPeriod === "breakfast"}
                onClick={() => handlePeriodSwitch("breakfast")}
                className={`cursor-pointer min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C3B2B] ${
                  mealPeriod === "breakfast"
                    ? "bg-[#8C3B2B] text-white shadow-sm"
                    : "text-[#4A3F37] hover:text-[#1F1A17]"
                }`}
              >
                <Coffee className="w-4 h-4" aria-hidden="true" />
                <span>Breakfast</span>
                <span
                  className={`ml-0.5 text-xs px-2 py-0.5 rounded-full ${
                    mealPeriod === "breakfast"
                      ? "bg-white/20 text-white"
                      : "bg-[#DCD0BF] text-[#4A3F37]"
                  }`}
                >
                  {breakfastCount}/{BREAKFAST_LIMIT}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mealPeriod === "lunch-dinner"}
                onClick={() => handlePeriodSwitch("lunch-dinner")}
                className={`cursor-pointer min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C3B2B] ${
                  mealPeriod === "lunch-dinner"
                    ? "bg-[#8C3B2B] text-white shadow-sm"
                    : "text-[#4A3F37] hover:text-[#1F1A17]"
                }`}
              >
                <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                <span>Lunch &amp; Dinner</span>
                {lunchDinnerTray.length > 0 && (
                  <span
                    className={`ml-0.5 text-xs px-2 py-0.5 rounded-full ${
                      mealPeriod === "lunch-dinner"
                        ? "bg-white/20 text-white"
                        : "bg-[#DCD0BF] text-[#4A3F37]"
                    }`}
                  >
                    {lunchDinnerTray.reduce((s, e) => s + e.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Rule & Allergen Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-start gap-2.5 rounded-xl bg-white/80 border border-[#E5DCCF] px-4 py-3 text-sm">
              <ChefHat
                className="w-4 h-4 text-[#8C3B2B] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold text-[#1F1A17]">
                  {mealPeriod === "breakfast"
                    ? "Breakfast Rule: "
                    : "Lunch & Dinner: "}
                </span>
                <span className="text-[#4A3F37]">
                  {BRAND_INFO.rules[mealPeriod]}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-[#FFFBEB]/80 border border-[#F3E1A7] px-4 py-3 text-sm">
              <Info
                className="w-4 h-4 text-[#9A6B16] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span className="text-[#5C4612]">{BRAND_INFO.allergenNote}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Rule Limit / Error Banner */}
        {ruleError && (
          <div
            role="alert"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#F5C2C0] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="w-4 h-4 mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{ruleError}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsTrayOpen(true);
                  setRuleError(null);
                }}
                className="cursor-pointer min-h-[36px] px-3 py-1 rounded-lg bg-[#991B1B] text-white text-xs font-semibold hover:bg-[#7F1D1D] transition-colors"
              >
                Review Tray
              </button>
              <button
                type="button"
                onClick={() => setRuleError(null)}
                aria-label="Dismiss alert"
                className="cursor-pointer min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg hover:bg-[#FEE2E2] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <section
          aria-label="Menu filters"
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white rounded-2xl border border-[#E5DCCF] p-3 sm:p-4 shadow-xs"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#786B61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients (e.g. paneer, poha, kolhapuri)..."
              aria-label="Search dishes"
              className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-[#E5DCCF] bg-[#FAF7F2] text-sm text-[#1F1A17] placeholder:text-[#786B61] focus:outline-none focus:ring-2 focus:ring-[#8C3B2B]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All Dishes" },
                { id: "veg", label: "Veg (V)" },
                { id: "non-veg", label: "Non-Veg (N)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDietaryFilter(opt.id)}
                className={`cursor-pointer min-h-[44px] px-4 rounded-xl text-sm font-medium border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C3B2B] ${
                  dietaryFilter === opt.id
                    ? "bg-[#1F1A17] text-white border-[#1F1A17]"
                    : "bg-[#FAF7F2] text-[#4A3F37] border-[#E5DCCF] hover:border-[#C4B5A2]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        {/* Category Pills */}
        <nav
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`cursor-pointer shrink-0 min-h-[40px] px-4 rounded-full text-sm font-medium border transition-colors ${
              activeCategory === "all"
                ? "bg-[#8C3B2B] text-white border-[#8C3B2B]"
                : "bg-white text-[#4A3F37] border-[#E5DCCF] hover:border-[#8C3B2B]/50"
            }`}
          >
            All Categories
          </button>
          {periodCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`cursor-pointer shrink-0 min-h-[40px] px-4 rounded-full text-sm font-medium border transition-colors ${
                activeCategory === cat.id
                  ? "bg-[#8C3B2B] text-white border-[#8C3B2B]"
                  : "bg-white text-[#4A3F37] border-[#E5DCCF] hover:border-[#8C3B2B]/50"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </nav>

        {/* Loading State */}
        {!isHydrated ? (
          <div
            aria-label="Loading menu"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-44 rounded-2xl border border-[#E5DCCF] bg-white p-5 animate-pulse flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="h-4 w-16 rounded bg-[#EFE7DC]" />
                  <div className="h-6 w-2/3 rounded bg-[#EFE7DC]" />
                  <div className="h-4 w-full rounded bg-[#F5EFE6]" />
                </div>
                <div className="h-10 w-28 rounded-xl bg-[#EFE7DC] self-end" />
              </div>
            ))}
          </div>
        ) : groupedSections.length === 0 ? (
          /* Empty Search / Filter State */
          <div className="rounded-2xl border border-dashed border-[#D5C7B4] bg-white/70 p-10 text-center space-y-3">
            <p className="font-display text-xl font-semibold text-[#1F1A17]">
              No dishes match your current filters
            </p>
            <p className="text-sm text-[#5C4E45] max-w-md mx-auto">
              Try clearing your search term or switching between Veg and Non-Veg
              filters to see all freshly prepared dishes.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#8C3B2B] text-white text-sm font-semibold hover:bg-[#753022] transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </div>
        ) : (
          /* Menu Categories Grid */
          <div className="space-y-10">
            {groupedSections.map(({ category, items }) => (
              <section key={category.id} className="space-y-4">
                <div className="border-b border-[#E5DCCF] pb-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                    {category.title}
                  </h2>
                  {category.subtitle && (
                    <p className="text-sm text-[#6A5C52]">{category.subtitle}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => {
                    const activeVariant = item.variants
                      ? selectedVariants[item.id] ?? item.variants[0]
                      : undefined;
                    const entryKey = getEntryKey(item.id, activeVariant);
                    const matchingEntries = currentTray.filter(
                      (e) => e.item.id === item.id
                    );
                    const activeEntry = currentTray.find(
                      (e) => e.key === entryKey
                    );
                    const totalItemQty = matchingEntries.reduce(
                      (s, e) => s + e.quantity,
                      0
                    );
                    const isBreakfastLimitReached =
                      mealPeriod === "breakfast" &&
                      breakfastCount >= BREAKFAST_LIMIT &&
                      !activeEntry;

                    return (
                      <article
                        key={item.id}
                        className={`rounded-2xl border bg-white p-5 flex flex-col justify-between gap-4 transition-all duration-200 ${
                          totalItemQty > 0
                            ? "border-[#8C3B2B] ring-1 ring-[#8C3B2B]/20 shadow-sm"
                            : "border-[#E5DCCF] hover:border-[#C9B9A3] hover:shadow-sm"
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <DietaryBadge type={item.dietary} />
                            {totalItemQty > 0 && (
                              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#8C3B2B]/10 text-[#8C3B2B]">
                                {totalItemQty} in tray
                              </span>
                            )}
                          </div>

                          <h3 className="font-display text-lg font-semibold text-[#1F1A17] leading-snug">
                            {item.name}
                          </h3>

                          <p className="text-sm text-[#5C4E45] leading-relaxed">
                            {item.description}
                          </p>

                          {item.variants && (
                            <div className="pt-1 space-y-1.5">
                              <span className="block text-xs font-semibold uppercase tracking-wide text-[#786B61]">
                                {item.variantLabel}
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {item.variants.map((variant) => {
                                  const isPicked = activeVariant === variant;
                                  return (
                                    <button
                                      key={variant}
                                      type="button"
                                      onClick={() =>
                                        setSelectedVariants((prev) => ({
                                          ...prev,
                                          [item.id]: variant,
                                        }))
                                      }
                                      className={`cursor-pointer min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                                        isPicked
                                          ? "bg-[#1F1A17] text-white border-[#1F1A17]"
                                          : "bg-[#FAF7F2] text-[#4A3F37] border-[#E5DCCF] hover:border-[#8C3B2B]/50"
                                      }`}
                                    >
                                      {variant}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#F3EDE4]">
                          {activeEntry ? (
                            <div className="flex items-center justify-between w-full">
                              <span className="text-xs font-medium text-[#5C4E45]">
                                {activeEntry.variant
                                  ? activeEntry.variant
                                  : "Selected"}
                              </span>
                              <div className="inline-flex items-center gap-1 rounded-xl border border-[#8C3B2B]/30 bg-[#FAF7F2] p-1">
                                <button
                                  type="button"
                                  onClick={() => handleDecrementKey(entryKey)}
                                  aria-label={`Remove one ${item.name}`}
                                  className="cursor-pointer min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-[#8C3B2B] hover:bg-white transition-colors"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="min-w-[24px] text-center text-sm font-semibold text-[#1F1A17]">
                                  {activeEntry.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleIncrementKey(entryKey)}
                                  disabled={
                                    mealPeriod === "breakfast" &&
                                    breakfastCount >= BREAKFAST_LIMIT
                                  }
                                  aria-label={`Add one more ${item.name}`}
                                  className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-[#8C3B2B] hover:bg-white transition-colors"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleAddItem(item)}
                              aria-disabled={isBreakfastLimitReached}
                              className={`w-full min-h-[44px] px-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C3B2B] ${
                                isBreakfastLimitReached
                                  ? "cursor-not-allowed bg-[#EFE9DF] text-[#8A7D72] border border-[#E2D8C8]"
                                  : "cursor-pointer bg-[#8C3B2B] text-white hover:bg-[#753022]"
                              }`}
                            >
                              <Plus className="w-4 h-4" aria-hidden="true" />
                              <span>
                                {isBreakfastLimitReached
                                  ? "2 of 2 selected"
                                  : activeVariant
                                    ? `Add (${activeVariant})`
                                    : "Add to Meal"}
                              </span>
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Glassmorphic Sticky Meal Builder Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 border-t border-[#DFD3C1] bg-white/85 backdrop-blur-md shadow-[0_-8px_30px_rgba(31,26,23,0.08)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-base sm:text-lg font-semibold text-[#1F1A17] truncate">
                {mealPeriod === "breakfast"
                  ? `Breakfast Tray (${breakfastCount}/${BREAKFAST_LIMIT})`
                  : `Meal Builder (${currentTotalCount} ${
                      currentTotalCount === 1 ? "item" : "items"
                    })`}
              </span>
              {isConfirmed && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534]">
                  <Check className="w-3 h-3" aria-hidden="true" />
                  Ready
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#5C4E45] truncate">
              {currentTray.length === 0
                ? mealPeriod === "breakfast"
                  ? "Select up to 2 breakfast items from any category"
                  : "Pick curries, breads, rice, salad, papad & dessert"
                : currentTray
                    .map(
                      (e) =>
                        `${e.item.name}${e.variant ? ` (${e.variant})` : ""}${
                          e.quantity > 1 ? ` ×${e.quantity}` : ""
                        }`
                    )
                    .join(" · ")}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {currentTray.length > 0 && (
              <button
                type="button"
                onClick={handleClearTray}
                aria-label="Clear current meal tray"
                className="cursor-pointer min-h-[44px] min-w-[44px] px-3 rounded-xl border border-[#E5DCCF] bg-white text-[#5C4E45] hover:text-[#B91C1C] hover:border-[#F5C2C0] inline-flex items-center justify-center transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsTrayOpen(true)}
              className="cursor-pointer min-h-[44px] px-5 rounded-xl bg-[#1F1A17] text-white text-sm font-semibold hover:bg-[#362E29] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1A17]"
            >
              {currentTray.length === 0 ? "View Tray" : "Review Meal"}
            </button>
          </div>
        </div>
      </div>

      {/* Meal Tray Modal / Drawer */}
      {isTrayOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1A17]/45 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tray-dialog-title"
        >
          <div className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FAF7F2] border border-[#E5DCCF] shadow-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DCCF] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C3B2B]">
                  {BRAND_INFO.name} · {BRAND_INFO.location}
                </p>
                <h2
                  id="tray-dialog-title"
                  className="font-display text-2xl font-semibold text-[#1F1A17]"
                >
                  {mealPeriod === "breakfast"
                    ? `Your Breakfast (${breakfastCount}/${BREAKFAST_LIMIT})`
                    : "Your Lunch & Dinner Meal"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsTrayOpen(false)}
                aria-label="Close meal tray"
                className="cursor-pointer min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#E5DCCF] bg-white text-[#4A3F37] hover:text-[#1F1A17]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {currentTray.length === 0 ? (
              /* Empty Tray State */
              <div className="rounded-2xl border border-dashed border-[#D5C7B4] bg-white p-8 text-center space-y-3">
                <p className="font-display text-lg font-semibold text-[#1F1A17]">
                  Your meal tray is empty
                </p>
                <p className="text-sm text-[#5C4E45]">
                  {BRAND_INFO.rules[mealPeriod]}
                </p>
                <button
                  type="button"
                  onClick={() => setIsTrayOpen(false)}
                  className="cursor-pointer min-h-[44px] px-5 rounded-xl bg-[#8C3B2B] text-white text-sm font-semibold hover:bg-[#753022] transition-colors"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <ul className="space-y-2.5">
                  {currentTray.map((entry) => (
                    <li
                      key={entry.key}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-[#E5DCCF] p-3.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <DietaryBadge
                            type={entry.item.dietary}
                            showLabel={false}
                          />
                          <span className="font-semibold text-sm text-[#1F1A17] truncate">
                            {entry.item.name}
                            {entry.variant ? ` (${entry.variant})` : ""}
                          </span>
                        </div>
                        <p className="text-xs text-[#6A5C52] truncate">
                          {entry.item.description}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-xl border border-[#E5DCCF] bg-[#FAF7F2] p-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDecrementKey(entry.key)}
                          aria-label={`Remove one ${entry.item.name}`}
                          className="cursor-pointer min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-[#8C3B2B] hover:bg-white"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="min-w-[22px] text-center text-sm font-semibold">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleIncrementKey(entry.key)}
                          disabled={
                            mealPeriod === "breakfast" &&
                            breakfastCount >= BREAKFAST_LIMIT
                          }
                          aria-label={`Add one ${entry.item.name}`}
                          className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-[#8C3B2B] hover:bg-white"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 pt-1">
                  <div>
                    <label
                      htmlFor="villa-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#5C4E45] mb-1"
                    >
                      Villa / Guest Name (Optional)
                    </label>
                    <input
                      id="villa-name"
                      type="text"
                      value={villaName}
                      onChange={(e) => setVillaName(e.target.value)}
                      placeholder="e.g. Villa 4 · Sharma Family"
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#E5DCCF] bg-white text-sm text-[#1F1A17] focus:outline-none focus:ring-2 focus:ring-[#8C3B2B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-note"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#5C4E45] mb-1"
                    >
                      Kitchen / Allergy Note (Optional)
                    </label>
                    <textarea
                      id="guest-note"
                      rows={2}
                      value={guestNote}
                      onChange={(e) => setGuestNote(e.target.value)}
                      placeholder="e.g. Less spicy, no peanuts, dessert after dinner..."
                      className="w-full p-3 rounded-xl border border-[#E5DCCF] bg-white text-sm text-[#1F1A17] focus:outline-none focus:ring-2 focus:ring-[#8C3B2B]"
                    />
                  </div>
                </div>

                {/* Success State Banner */}
                {isConfirmed && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 space-y-1.5 text-sm text-[#166534]"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Meal selection ready to share with your server!</span>
                    </div>
                    <p className="text-xs text-[#15803D]">
                      Freshly prepared. No shortcuts. Copy the summary below or
                      show this screen to your villa host.
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="cursor-pointer flex-1 min-h-[44px] px-4 rounded-xl border border-[#D5C7B4] bg-white text-[#1F1A17] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#F5EFE6] transition-colors"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-4 h-4 text-[#15803D]" />
                        <span>Copied Summary</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy for Server</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirmMeal}
                    disabled={currentTray.length === 0}
                    className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 flex-1 min-h-[44px] px-4 rounded-xl bg-[#8C3B2B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#753022] transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {isConfirmed ? "Meal Confirmed" : "Confirm Selection"}
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
