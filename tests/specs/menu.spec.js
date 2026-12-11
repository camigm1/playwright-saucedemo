import { test, expect } from '@playwright/test';
import { Menu } from '../pages/Menu.js';

test.describe('Open up Menu', () => {
  let menu;

  test.beforeEach(async ({ page }) => {
    menu = new Menu(page);
    await menu.goto();
    await menu.login('standard_user', 'secret_sauce');
    await menu.openMenu.click();
  });
  test('menu shows the expected links', async ({ page }) => {
    await expect(page.locator('.bm-item-list a')).toHaveText([
      'All Items','Dynamic Catalog','About', 'Logout', 'Reset App State',
    ]);
  });
    test('All Items link shows All items ', async ({ page }) => {
    await menu.allItems.click()
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([
      'Sauce Labs Backpack','Dynamic Catalog','About', 'Logout', 'Reset App State',
    ]);
  });
});