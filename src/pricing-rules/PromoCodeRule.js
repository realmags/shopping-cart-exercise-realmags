const PricingRule = require('./PricingRule');

class PromoCodeRule extends PricingRule {
    constructor(promoCode, discountPercentage) {
        super();
        this.promoCode = promoCode;
        this.discountPercentage = discountPercentage;
    }

    apply(items, context) {
        if (context && context.promoCodes && context.promoCodes.has(this.promoCode)) {
            const finalItemsWithDiscount = items.map(item => {
                item.price = item.price * (1 - this.discountPercentage / 100);
                item.price = parseFloat(item.price.toFixed(2));

                return item;
            })

            return { items: finalItemsWithDiscount};
        }

        return { items };
    }
}

module.exports = PromoCodeRule;
