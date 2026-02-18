const ShoppingCart = require('./src/ShoppingCart');
const ThreeForTwoRule = require('./src/pricing-rules/ThreeForTwoRule');
const BulkDiscountRule = require('./src/pricing-rules/BulkDiscountRule');
const BundleRule = require('./src/pricing-rules/BundleRule');
const PromoCodeRule = require('./src/pricing-rules/PromoCodeRule');

const pricingRules = [
    new ThreeForTwoRule('ult_small'),
    new BulkDiscountRule('ult_large', 3, 39.90),
    new BundleRule('ult_medium', '1gb'),
    new PromoCodeRule('I<3AMAYSIM', 10)
];

const cart = new ShoppingCart(pricingRules);

console.log('--- Scenario 3 ---');
cart.add('ult_small');
cart.add('ult_medium');
cart.add('ult_medium');

console.log('Cart Items:');
cart.items.forEach(item => {
    console.log(`- ${item.name} (${item.code}): $${item.price.toFixed(2)}`);
});

console.log(`\nCart Total: $${cart.total}`);
