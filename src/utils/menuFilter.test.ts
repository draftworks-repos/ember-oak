import test from 'node:test';
import assert from 'node:assert/strict';
import { DISHES } from '../data/menu';
import {
  DEFAULT_MENU_FILTERS,
  countActiveFilters,
  filterAndSortDishes,
  formatINR,
  toggleArrayValue,
} from './menuFilter';

test('menu contains exactly 16 dishes', () => {
  assert.equal(DISHES.length, 16);
});

test('multi-select category and spice filters narrow results accurately', () => {
  const state = {
    ...DEFAULT_MENU_FILTERS,
    categories: ['Starters', 'Desserts'] as const,
    spices: ['mild'] as const,
  };
  const result = filterAndSortDishes(DISHES, {
    ...state,
    categories: [...state.categories],
    spices: [...state.spices],
  });
  assert.ok(result.length > 0);
  for (const dish of result) {
    assert.ok(dish.category === 'Starters' || dish.category === 'Desserts');
    assert.equal(dish.spice, 'mild');
  }
});

test('veg filter returns only vegetarian dishes', () => {
  const result = filterAndSortDishes(DISHES, {
    ...DEFAULT_MENU_FILTERS,
    diet: 'veg',
  });
  assert.ok(result.length > 0);
  assert.ok(result.every((d) => d.isVeg));
});

test('price sorting orders ascending and descending properly', () => {
  const asc = filterAndSortDishes(DISHES, { ...DEFAULT_MENU_FILTERS, sort: 'price-asc' });
  const desc = filterAndSortDishes(DISHES, { ...DEFAULT_MENU_FILTERS, sort: 'price-desc' });
  assert.ok(asc[0].price <= asc[asc.length - 1].price);
  assert.ok(desc[0].price >= desc[desc.length - 1].price);
});

test('countActiveFilters and toggleArrayValue handle updates cleanly', () => {
  assert.equal(countActiveFilters(DEFAULT_MENU_FILTERS), 0);
  const next = toggleArrayValue(['Starters'], 'Desserts');
  assert.deepEqual(next, ['Starters', 'Desserts']);
  assert.deepEqual(toggleArrayValue(next, 'Starters'), ['Desserts']);
  assert.equal(
    countActiveFilters({
      ...DEFAULT_MENU_FILTERS,
      search: 'paneer',
      categories: ['Starters', 'Main Course'],
      diet: 'veg',
    }),
    4
  );
});

test('formatINR prefixes rupee symbol', () => {
  assert.equal(formatINR(540), '₹540');
});
