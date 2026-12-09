export class HomePage
{
    constructor(page)
    {
        this.page=page;
        this.product=page.getByText('Products', { exact: true });
        this.dropdown=page.locator(".product_sort_container");
        this.addtocart=page.locator(".add-to-cart-sauce-labs-onesie");
    }
    async clickdropdown()
    {
        await this.dropdown.click();
        await this.dropdown.selectOption({label:'Price (low to high)'});
        
    }
}