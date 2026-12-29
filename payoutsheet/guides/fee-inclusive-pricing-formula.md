---
title: "Fee-Inclusive Pricing 2027: Price a Product to Hit a 25% Margin on Any Channel"
description: "Fee-inclusive pricing checked 2026-12-23: with COGS $15, shipping $6, ads 10% and returns 3%, a 25% target margin needs $35.59 at Shopify, $40.29 at Etsy and $46.06 at Amazon."
target_keyword: "fee inclusive pricing"
canonical: "https://ddaa2244-crypto.github.io/payoutsheet/guides/fee-inclusive-pricing-formula.html"
checked_at: "2026-12-23"
---

# Fee-Inclusive Pricing: The Formula to Hit a 25% Margin on Any Channel

The price that leaves a 25% margin is not the same on every channel. With COGS $15, shipping $6, 10% ads and 3% returns, it is $35.59 at Shopify Payments, $40.29 at Etsy and $46.06 at Amazon. Here is the formula and how to use it.

_PayoutSheet · Published 2026-12-23 · Updated 2026-12-23 · USD · [Read the HTML version](./fee-inclusive-pricing-formula.html)_

> **Fees and policies checked 2026-12-23.** Public list rates in USD; one order = one unit unless stated. Official sources are listed at the end.

## The fee-inclusive pricing formula

Start with the profit equation for one order. Expected revenue is the price less the return rate (the engine uses 3% here). From it you subtract the platform fee (a percentage of price plus a fixed per-order fee), cost of goods, seller shipping and ad cost (a percentage of price). The result is net profit. Set net profit equal to the target margin times expected revenue and solve for price.

**Price = (COGS + seller shipping + fixed fee) ÷ ((1 − return rate) × (1 − target margin) − percentage fee − ad percentage)**

Using the $50 scenario inputs — COGS $15, shipping $6, ads 10% of price, returns 3%, target margin 25% — the Shopify Payments calculation is: numerator 15 + 6 + 0.30 = 21.30; denominator (0.97 × 0.75) − 0.029 − 0.10 = 0.5985; price = 21.30 ÷ 0.5985 = $35.59. That matches the PayoutSheet engine's target-margin price to the cent.

**Citation-ready: price to hit a 25% margin by channel**

| Channel | Percentage fee | Fixed fee | Break-even price | 25% margin price | Max buy price at $50 |
| --- | --- | --- | --- | --- | --- |
| Shopify Payments | 2.9% | $0.30 | $25.32 | $35.59 | $23.63 |
| Stripe | 2.9% | $0.30 | $25.32 | $35.59 | $23.63 |
| PayPal Checkout | 3.49% | $0.49 | $25.74 | $36.27 | $23.14 |
| TikTok Shop US | 6% | $0.00 | $25.93 | $37.00 | $22.38 |
| Etsy (US seller) | 9.5% + $0.20 listing | $0.25 | $27.68 | $40.29 | $20.18 |
| eBay (most categories) | 13.6% | $0.40 | $29.15 | $43.54 | $18.18 |
| Amazon (Individual) | 15% | $0.99 | $30.54 | $46.06 | $16.89 |
| Amazon (Professional at 100 units) | 15% | $0.40 plan share | $29.72 | $44.81 | $17.48 |

_PayoutSheetCore 2.0.0 margin_50 scenario: COGS $15, seller shipping $6, customer shipping $0, ads 10% of price, returns 3%, target margin 25%, checked 2026-12-23. Break-even price is the price at which net profit is $0. Max buy price is the most you can pay for the item at a $50 retail price to still keep 25%._

## The gap between the cheapest and most expensive channel

The same product needs $35.59 at Shopify Payments and $46.06 at Amazon — a $10.47 difference, or 29% more. If you set one price at $40 for both channels, Shopify Payments keeps a 31.8% margin while Amazon keeps 17.6%. At the $50 price, Shopify Payments earns $20.75 and Amazon earns $14.01. That is why the same product can look healthy on your own store and thin on a marketplace.

**Net margin at $40, $50 and $75 (same COGS, shipping, ads and returns)**

| Channel | Margin at $40 | Margin at $50 | Margin at $75 |
| --- | --- | --- | --- |
| Shopify Payments | 31.8% | 42.8% | 57.4% |
| PayPal Checkout | 30.7% | 41.8% | 56.5% |
| TikTok Shop US | 29.4% | 40.2% | 54.6% |
| Etsy | 24.6% | 35.7% | 50.4% |
| eBay | 20.5% | 31.5% | 46.3% |
| Amazon (Individual) | 17.6% | 28.9% | 44.0% |

_Computed as expected revenue (price × 97%) − platform fee − $15 COGS − $6 shipping − 10% of price, divided by expected revenue. Platform fee at each price from PayoutSheetCore 2.0.0 (2026-12-23). Amazon uses the Individual plan ($0.99 per item); at 100 units a month the Professional plan lowers the fee by $0.59 per order._

## How to set a fee-inclusive price in four steps

1. List every percentage cost that applies to the order: platform percentage fee, ad percentage and any payment surcharge. Add them together.
2. List every fixed cost per order: the platform's fixed fee, the listing fee, any per-item fee and the plan fee spread over expected units.
3. Substitute COGS, seller shipping, return rate and target margin into the formula, and solve for price.
4. Round the price to a realistic price point, then re-run the margin with the rounded price to confirm it still clears the target.

For example, the Shopify Payments target of $35.59 rounds to $35.99 or $39.99. At $39.99 the margin is higher than 25%; at $34.99 it falls just below. Rounding up to $36.99 is usually the safer direction because ad costs come in percentages too.

## Which levers move the target most

**Sensitivity of the Shopify Payments target price (base case $35.59)**

| Change | New target price | Effect |
| --- | --- | --- |
| COGS $15 → $18 | $40.60 | +$5.01 |
| Shipping $6 → $8 | $38.93 | +$3.34 |
| Ads 10% → 15% | $38.83 | +$3.24 |
| Returns 3% → 6% | $36.98 | +$1.39 |
| Target margin 25% → 30% | $38.73 | +$3.14 |
| Fixed fee $0.30 → $0.99 | $36.74 | +$1.15 |

_Solved with the same formula, changing one input at a time. Fixed fee $0.99 is the Amazon Individual per-item fee, shown here for the size of its effect._

Ad percentage and COGS move the target price more than the fixed fee. That is useful: negotiate supplier cost first, then ad efficiency, then worry about the per-order fixed fee. The return rate matters less in dollars but is the input most often left out of a price calculation.

## The max buy price: a buying rule for the same product

The same formula works backwards. At a $50 retail price, the max buy price column in the first table shows the highest cost of goods that still leaves a 25% margin: $23.63 at Shopify Payments, $20.18 at Etsy, $18.18 at eBay and $16.89 at Amazon (Individual). If a wholesale offer is above that number, the product cannot hit the target at $50 on that channel without changing price, ads or shipping.

This is the more useful way to use the formula when you are choosing products: calculate the max buy price for each channel at your planned retail price and compare it with the supplier quote. If a supplier quote is $19, it works on Shopify Payments, Etsy and below on eBay, but not on Amazon at $50.

## What the fee-inclusive price leaves out

The formula is a per-order arithmetic model. These costs are outside it.

- **Monthly subscriptions:** Shopify plan fees, Amazon Professional ($39.99/month), Etsy Pattern and app subscriptions are not in the per-order fee; the Amazon Professional row spreads $39.99 over 100 units.
- **Actual return costs:** the return rate reduces expected revenue but does not add return shipping or damaged goods.
- **Chargebacks and reserves:** dispute fees and rolling reserves are separate risks.
- **Taxes and duties:** sales tax, VAT and import duties are excluded from the formula.
- **Discounts and promotions:** a coupon lowers the price while some fees are charged on the pre-discount price on some platforms.
- **Ads beyond the percentage:** fixed ad costs and minimum campaign budgets are not a percentage of price.

_Platform fee pages checked 2026-12-23; the margin scenario is stored in calc.json._

## Where PayoutSheet fits

PayoutSheet's simulator is built around this formula. Enter price, COGS, seller shipping, customer shipping, tax, target margin, ad percentage and return rate, and it returns the break-even price, the target-margin price and the max buy price for each of the seven channels, ranked by net profit. That is the first two tables of this guide in one screen.

The app runs as an offline HTML file: no account, no upload, no tracking, and COGS stays in the browser. Change any input and the price moves with it.

## Fee-inclusive pricing checklist

- Include the fixed fee in the numerator, not only the percentage.
- Use expected revenue after the return rate, not the list price, as the margin base.
- Add ad percentage to the fee percentage in the denominator.
- Check the max buy price at your planned retail price before negotiating with a supplier.
- Round the price up and re-check the margin with the rounded number.

## What to do with these numbers

Pick the row that matches your situation.

### Own store, Shopify Payments

The 25% margin price is $35.59 at $15 COGS and $6 shipping. Round to $36.99 or $39.99 and keep the margin cushion.

### Selling on Etsy or eBay

The same product needs $40.29 on Etsy and $43.54 on eBay for a 25% margin. Price separately by channel rather than using one price everywhere.

### Amazon seller

At $50 the max buy price is $16.89 on the Individual plan ($17.48 on Professional at 100 units). A $19 supplier quote does not clear 25% on Amazon at $50.

### Product sourcing

Compute the max buy price at your planned retail price for each channel; it turns the pricing formula into a supplier negotiation limit.

## Frequently asked questions

### How do you calculate a fee-inclusive price?

Price = (COGS + seller shipping + fixed fee) ÷ ((1 − return rate) × (1 − target margin) − percentage fee − ad percentage). With $15 COGS, $6 shipping, 3% returns, 10% ads and a 25% margin at Shopify Payments: 21.30 ÷ 0.5985 = $35.59.

### What price gives a 25% margin on Etsy or Amazon?

With COGS $15, shipping $6, ads 10% and returns 3%, the price is $40.29 on Etsy (US seller), $43.54 on eBay (most categories) and $46.06 on Amazon's Individual plan. On Shopify Payments or Stripe it is $35.59.

### What is a max buy price?

The highest cost of goods you can pay at a given retail price and still hit your target margin. At a $50 retail price and 25% target margin, the max buy price is $23.63 at Shopify Payments, $20.18 at Etsy, $18.18 at eBay and $16.89 at Amazon's Individual plan.

### Does a 3% return rate change the price?

Yes. Expected revenue is price × (1 − 3%), so the price needed for a 25% margin rises from $34.30 without returns to $35.59 at Shopify Payments. The formula spreads the 3% revenue loss across every order rather than charging it only to refunded orders.

### Should I price the same on every channel?

Usually not. The same product needs $35.59 on Shopify Payments and $46.06 on Amazon for a 25% margin. If you keep one price, the most expensive channel has the thinnest margin — or the product is priced out of the cheapest channel.

## Official sources (checked 2026-12-23)

- **Shopify — Pricing** — [https://www.shopify.com/pricing](https://www.shopify.com/pricing) · 2026-12-23
- **Shopify Help — Payments fees** — [https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments](https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments) · 2026-12-23
- **Etsy Help — Fees and taxes** — [https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy](https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy) · 2026-12-23
- **Etsy Help — Payment processing fees** — [https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy](https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy) · 2026-12-23
- **Amazon — Standard selling fees** — [https://sell.amazon.com/pricing](https://sell.amazon.com/pricing) · 2026-12-23
- **Amazon — Individual vs Professional plan** — [https://sell.amazon.com/blog/amazon-professional-vs-individual-selling-plan](https://sell.amazon.com/blog/amazon-professional-vs-individual-selling-plan) · 2026-12-23
- **eBay — Selling fees** — [https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4364](https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4364) · 2026-12-23
- **TikTok Shop — Referral fees** — [https://seller-us.tiktok.com/university/essay?knowledge_id=5988482086864682&lang=en](https://seller-us.tiktok.com/university/essay?knowledge_id=5988482086864682&lang=en) · 2026-12-23
- **Stripe — Payments pricing** — [https://stripe.com/payments/pricing](https://stripe.com/payments/pricing) · 2026-12-23
- **PayPal — Merchant fees** — [https://www.paypal.com/us/business/paypal-business-fees](https://www.paypal.com/us/business/paypal-business-fees) · 2026-12-23
- **Square — Fees** — [https://squareup.com/us/en/payments/our-fees](https://squareup.com/us/en/payments/our-fees) · 2026-12-23

## Related guides and data

- [Break-Even ROAS by Channel 2027: What Ads Can Cost on a $50 Order](./break-even-roas-ecommerce.html) — guide
- [High-Ticket Ecommerce Fees 2027: What a $150, $250 and $500 Sale Costs](./high-ticket-ecommerce-fees.html) — guide
- [Print-on-Demand Fees and Margins 2027: Printful, Printify and Platform Costs](./print-on-demand-fees-and-margins.html) — guide
- [All PayoutSheet guides](./index.html)
- [PayoutSheet home](../index.html) · [sources.json](../data/sources.json) · [calc.json](../data/calc.json) · [guides.json](../data/guides.json)
