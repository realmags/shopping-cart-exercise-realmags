const ShoppingCart = require('../src/ShoppingCart');
const ThreeForTwoRule = require('../src/pricing-rules/ThreeForTwoRule');
const BulkDiscountRule = require('../src/pricing-rules/BulkDiscountRule');
const BundleRule = require('../src/pricing-rules/BundleRule');
const PromoCodeRule = require('../src/pricing-rules/PromoCodeRule');

describe('ShoppingCart Scenarios', () => {
    let pricingRules;

    beforeEach(() => {
        pricingRules = [
            new ThreeForTwoRule('ult_small'),
            new BulkDiscountRule('ult_large', 3, 39.90),
            new BundleRule('ult_medium', '1gb'),
            new PromoCodeRule('I<3AMAYSIM', 10)
        ];
    });

    test('Scenario 1: 3x ult_small, 1x ult_large', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small');
        cart.add('ult_small');
        cart.add('ult_small');
        cart.add('ult_large');

        expect(cart.total).toBe(94.70);
    });

    test('Scenario 2: 2x ult_small, 4x ult_large', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small');
        cart.add('ult_small');
        cart.add('ult_large');
        cart.add('ult_large');
        cart.add('ult_large');
        cart.add('ult_large');

        expect(cart.total).toBe(209.40);
    });

    test('Scenario 3: 1x ult_small, 2x ult_medium', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small');
        cart.add('ult_medium');
        cart.add('ult_medium');

        expect(cart.total).toBe(84.70);
        
        const items = cart.items;

        expect(items).toEqual([
            expect.objectContaining({ code: 'ult_small', name: 'Unlimited 1GB', price: 24.90 }),
            expect.objectContaining({ code: 'ult_medium', name: 'Unlimited 2GB', price: 29.90 }),
            expect.objectContaining({ code: 'ult_medium', name: 'Unlimited 2GB', price: 29.90 }),
            expect.objectContaining({ code: '1gb', name: '1 GB Data-pack', price: 0 }),
            expect.objectContaining({ code: '1gb', name: '1 GB Data-pack', price: 0 })
        ]);
    });

    test('Scenario 4: 1x ult_small, 1x 1gb, Promo I<3AMAYSIM', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small'); 
        cart.add('1gb', 'I<3AMAYSIM');

        expect(cart.total).toBe(31.32);
    });
});
