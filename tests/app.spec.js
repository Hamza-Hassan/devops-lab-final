const { test, expect } = require('@playwright/test');

test.describe('DevOps Task Tracker E2E Tests', () => {
  test('loads the homepage with correct title and heading', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('DevOps Task Tracker');
    await expect(page.locator('h1')).toHaveText('DevOps Task Tracker');
  });

  test('allows adding a new task to the list', async ({ page }) => {
    await page.goto('/');
    await page.fill('#taskInput', 'Pass DevOps Lab Final');
    await page.click('#addBtn');

    const firstTask = page.locator('#taskList li span').first();
    await expect(firstTask).toHaveText('Pass DevOps Lab Final');
  });

  test('allows deleting a task from the list', async ({ page }) => {
    await page.goto('/');
    await page.fill('#taskInput', 'Temporary Task');
    await page.click('#addBtn');

    await expect(page.locator('#taskList li')).toHaveCount(1);

    await page.click('#taskList li .delete-btn');
    await expect(page.locator('#taskList li')).toHaveCount(0);
  });
});
