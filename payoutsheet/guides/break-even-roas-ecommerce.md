---
title: "Break-Even ROAS by Channel 2027: What Ads Can Cost on a $50 Order"
description: "Break-even ROAS checked 2026-12-23 on a $50 product with $15 COGS: 1.88 at Shopify or Stripe, 1.92 PayPal, 1.98 TikTok, 2.17 Etsy, 2.39 eBay and 2.55 Amazon, plus ROAS for a 20% margin."
target_keyword: "break even roas ecommerce"
canonical: "https://ddaa2244-crypto.github.io/payoutsheet/guides/break-even-roas-ecommerce.html"
checked_at: "2026-12-23"
---

# Break-Even ROAS by Channel: What You Can Spend on Ads for a $50 Order

Break-even ROAS is the return on ad spend at which profit is zero. The same $50 product needs 1.88 at Shopify Payments and 2.55 at Amazon — a 36% difference in how much ad budget each channel can carry.

_PayoutSheet · Published 2026-12-23 · Updated 2026-12-23 · USD · [Read the HTML version](./break-even-roas-ecommerce.html)_

> **Fees and policies checked 2026-12-23.** Public list rates in USD; one order = one unit unless stated. Official sources are listed at the end.

## What break-even ROAS means

ROAS is revenue divided by ad spend. Break-even ROAS is the number at which your ad spend exactly consumes the profit you would make before ads — profit is zero, not negative. A break-even ROAS of 2.00 means every $1 of ads must bring $2 of revenue; a ROAS above 2.00 is profit, below it is a loss.

The number depends on the channel because the platform fee reduces the contribution each order can make. On a $50 product with $15 cost of goods, $6 seller shipping and a 3% return rate, the expected revenue per order is $48.50 (the engine applies the 3% return rate to revenue). Subtract the platform fee, COGS and shipping, and what remains is the most you can spend on ads for that order before profit hits zero.

Formula: **Break-even ROAS = Expected revenue per order ÷ (Expected revenue − platform fee − COGS − seller shipping)**. At Shopify Payments: 48.50 ÷ (48.50 − 1.75 − 15 − 6) = 48.50 ÷ 25.75 = 1.88.

**Citation-ready: break-even ROAS on a $50 product (COGS $15, shipping $6, returns 3%)**

| Channel | Platform fee | Contribution before ads | Break-even CAC | Break-even ROAS |
| --- | --- | --- | --- | --- |
| Shopify Payments (Basic) | $1.75 | $25.75 | $25.75 | 1.88 |
| Stripe | $1.75 | $25.75 | $25.75 | 1.88 |
| PayPal Checkout | $2.24 | $25.26 | $25.26 | 1.92 |
| TikTok Shop US | $3.00 | $24.50 | $24.50 | 1.98 |
| Etsy (US seller) | $5.20 | $22.30 | $22.30 | 2.17 |
| eBay (most categories) | $7.20 | $20.30 | $20.30 | 2.39 |
| Amazon (Home & Kitchen, Individual) | $8.49 | $19.01 | $19.01 | 2.55 |

_Calculated from PayoutSheetCore 2.0.0 outputs (checked 2026-12-23): expected revenue $48.50 = $50 × (1 − 3% returns). Contribution = 48.50 − fee − $15 COGS − $6 shipping. Break-even ROAS = 48.50 ÷ contribution. Inputs in calc.json._

## ROAS needed to keep a 20% net margin

Break-even is the floor, not the goal. If you want 20% net margin on expected revenue ($9.70 per order), the ad budget is the contribution minus $9.70. The required ROAS rises accordingly: Shopify Payments 3.02, PayPal 3.12, TikTok 3.28, Etsy 3.85, eBay 4.58 and Amazon 5.21.

**Ad budget and ROAS needed for a 20% net margin**

| Channel | Ad spend for 20% margin | ROAS for 20% margin | Monthly ad budget at 100 orders |
| --- | --- | --- | --- |
| Shopify Payments / Stripe | $16.05 | 3.02 | $1,605.00 |
| PayPal Checkout | $15.56 | 3.12 | $1,556.00 |
| TikTok Shop US | $14.80 | 3.28 | $1,480.00 |
| Etsy | $12.60 | 3.85 | $1,260.00 |
| eBay | $10.60 | 4.58 | $1,060.00 |
| Amazon (Individual) | $9.31 | 5.21 | $931.00 |

_Same $50/$15/$6 inputs. Ad budget for 20% margin = contribution − 20% × $48.50 ($9.70). ROAS = 48.50 ÷ ad budget._

## Worked example: $2,000 of ads on 100 orders

Suppose you sell 100 units at $50 and spend $2,000 on ads. Revenue is $5,000, so ROAS is 2.50. At Shopify Payments the contribution before ads is $25.75 × 100 = $2,575; after $2,000 of ads the profit is $575. At Amazon's Individual plan the contribution is $19.01 × 100 = $1,901; the same $2,000 of ads leaves a loss of $99. The same product, the same ad campaign and the same ROAS are profitable on one channel and unprofitable on the other.

With Amazon Professional ($39.99/month spread over 100 units), the Amazon fee falls from $8.49 to $7.90 per order. Contribution becomes 48.50 − 7.90 − 21 = $19.60, break-even ROAS 48.50 ÷ 19.60 = 2.47, and the $2,000 campaign still loses $40. The plan fee narrows the gap; it does not close it at ROAS 2.50.

## What 10% ads as a share of price looks like

If you set ads at 10% of the $50 price ($5 per order), the margin scenario in the PayoutSheet engine gives net profit per order after ads of $20.75 at Shopify Payments, $20.26 at PayPal, $19.50 at TikTok, $17.30 at Etsy, $15.30 at eBay and $14.01 at Amazon (Individual). In ROAS terms, $5 of ads on $48.50 of expected revenue is a ROAS of 9.70 — comfortably above the break-even numbers above, which is why 10% ads is a safe default only when your actual ROAS is near 10.

**Net profit per order with ad spend at 10% of price ($5)**

| Channel | Fee | Net profit after $5 ads | Net margin |
| --- | --- | --- | --- |
| Shopify Payments | $1.75 | $20.75 | 42.8% |
| PayPal Checkout | $2.24 | $20.26 | 41.8% |
| TikTok Shop US | $3.00 | $19.50 | 40.2% |
| Etsy | $5.20 | $17.30 | 35.7% |
| eBay | $7.20 | $15.30 | 31.5% |
| Amazon (Individual) | $8.49 | $14.01 | 28.9% |
| Amazon (Professional at 100 units) | $7.90 | $14.60 | 30.1% |

_PayoutSheet v2 engine margin_50 scenario (price $50, COGS $15, shipping $6, ads 10% of price, returns 3%, target margin 25%), checked 2026-12-23._

## Why the channel changes the number

Two things move the break-even ROAS. The first is the percentage fee: Etsy's 6.5% transaction fee plus 3% processing plus $0.25 and $0.20 is $5.20 on a $50 order, against $1.75 at Shopify Payments. The second is the fixed fee: on a $50 order the per-order fixed fees are small ($0.30–$0.49, plus Amazon's $0.99 per item), but at low order values they become the dominant cost. On a $20 product the break-even gap between channels widens because the fixed fees take a larger share.

Return rate amplifies the difference. Each returned order leaves the platform fee behind on Shopify, Stripe, PayPal and Square, so a higher return rate lowers the contribution without lowering the fee. At 3% returns the expected revenue is $48.50; at 10% returns it would be $45.00 and the Shopify break-even ROAS would rise to 45.00 ÷ 22.25 = 2.02.

## What the break-even ROAS does not include

These costs are outside the $50/$15/$6 model.

- **Fixed ad costs:** agency fees, creative production, software subscriptions and minimum daily budgets are not per-order costs.
- **Ad spend on returned orders:** the model assumes ad spend scales with expected revenue; in practice you also paid for clicks that returned.
- **Marketplace ad programs:** Etsy Offsite Ads, Amazon Sponsored Products and TikTok Shop Ads are not the same as your own ad budget and carry their own rates.
- **Fulfilment and shipping variance:** actual shipping can differ from the $6 input, and FBA fulfilment fees are separate from the Amazon referral fee.
- **Taxes:** sales tax and VAT are excluded from the model.
- **Cost changes:** COGS and fee rates change; re-check the rate before setting a bid cap.

_Platform fee pages checked 2026-12-23; model inputs are in calc.json._

## Where PayoutSheet fits

PayoutSheet's simulator takes an ad percentage or a fixed ad cost per order and shows net profit per order, break-even price and target-margin price for all seven channels at once. Set the ad input to 0 and the net profit column is the contribution before ads — divide expected revenue by it and you have the break-even ROAS. That is how the table above was built.

The app is an offline HTML file with no upload and no tracking; COGS stays in the browser. The calculation is stored in calc.json so you can change the price, shipping or return rate and re-run.

## Break-even ROAS checklist

- Use expected revenue after returns, not gross price, as the numerator.
- Subtract the platform fee, COGS and seller shipping before dividing; the order matters.
- Set your bid cap at the break-even ROAS, and your target at the ROAS that leaves the margin you want.
- Compare channels at the same COGS and shipping: the fee alone moves break-even ROAS by up to 36%.
- Check the per-order fixed fee if your price is under $25; it dominates there.

## What to do with these numbers

Pick the row that matches your situation.

### Own store, Shopify Payments

Break-even ROAS 1.88 and 3.02 for a 20% margin. At ROAS 2.50 the $50 product is comfortably profitable.

### Etsy or eBay seller

Break-even 2.17 on Etsy and 2.39 on eBay. If your ads run at 2.50, Etsy still earns a small margin; eBay is near break-even.

### Amazon seller

Break-even 2.55 on Individual (2.47 on Professional at 100 units). At ROAS 2.50 the same campaign loses money.

### TikTok or creator ads

Break-even 1.98 before affiliate commission. A 15% affiliate fee adds $7.50 per $50 order, lifting contribution to $17.00 and break-even ROAS to 48.50 ÷ 17.00 = 2.85.

## Frequently asked questions

### What is break-even ROAS?

Break-even ROAS is the revenue-to-ad-spend ratio at which profit is zero: your ad spend equals the contribution before ads. On a $50 product with $15 COGS, $6 shipping and 3% returns, break-even ROAS is 1.88 at Shopify Payments and 2.55 at Amazon's Individual plan.

### How do you calculate break-even ROAS from platform fees?

Expected revenue per order ÷ (expected revenue − platform fee − COGS − seller shipping). With $50 price and 3% returns, expected revenue is $48.50; at Shopify Payments the fee is $1.75, so 48.50 ÷ (48.50 − 1.75 − 15 − 6) = 48.50 ÷ 25.75 = 1.88.

### What ROAS do I need for a 20% profit margin?

Subtract the target margin from the contribution before ads, then divide expected revenue by what remains. On a $50 order that is ROAS 3.02 at Shopify Payments, 3.12 at PayPal, 3.28 at TikTok, 3.85 at Etsy, 4.58 at eBay and 5.21 at Amazon.

### Does Amazon's Professional plan change the break-even ROAS?

Yes, slightly. At 100 units a month the $39.99 plan fee reduces the Amazon fee from $8.49 to $7.90 on a $50 order, lifting contribution from $19.01 to $19.60 and lowering break-even ROAS from 2.55 to 2.47.

### Why is break-even ROAS different on each platform?

Because each platform fee reduces the contribution before ads. Shopify Payments takes $1.75 on a $50 order and Amazon's Individual plan takes $8.49, so Amazon needs 36% more ROAS to break even on the same product.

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

- [Fee-Inclusive Pricing 2027: Price a Product to Hit a 25% Margin on Any Channel](./fee-inclusive-pricing-formula.html) — guide
- [Print-on-Demand Fees and Margins 2027: Printful, Printify and Platform Costs](./print-on-demand-fees-and-margins.html) — guide
- [High-Ticket Ecommerce Fees 2027: What a $150, $250 and $500 Sale Costs](./high-ticket-ecommerce-fees.html) — guide
- [All PayoutSheet guides](./index.html)
- [PayoutSheet home](../index.html) · [sources.json](../data/sources.json) · [calc.json](../data/calc.json) · [guides.json](../data/guides.json)
