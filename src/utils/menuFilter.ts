import type { Dish, MenuCategoryId, SpiceLevel } from '../data/menu';

export type DietFilter = 'all' | 'veg' | 'non-veg';
export type PriceRangeId = 'all' | 'under-350' | '350-550' | 'above-550';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export interface MenuFilterState {
  search: string;
  categories: MenuCategoryId[];
  spices: SpiceLevel[];
  diet: DietFilter;
  priceRange: PriceRangeId;
  sort: SortOption;
}

export const DEFAULT_MENU_FILTERS: MenuFilterState = {
  search: '',
  categories: [],
  spices: [],
  diet: 'all',
  priceRange: 'all',
  sort: 'featured',
};

export function toggleArrayValue<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function countActiveFilters(state: MenuFilterState): number {
  let count = 0;
  if (state.search.trim().length > 0) count += 1;
  count += state.categories.length;
  count += state.spices.length;
  if (state.diet !== 'all') count += 1;
  if (state.priceRange !== 'all') count += 1;
  if (state.sort !== 'featured') count += 1;
  return count;
}

export function matchesPriceRange(price: number, range: PriceRangeId): boolean {
  switch (range) {
    case 'under-350':
      return price < 350;
    case '350-550':
      return price >= 350 && price <= 550;
    case 'above-550':
      return price > 550;
    default:
      return true;
  }
}

export function filterAndSortDishes(dishes: Dish[], state: MenuFilterState): Dish[] {
  const query = state.search.trim().toLowerCase();

  const filtered = dishes.filter((dish) => {
    if (query) {
      const haystack = `${dish.name} ${dish.ingredients} ${dish.description} ${dish.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    if (state.categories.length > 0 && !state.categories.includes(dish.category)) {
      return false;
    }

    if (state.spices.length > 0 && !state.spices.includes(dish.spice)) {
      return false;
    }

    if (state.diet === 'veg' && !dish.isVeg) return false;
    if (state.diet === 'non-veg' && dish.isVeg) return false;

    if (!matchesPriceRange(dish.price, state.priceRange)) return false;

    return true;
  });

  const sorted = [...filtered];
  switch (state.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(Boolean(b.isSignature)) - Number(Boolean(a.isSignature)));
      break;
  }

  return sorted;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
