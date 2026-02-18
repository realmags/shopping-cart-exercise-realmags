const ProductCatalogue = require('./ProductCatalogue');
const Product = require('./Product');

class ShoppingCart {
    constructor(pricingRules) {
        this._items = []; 
        this.pricingRules = pricingRules ?? [];
        this.promoCodes = new Set()
    }

    add(productCode, promoCode) {
        const product = ProductCatalogue[productCode];

        if (!product) {
            console.warn(`Product ${productCode} not found.`);
            return;
        }

        this._items.push({ ...product });

        if (promoCode) {
            this.promoCodes.add(promoCode);
        }
    }

    applyRules() {
        let currentItems = this._items.map(item => ({ ...item }));
        const context = {
            promoCodes: this.promoCodes
        };

        for (const rule of this.pricingRules) {
            const result = rule.apply(currentItems, context);
            if (result.items) {
                currentItems = result.items;
            }
        }

        return { items: currentItems };
    }

    get total() {
        const { items } = this.applyRules();

        const total = items.reduce((sum, item) => sum + item.price, 0);
        
        return parseFloat(total.toFixed(2));
    }

    get items() {
        const { items } = this.applyRules();

        return items;
    }
}

module.exports = ShoppingCart;
