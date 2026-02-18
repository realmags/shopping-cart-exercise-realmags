const PricingRule = require('./PricingRule');
const ProductCatalogue = require('../ProductCatalogue');

class BundleRule extends PricingRule {
    constructor(triggerProductCode, freeProductCode, threshold = 1) {
        super();
        this.threshold = threshold; 
        this.triggerProductCode = triggerProductCode;
        this.freeProductCode = freeProductCode;
    }

    apply(items, _context) {
        const requiredItemsCount = items.filter(item => item.code === this.triggerProductCode).length;

        if (requiredItemsCount < this.threshold) {
            return { items };
        }

        const freebies = Array.from({ length: requiredItemsCount }, () => {
            const product = ProductCatalogue[this.freeProductCode];
            return { ...product, price: 0 };
        });

        const finalItemsWithBundle = [...items, ...freebies];

        return { items: finalItemsWithBundle };
    }
}

module.exports = BundleRule;
