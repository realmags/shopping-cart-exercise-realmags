# Amaysim Shopping Cart

A flexible and extensible shopping cart system implemented in plain JavaScript, supporting dynamic pricing rules and discounts.

## Features

- **Flexible Pricing Rules**: Easily add new rules by extending the `PricingRule` class.
- **Product Catalogue**: Centralized product definitions.
- **Shopping Cart**: Handles adding items, applying codes, and calculating totals.
- **Test Coverage**: Includes Jest tests for all required scenarios.

## How to Run

### Prerequisites

- Node.js installed

### Installation

```bash
npm install
```

### Running the Example

```bash
node index.js
```

### Running Tests

```bash
npm test
```

## Architecture

The project follows a modular design:

- **`src/ShoppingCart.js`**: Manages items and processes pricing calculations.
- **`src/pricing-rules/`**: Contains logic for different promotion types.
  - `PricingRule.js`: Base abstract class.
  - `ThreeForTwoRule.js`: Implements "Buy 3, Pay for 2".
  - `BulkDiscountRule.js`: Implements bulk price drops.
  - `BundleRule.js`: Implements "Buy X get Y free".
  - `PromoCodeRule.js`: Implements global discount.
- **`src/ProductCatalogue.js`**: Defines available products.

### Extensibility

To add a new rule:

1. Create a new class extending `PricingRule`.
2. Implement the `apply(items, context)` method.
3. Instantiate it and pass it to the `ShoppingCart` constructor.

## Scenarios Verified

- **Scenario 1**: 3 x Unlimited 1GB, 1 x Unlimited 5GB -> Total: **$94.70**
- **Scenario 2**: 2 x Unlimited 1GB, 4 x Unlimited 5GB -> Total: **$209.40**
- **Scenario 3**: 1 x Unlimited 1GB, 2 x Unlimited 2GB -> Total: **$84.70** (includes free 1GB data-packs)
- **Scenario 4**: 1 x Unlimited 1GB, 1 x 1 GB Data-pack, Promo `I<3AMAYSIM` -> Total: **$31.32**
