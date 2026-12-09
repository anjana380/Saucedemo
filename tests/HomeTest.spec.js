import {test,expect} from '..//fixtures//test-fixtures'

test.describe("SauceHom",()=>
{
    test.beforeEach("url loading",async({page,home})=>
    {
        await page.goto("https://www.saucedemo.com/inventory.html");
        await expect(page).toHaveURL(/inventory.html/)
    })
    test("product text validation", async({page,home})=>
    {
        await expect(home.product).toHaveText("Products");

    })
    test("dropdown click",async({page,home})=>
    {
        await page.waitForTimeout(2000);
        await home.clickdropdown();
        
    })





})