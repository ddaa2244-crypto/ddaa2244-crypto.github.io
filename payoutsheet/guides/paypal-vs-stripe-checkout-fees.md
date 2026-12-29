---
title: "PayPal vs Stripe Fees 2027: Checkout, Cards, International and Break-Even"
description: "PayPal vs Stripe fees compared with rates checked 2026-12-23: PayPal Checkout 3.49% + $0.49 vs Stripe 2.9% + $0.30, card rates, international surcharges, FX and annual cost."
target_keyword: "paypal vs stripe fees"
canonical: "https://ddaa2244-crypto.github.io/payoutsheet/guides/paypal-vs-stripe-checkout-fees.html"
checked_at: "2026-12-23"
---

# PayPal vs Stripe Fees: Checkout Rates, Cards, International and What You Pay per Year

On a domestic card payment, Stripe charges 2.9% + $0.30 and PayPal Checkout charges 3.49% + $0.49. The gap is small per order and material per year. Here is the full comparison, including cards, Pay Later, international and currency conversion.

_PayoutSheet · Published 2026-12-23 · Updated 2026-12-23 · USD · [Read the HTML version](./paypal-vs-stripe-checkout-fees.html)_

> **Fees and policies checked 2026-12-23.** Public list rates in USD; one order = one unit unless stated. Official sources are listed at the end.

## The two rate cards side by side

PayPal's US merchant fee page (last updated 2026-11-04) lists PayPal Checkout and Guest Checkout at 3.49% + a fixed fee, standard credit and debit card payments at 2.99% + a fixed fee, Pay Later at 4.99% + a fixed fee, and QR code transactions at 2.29% + a fixed fee. The fixed fee for commercial transactions in USD is $0.49; the QR fixed fee is $0.09. International commercial transactions add 1.50%.

Stripe's standard US pricing is 2.9% + $0.30 per successful domestic card transaction, with +0.5% for manually entered cards, +1.5% for international cards and +1% if currency conversion is required. ACH Direct Debit is 0.8% with a $5.00 cap, Terminal in-person is 2.7% + $0.05, and Klarna starts at 5.99% + $0.30.

**Citation-ready: PayPal and Stripe fee on a $50 payment (pure fee)**

| Payment type | Published rate | Fee on $50 | Effective rate |
| --- | --- | --- | --- |
| Stripe domestic card | 2.9% + $0.30 | $1.75 | 3.50% |
| Stripe international card | 4.4% + $0.30 | $2.50 | 5.00% |
| PayPal standard card | 2.99% + $0.49 | $1.99 | 3.98% |
| PayPal Checkout / Guest / Venmo | 3.49% + $0.49 | $2.24 | 4.48% |
| PayPal Pay Later | 4.99% + $0.49 | $2.99 | 5.98% |
| Shopify Payments (Basic, for context) | 2.9% + $0.30 | $1.75 | 3.50% |

_PayPal — Merchant fees (updated 2026-11-04) and Stripe — Payments pricing, checked 2026-12-23. Fees calculated with PayoutSheetCore 2.0.0; inputs in calc.json._

## The same comparison at $25, $50, $100 and $250

**PayPal vs Stripe fee by order value (pure fee)**

| Order value | Stripe domestic | PayPal Checkout | PayPal card | PayPal Pay Later | Stripe intl card |
| --- | --- | --- | --- | --- | --- |
| $25 | $1.03 | $1.36 | $1.24 | $1.74 | $1.40 |
| $50 | $1.75 | $2.24 | $1.99 | $2.99 | $2.50 |
| $100 | $3.20 | $3.98 | $3.48 | $5.48 | $4.70 |
| $250 | $7.55 | $9.22 | $7.97 | $12.97 | $11.30 |

_PayoutSheetCore 2.0.0, checked 2026-12-23. Stripe international card = 4.4% + $0.30. PayPal card = 2.99% + $0.49; Checkout = 3.49% + $0.49; Pay Later = 4.99% + $0.49._

## What the gap costs over a year

At $50, Stripe's domestic fee is $1.75 and PayPal Checkout is $2.24 — a difference of $0.49 per order. That is 2.8% of the fee and about 1% of the order value. Multiply it by volume: 1,000 orders a year is $490; 5,000 orders is $2,450; 10,000 orders is $4,900. PayPal's standard card rate (2.99% + $0.49) narrows the gap to $0.24 per $50 order, because the fixed fee is $0.19 higher but the percentage is 0.09 points lower.

**Annual cost of the $50-order gap (domestic)**

| Orders per year | Stripe total fee | PayPal Checkout total fee | Difference |
| --- | --- | --- | --- |
| 1,000 | $1,750.00 | $2,240.00 | $490.00 |
| 5,000 | $8,750.00 | $11,200.00 | $2,450.00 |
| 10,000 | $17,500.00 | $22,400.00 | $4,900.00 |

_Arithmetic on the engine's $50 pure fee: Stripe $1.75, PayPal Checkout $2.24. No subscription fees apply to either standard account._

## International cards and currency conversion

Both providers add a surcharge for cross-border cards, but the structure differs. Stripe adds +1.5% for international cards (4.4% + $0.30) and +1% if currency conversion is required. PayPal adds 1.50% for international commercial transactions, and when a buyer pays in a currency other than the one the goods are listed in, PayPal's exchange rate includes a 4% currency conversion spread for goods and services.

On a $100 international sale, PayPal Checkout is 3.49% + $0.49 + 1.50% + 4% ≈ $9.48, while Stripe with international card and currency conversion is 2.9% + $0.30 + 1.5% + 1% = $5.70. If you sell mainly in USD to US buyers, the international gap never applies; if you price in local currencies for EU or UK buyers, it is the bigger number of the two.

**Cross-border cost on a $100-equivalent order**

| Stack | Base fee | International surcharge | Currency conversion | Total |
| --- | --- | --- | --- | --- |
| Stripe | $3.20 | $1.50 (1.5%) | $1.00 (1%) | $5.70 |
| PayPal Checkout | $3.98 | $1.50 (1.5%) | $4.00 (4% spread) | $9.48 |
| Shopify Payments | $3.20 | $1.00 (1%) | $1.50 (1.5%) | $5.70 |

_Sources: Stripe — Payments pricing, PayPal — Merchant fees, Shopify Help — Fees and costs for selling in local currencies, checked 2026-12-23. The PayPal spread is inside the exchange rate, not a separate fee line._

## Where PayPal still wins

PayPal is not cheaper on the rate card for domestic cards, but it is not only a card processor. Checkout, Guest Checkout, Venmo and Pay Later are payment methods some buyers look for, and PayPal is often the fallback payment option for buyers without a card. The decision is whether the extra conversion or the extra reach is worth about $0.49 per $50 order.

Two features are worth pricing separately. PayPal's QR transaction rate is 2.29% + $0.09 — lower than Stripe's card rate — for in-person QR payments. And Stripe's ACH Direct Debit is 0.8% with a $5 cap, which is far cheaper than a card for large invoice-style payments. Match the payment method to the order type instead of using one rate for everything.

## What neither rate card includes

Both providers bill these items separately from the transaction rates above.

- **Disputes and chargebacks:** PayPal lists a $20 chargeback fee (waived under Seller Protection) and a $15 standard / $30 high-volume dispute fee; Stripe lists a $15 dispute fee (returned if you win).
- **Holds and reserves:** PayPal may hold payments up to 21 days (up to 180 days on a dispute) and can apply a reserve; Stripe can apply a rolling reserve.
- **Instant and accelerated payouts:** PayPal and Stripe both charge extra for faster access to funds.
- **Subscriptions and billing add-ons:** Stripe Billing is a separate product with its own pricing; PayPal's standard rate does not include Payflow or Braintree custom pricing.
- **Manually entered cards:** Stripe adds +0.5%; PayPal's rate card does not list a manual-entry discount.

_PayPal — Merchant fees, chargeback fee, dispute fee, holds and reserves; Stripe — pricing, disputes, payouts, reviewed 2026-12-23._

## Where PayoutSheet fits

PayoutSheet includes both Stripe and PayPal as channels in its 7-channel simulator. The PayPal panel has three rate options — Checkout, card and Pay Later — and the Stripe panel has domestic and international card options, so both sides of this comparison can be modelled at your own price, cost and shipping. The result is ranked by net profit per order, with break-even and target-margin prices.

If you take both processors, enter each as its own channel to see the fee difference at your average order value, then compare it with the share of buyers who would abandon without PayPal. That share is a business measurement, not a published rate; PayoutSheet gives you the per-order cost to weigh against it.

## Checklist: PayPal vs Stripe for your store

- Find your average order value: the percentage gap matters more at high AOV, the fixed-fee gap matters more at low AOV.
- Check whether your buyers are domestic or international before comparing the headline rates.
- Add the 4% PayPal currency conversion spread if you list in USD but pay in another currency.
- Decide whether terminal or QR payments are needed: PayPal QR is 2.29% + $0.09; Stripe Terminal is 2.7% + $0.05.
- Include dispute fees in the comparison if your category has high chargeback rates.

## What to do with these numbers

Pick the row that matches your situation.

### Domestic card-heavy store

Stripe is about $0.49 cheaper per $50 order, or $490 per 1,000 orders. Offer PayPal Checkout only if the buyer share justifies the fee.

### International, local-currency pricing

Stripe's 1% conversion plus 1.5% international surcharge is far below PayPal's 4% spread plus 1.5%. Price in local currency with Stripe if you can.

### Large invoices or B2B

Stripe ACH at 0.8% ($5 cap) is far cheaper than a card. Keep cards for smaller orders.

### In-person QR sales

PayPal QR at 2.29% + $0.09 is the lower in-person rate; compare with Stripe Terminal at 2.7% + $0.05.

## Frequently asked questions

### What are PayPal's fees compared with Stripe?

For a domestic card payment at $50, Stripe charges 2.9% + $0.30 = $1.75 and PayPal Checkout charges 3.49% + $0.49 = $2.24. PayPal's standard card rate is 2.99% + $0.49 = $1.99. Stripe is cheaper on the standard rate card for domestic cards.

### Which is cheaper for international payments, PayPal or Stripe?

Stripe: international card 4.4% + $0.30 plus 1% for currency conversion. PayPal adds 1.50% for international commercial transactions and a 4% currency conversion spread on goods and services paid in a different currency from the listing. On a $100 order that is about $5.70 at Stripe versus about $9.48 at PayPal Checkout.

### Does PayPal charge a currency conversion fee?

PayPal does not show a separate fee line; it builds a currency conversion spread into the exchange rate. The US merchant fee page lists 4.00% for goods and services paid in a currency other than the one they are listed in, and 3.00% for all other conversions.

### How much does the PayPal vs Stripe gap cost over a year?

At $50 per order, PayPal Checkout costs $0.49 more than Stripe. That is $490 per 1,000 orders, $2,450 per 5,000 orders and $4,900 per 10,000 orders.

### Are there cheaper ways to accept payments with Stripe or PayPal?

Yes, for the right order type. Stripe ACH Direct Debit is 0.8% with a $5 cap, PayPal QR is 2.29% + $0.09, and Stripe Terminal is 2.7% + $0.05 for in-person cards. Subscriptions and invoicing add-ons are priced separately.

## Official sources (checked 2026-12-23)

- **PayPal — Merchant fees** — [https://www.paypal.com/us/business/paypal-business-fees](https://www.paypal.com/us/business/paypal-business-fees) · 2026-12-23
- **PayPal — Chargeback fee** — [https://www.paypal.com/us/cshelp/article/what-is-the-chargeback-fee--help1302](https://www.paypal.com/us/cshelp/article/what-is-the-chargeback-fee--help1302) · 2026-12-23
- **PayPal — Dispute fee** — [https://www.paypal.com/us/cshelp/article/what-is-the-paypal-dispute-fee-and-why-was-i-charged-one-help349](https://www.paypal.com/us/cshelp/article/what-is-the-paypal-dispute-fee-and-why-was-i-charged-one-help349) · 2026-12-23
- **PayPal — Account reserves** — [https://www.paypal.com/us/brc/article/account-reserves](https://www.paypal.com/us/brc/article/account-reserves) · 2026-12-23
- **PayPal — Payment holds** — [https://www.paypal.com/us/cshelp/article/why-is-my-payment-on-hold-or-unavailable-help126](https://www.paypal.com/us/cshelp/article/why-is-my-payment-on-hold-or-unavailable-help126) · 2026-12-23
- **Stripe — Payments pricing** — [https://stripe.com/payments/pricing](https://stripe.com/payments/pricing) · 2026-12-23
- **Stripe Docs — Disputes** — [https://docs.stripe.com/disputes](https://docs.stripe.com/disputes) · 2026-12-23
- **Stripe Docs — Payouts** — [https://docs.stripe.com/payouts](https://docs.stripe.com/payouts) · 2026-12-23
- **Stripe Docs — Settlement time** — [https://docs.stripe.com/payments/balances](https://docs.stripe.com/payments/balances) · 2026-12-23
- **Stripe Support — Fees for refunded payments** — [https://support.stripe.com/questions/understanding-fees-for-refunded-payments](https://support.stripe.com/questions/understanding-fees-for-refunded-payments) · 2026-12-23
- **Shopify — Pricing** — [https://www.shopify.com/pricing](https://www.shopify.com/pricing) · 2026-12-23
- **Shopify Help — Payments fees** — [https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments](https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments) · 2026-12-23
- **Square — Fees** — [https://squareup.com/us/en/payments/our-fees](https://squareup.com/us/en/payments/our-fees) · 2026-12-23

## Related guides and data

- [Cross-Border Currency Conversion Fees 2027: Shopify, Stripe, PayPal, Etsy, Amazon](./cross-border-currency-conversion-fees.html) — guide
- [Refund Fees by Platform 2027: What Shopify, Stripe, PayPal, Etsy, eBay and Amazon Keep](./refund-fees-by-platform.html) — guide
- [Fee-Inclusive Pricing 2027: Price a Product to Hit a 25% Margin on Any Channel](./fee-inclusive-pricing-formula.html) — guide
- [All PayoutSheet guides](./index.html)
- [PayoutSheet home](../index.html) · [sources.json](../data/sources.json) · [calc.json](../data/calc.json) · [guides.json](../data/guides.json)
