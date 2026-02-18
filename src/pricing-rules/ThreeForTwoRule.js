const PricingRule = require('./PricingRule');

class ThreeForTwoRule extends PricingRule {
    constructor(productCode) {
        super();
        this.productCode = productCode;
    }

    apply(items, _context) {
        let count = 0;
        const finalItemsWithPromo =  items.map(item => {
            if (item.code !== this.productCode) {
                return item;
            }

            count++;

            if (count > 0 && count % 3 === 0) {
                item.price = 0;
            }

            return item;
        })

        return { items: finalItemsWithPromo };
    }
}

module.exports = ThreeForTwoRule;
