const PricingRule = require('./PricingRule');

class BulkDiscountRule extends PricingRule {
    constructor(productCode, threshold, discountedPrice) {
        super();
        this.productCode = productCode;
        this.threshold = threshold;
        this.discountedPrice = discountedPrice;
    }

    apply(items, _context) {
        const bulkCount = items.filter(item => item.code === this.productCode).length;

        if (bulkCount < this.threshold) {
            return { items };
        }

        const finalItemsWithDiscount = items.map(item => {
            if (item.code !== this.productCode) {
                return item;
            }

            item.price = this.discountedPrice;

            return item;

        })


        return { items: finalItemsWithDiscount };
    }
}

module.exports = BulkDiscountRule;
