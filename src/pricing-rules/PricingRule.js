class PricingRule {
    constructor() {
        if (this.constructor === PricingRule) {
            throw new Error("Cannot instantiate abstract class `PricingRule`");
        }
    }

    /**
     * Applies the rule to the items in the cart.
     * @param {Array} items - List of items in the cart.
     * @param {Object} context - Additional context (e.g., promo codes applied).
     * @returns {Object} - Result containing modified items and/or total discount.
     */
    apply(items, context) {
        throw new Error("Method 'apply' must be implemented.");
    }
}

module.exports = PricingRule;
