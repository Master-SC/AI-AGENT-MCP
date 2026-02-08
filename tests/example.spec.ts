import { test, expect } from '@playwright/test';
import { ExamplePage } from '../pages/ExamplePage';

test.describe('Example Test Suite', () => {
  let examplePage: ExamplePage;

  test.beforeEach(async ({ page }) => {
    examplePage = new ExamplePage(page);
  });

  test('should navigate to the application', async () => {
    await examplePage.navigate();
    await examplePage.waitForLoadState();
  });

  test('should have a title', async () => {
    await examplePage.navigate();
    const title = await examplePage.getTitle();
    expect(title).toBeTruthy();
  });

  test('should interact with button', async () => {
    await examplePage.navigate();
    await examplePage.clickButton();
  });
});
