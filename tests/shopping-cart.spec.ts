import { test, expect } from '@playwright/test';

test.describe('Shopping Cart - Add iPhone X and Validate', () => {
  test('should navigate to login page, sign in, add iPhone X to cart, and validate basket', async ({ page }) => {
    // Step 1: Navigate to login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.waitForLoadState('domcontentloaded');

    // Step 2: Sign in with credentials
    console.log('Filling username...');
    await page.fill('input[name="username"]', 'rahulshettyacademy');
    
    console.log('Filling password...');
    await page.fill('input[name="password"]', 'Learning@830$3mK2');
    
    // Check and click the checkbox

    await page.locator('input[type="checkbox"]').click();
    
    // try {
    //   const checkbox = page.locator('input[type="checkbox"]').first();
    //   if (await checkbox.isVisible()) {
    //     console.log('Checking terms checkbox...');
    //     await checkbox.check();
    //   }
    // } catch (e) {
    //   console.log('Checkbox not found, continuing...');
    // }
    
    console.log('Clicking sign in button...');
    await page.click('input#signInBtn');
    
    // Wait for page to load after login
    console.log('Waiting for navigation...');
    await page.waitForLoadState('networkidle');
    const urlAfterLogin = page.url();
    console.log('URL after login:', urlAfterLogin);
    
    // Wait a bit for products to render
    await page.waitForTimeout(3000);
    
    // Step 3: Debug - check what products are on the page
    console.log('Looking for products...');
    
    // Try to find iPhone X by searching for h4 elements containing product names
    const productH4s = page.locator('h4');
    const h4Count = await productH4s.count();
    console.log('Found H4 tags:', h4Count);
    
    let iphoneXFound = false;
    let iphoneXIndex = -1;
    
    for (let i = 0; i < h4Count; i++) {
      const text = await productH4s.nth(i).textContent();
      const trimmed = text?.trim() || '';
      console.log(`Product ${i}: ${trimmed}`);
      
      if (trimmed.toLowerCase().includes('iphone x')) {
        iphoneXFound = true;
        iphoneXIndex = i;
        break;
      }
    }
    
    // Step 4: Add iPhone X to cart
    if (iphoneXFound) {
      console.log('Found iPhone X at index:', iphoneXIndex);
      
      const addButtons = page.locator('button.btn-info');
      const buttonCount = await addButtons.count();
      console.log('Found add buttons:', buttonCount);
      
      if (iphoneXIndex < buttonCount) {
        const button = addButtons.nth(iphoneXIndex);
        await button.waitFor({ state: 'visible', timeout: 5000 });
        await button.click();
        console.log('✅ Clicked add iPhone X to cart');
      } else {
        throw new Error(`Could not find add button for iPhone X`);
      }
      
      await page.waitForTimeout(2000);
    } else {
      throw new Error('iPhone X not found on the page');
    }
    
    // Step 5: Navigate to cart
    console.log('Going to cart...');
    
    // Give more time for page to settle
    await page.waitForTimeout(4000);
    
    try {
      const cartLink = page.locator('a[href*="cart"]');
      const cartLinkCount = await cartLink.count();
      console.log('Found cart links:', cartLinkCount);
      
      if (cartLinkCount > 0) {
        const link = cartLink.first();
        await link.click();
        console.log('Clicked cart link');
      } else {
        // Try alternative cart link selector
        const cartLink2 = page.locator('a.btn-primary');
        const count2 = await cartLink2.count();
        console.log('Found btn-primary links:', count2);
        if (count2 > 0) {
          await cartLink2.first().click();
          console.log('Clicked cart using btn-primary selector');
        } else {
          throw new Error('Cart link not found');
        }
      }
    } catch (e) {
      console.log('Error clicking cart link:', e);
      throw e;
    }
    
    await page.waitForTimeout(3000);
    const cartUrl = page.url();
    console.log('Cart page URL:', cartUrl);
    
    // Step 6: Validate iPhone X is in cart
    console.log('Validating cart contents...');
    
    // Get all product names in cart
    const cartProductCells = page.locator('table[class="table table-hover"] tbody tr div[class="media"]');
    const cellCount = await cartProductCells.count();
    console.log('Number of items in cart:', cellCount);
    
    let found = false;
    for (let i = 0; i < cellCount; i++) {
      const text = await cartProductCells.nth(i).textContent();
      const trimmed = text?.trim() || '';
      console.log(`Cart item ${i}: ${trimmed}`);
      if (trimmed.toLowerCase().includes('iphone x')) {
        found = true;
        break;
      }
    }
    
    expect(found).toBeTruthy();
    console.log('✅ iPhone X successfully added to cart and validated!');
  });
});
