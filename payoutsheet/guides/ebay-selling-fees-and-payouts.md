---
title: "eBay Selling Fees and Payouts 2027: Final Value Fee, Categories and Credits"
description: "eBay seller fees checked 2026-12-23: 13.6% final value fee plus the $0.30/$0.40 per-order fee, category rates, insertion fees, international fee, fee credits and payout timing."
target_keyword: "ebay selling fees"
canonical: "https://ddaa2244-crypto.github.io/payoutsheet/guides/ebay-selling-fees-and-payouts.html"
checked_at: "2026-12-23"
---

# eBay Selling Fees and Payouts: Final Value Fees, Categories, Refunds and Timing

eBay charges a final value fee on the total amount of the sale, plus a fixed per-order fee — and it credits part of those fees back when you refund a buyer. Here is how the fee is built, by category, and when the payout lands.

_PayoutSheet · Published 2026-12-23 · Updated 2026-12-23 · USD · [Read the HTML version](./ebay-selling-fees-and-payouts.html)_

> **Fees and policies checked 2026-12-23.** Public list rates in USD; one order = one unit unless stated. Official sources are listed at the end.

## The two fees on a typical eBay sale

eBay's Selling fees page describes two main charge types: an insertion fee when you create a listing, and a final value fee when the item sells. Each month you get up to 250 zero-insertion-fee listings; after that an insertion fee of $0.35 per listing applies. Fixed-price Good 'Til Cancelled listings renew monthly and count toward the allowance.

The final value fee is a percentage of the total amount of the sale plus a per-order fee. The total includes the item price, handling charges, shipping collected from the buyer (with a few exceptions), sales tax and other applicable fees. The per-order fee is $0.30 when the order is $10.00 or less and $0.40 when it is over $10.00. eBay manages the payment itself, so there is no third-party processing percentage on top — the final value fee already covers card processing.

**eBay final value fee by category (official, checked 2026-12-23)**

| Category | Final value fee | Fee on a $50 item (PayoutSheet) |
| --- | --- | --- |
| Most categories | 13.6% up to $7,500 per item; 2.35% above $7,500 | $7.20 |
| Books, Movies & Music | 15.3% up to $7,500; 2.35% above | $8.05 |
| Coins & Paper Money / select Collectibles | 13.25% up to $7,500; 2.35% above | $7.03 |
| Jewelry & Watches | 15% up to $5,000; 9% above | $7.90 |
| Watches, Parts & Accessories | 15% to $1,000; 6.5% to $7,500; 3% above | $7.90 |
| Women's Bags & Handbags | 15% up to $2,000; 9% above | $7.90 |
| Guitars & Basses | 6.7% up to $7,500; 2.35% above | $3.75 |
| Athletic Shoes | 13.6% under $150; 8% at $150 or more (no per-order fee) | $7.20 |

_Sources: eBay — Selling fees and eBay — Managed payments fees (checked 2026-12-23). The $50 column comes from the PayoutSheet engine at a $50 pure-fee input (no tax, shipping or ads)._

## Worked examples: $10, $15, $50, $100 and $250

Because there is a fixed per-order fee, the effective rate falls as the order rises, then steps up at $10.00. A $10 order costs $1.66: 13.6% is $1.36 plus the $0.30 per-order fee on orders of $10 or less. A $15 order costs $2.44: 13.6% is $2.04 and the per-order fee steps to $0.40. At $50 the fee is $7.20, at $100 it is $14.00, and at $250 it is $34.40.

**eBay fee at five price points (most categories, pure fee)**

| Item price | Final value fee % | Per-order fee | Total fee | Effective rate |
| --- | --- | --- | --- | --- |
| $10 | $1.36 | $0.30 | $1.66 | 16.60% |
| $15 | $2.04 | $0.40 | $2.44 | 16.27% |
| $50 | $6.80 | $0.40 | $7.20 | 14.40% |
| $100 | $13.60 | $0.40 | $14.00 | 14.00% |
| $250 | $34.00 | $0.40 | $34.40 | 13.76% |

_Calculated with PayoutSheetCore 2.0.0 on 2026-12-23. The step from $0.30 to $0.40 happens when the order total passes $10.00._

**Citation-ready: eBay vs five other channels at $50 and $250**

| Channel | Fee on $50 | Fee on $250 | Share of $50 |
| --- | --- | --- | --- |
| Shopify Payments (Basic) | $1.75 | $7.55 | 3.50% |
| Stripe | $1.75 | $7.55 | 3.50% |
| PayPal Checkout | $2.24 | $9.22 | 4.48% |
| TikTok Shop US | $3.00 | $15.00 | 6.00% |
| Etsy (US seller) | $5.20 | $24.20 | 10.40% |
| eBay (most categories) | $7.20 | $34.40 | 14.40% |
| Amazon (Home & Kitchen, Individual) | $8.49 | $38.49 | 16.98% |

_PayoutSheet v2 engine, 2026-12-23; inputs in calc.json. Amazon includes its $0.99 Individual per-item fee._

## Refund fee credits: what comes back

eBay's Fee credits page says a seller may be eligible for a credit of some or all fees when a buyer receives a refund. For partial refunds the credit is proportional to the amount refunded. For a full refund of every item when the buyer returns the order for a buyer-side reason — ordered by mistake, changed mind, doesn't fit, found a better price — eBay credits both the category variable final value fee and the per-order fixed amount.

**eBay fee credits on a $50 refund by reason**

| Situation | Variable fee credited | Per-order fee credited | Fee kept on $50 |
| --- | --- | --- | --- |
| Buyer-reason full refund through eBay | $6.80 (100%) | $0.40 (100%) | $0.00 |
| Item defective / not as described, full refund | $6.80 (100%) | Not credited | $0.40 |
| Seller cancels: out of stock or damaged | $6.80 (100%) | Not credited | $0.40 |
| Refund sent outside eBay (e.g. PayPal) | None | None | $7.20 |

_Source: eBay Help — Fee credits (checked 2026-12-23). Credits are proportional for partial refunds; the per-order credit can take up to 10 days to appear._

The practical difference is the $0.40 per-order fee. It is small on a single order, but 100 refunds a year at the fixed fee is $40 that never comes back. More important: a refund sent outside eBay's refund flow gets no credit at all, so always use the Send refund flow on eBay even when a buyer asks for PayPal.

## The international fee and currency

For a US-registered seller, eBay's Selling fees page says an international fee of 1.65% of the total amount of the sale applies when the delivery address or the buyer's registered address is outside the US, unless the listing uses eBay International Shipping. It is stacked on the final value fee, so an international order in a 13.6% category costs about 15.25% plus the $0.40 per-order fee.

For refunds where eBay performed the currency conversion, the Fee credits page says the exchange rate used at the time of the original transaction applies if the refund is issued within 120 days. eBay sets the exchange rate; it does not publish a separate conversion percentage on the US fee page.

## When eBay pays out

eBay's managed payments page says funds from a sale are made available within 2 business days after the buyer's payment is confirmed, and sellers can choose daily, weekly, fortnightly or monthly payouts. eBay deducts its selling fees and costs before paying out. Once eBay initiates a payout, the bank usually takes 1 to 3 more business days.

Holds can delay a payout: check the Payments tab in Seller Hub for available, processing and on-hold amounts. Because fees are taken before the payout, the number you see in the bank is already net of final value fees, insertion fees, promoted-listing fees and store subscription fees.

## What the final value fee leaves out

These costs are real on eBay but are not part of the final value fee.

- **Promoted Listings and Store subscriptions:** ad fees and store subscription charges are separate; Promoted Listings fees are deducted from sales proceeds.
- **Insertion fees after the allowance:** $0.35 per listing once the 250 zero-fee listings for the month are used.
- **Optional listing upgrades:** subtitle, bold, gallery plus, reserve price and international site visibility carry their own prices.
- **Performance surcharges:** additional final value fees apply to below-standard sellers, and a payment dispute with a seller-fault finding carries a $20 dispute fee (US).
- **Regulatory operating fee:** applies in some countries and is not part of the US final value fee.
- **Sales tax:** eBay collects and remits marketplace tax; it is inside the 'total amount of the sale' that the fee is charged on.

_eBay Help — Selling fees, Fee credits and Payment disputes, checked 2026-12-23._

## Where PayoutSheet fits

PayoutSheet's 7-channel simulator includes eBay with nine category rate cards, the $0.30/$0.40 per-order step and the $7,500 tier. It also reconciles eBay transaction reports and payout reports offline from the CSV you export from Seller Hub, comparing expected net with the amount reported as paid. Because eBay deducts fees from sales proceeds before paying out, the bank line is never the item price; PayoutSheet labels the gap instead of spreading it across SKUs.

## eBay fee checklist

- Use the category rate, not 13.6% blindly: books are 15.3%, guitars 6.7%, athletic shoes drop to 8% at $150 or more.
- Remember the per-order fee steps from $0.30 to $0.40 once the order passes $10.00.
- Price shipping into the fee base: the total amount of the sale includes shipping and sales tax.
- If you sell internationally, add the 1.65% international fee unless you use eBay International Shipping.
- Refund through eBay's Send refund flow to keep the variable fee credit and, for buyer-reason returns, the $0.40.

## What to do with these numbers

Pick the row that matches your situation.

### Low-price items under $10

The $0.30 per-order fee is charged instead of $0.40, but on a $10 item 13.6% + $0.30 is still 13.6% of price plus 3% of price in fixed cost. Bundle to clear $10.

### Books or media

At 15.3% the rate is 1.7 points above most categories. Factor that into buy prices, because the final value fee is charged on the whole sale including shipping.

### High-ticket jewelry or watches

The rate drops above $5,000 (jewelry 9%) or tiers on watches. Confirm the bracket that applies to the total sale price per item.

### Frequent refunds

Use eBay's refund flow every time. A refund sent outside eBay gets no fee credit, and a seller-fault refund keeps the $0.40 per-order fee.

## Frequently asked questions

### What is the eBay final value fee in 2027?

For most categories it is 13.6% of the total amount of the sale up to $7,500 per item plus a per-order fee of $0.30 if the order is $10.00 or less, or $0.40 if it is over $10.00. Some categories differ: books 15.3%, coins 13.25%, jewelry 15%, guitars 6.7%, athletic shoes 8% at $150 or more.

### Does eBay charge the final value fee on shipping and sales tax?

Yes. eBay's page says the total amount of the sale includes item price, handling charges, shipping collected from the buyer (with limited exceptions), sales tax and other applicable fees.

### Do I get eBay fees back if I refund a buyer?

You can get fee credits proportional to the refund. On a full buyer-reason refund through eBay's refund flow, both the variable final value fee and the per-order fee are credited. On a defective-item refund or a seller cancellation, the variable fee is credited but the per-order fee is not. Refunds sent outside eBay get no credit.

### What is the eBay international fee for US sellers?

1.65% of the total amount of the sale when the delivery address or the buyer's registered address is outside the US, unless the listing uses eBay International Shipping. It is charged on top of the final value fee.

### When does eBay pay out?

eBay makes funds available within 2 business days after the buyer's payment is confirmed. Payouts can be scheduled daily, weekly, fortnightly or monthly (or on demand), and the bank usually takes 1 to 3 more business days. Selling fees and costs are deducted before the payout.

## Official sources (checked 2026-12-23)

- **eBay — Selling fees** — [https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4364](https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4364) · 2026-12-23
- **eBay Help — Fee credits** — [https://www.ebay.com/help/selling/fees-credits-invoices/fee-credits?id=4128](https://www.ebay.com/help/selling/fees-credits-invoices/fee-credits?id=4128) · 2026-12-23
- **eBay Help — Payouts** — [https://www.ebay.com/help/selling/getting-paid/payouts-work-managed-payments-sellers?id=4814](https://www.ebay.com/help/selling/getting-paid/payouts-work-managed-payments-sellers?id=4814) · 2026-12-23
- **eBay — eBay is managing payments (payouts)** — [https://pages.ebay.com/ebay-is-managing-payments/](https://pages.ebay.com/ebay-is-managing-payments/) · 2026-12-23
- **eBay — Managed payments fees** — [https://export.ebay.com/sea-en/fees-regulations-policies/seller-fees/selling-fees-for-managed-payments-sellers/](https://export.ebay.com/sea-en/fees-regulations-policies/seller-fees/selling-fees-for-managed-payments-sellers/) · 2026-12-23
- **eBay Help — International fees for eBay global sellers** — [https://www.ebay.com/help/selling/fees-credits-invoices/international-fees-ebay-global-sellers?id=5224](https://www.ebay.com/help/selling/fees-credits-invoices/international-fees-ebay-global-sellers?id=5224) · 2026-12-23
- **eBay Help — Payment disputes** — [https://www.ebay.com/help/fees-billing/refunds-disputes-payments/handling-payment-disputes-managed-payments-seller?id=4799](https://www.ebay.com/help/fees-billing/refunds-disputes-payments/handling-payment-disputes-managed-payments-seller?id=4799) · 2026-12-23
- **Shopify — Pricing** — [https://www.shopify.com/pricing](https://www.shopify.com/pricing) · 2026-12-23
- **Etsy Help — Fees and taxes** — [https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy](https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy) · 2026-12-23
- **Amazon — Standard selling fees** — [https://sell.amazon.com/pricing](https://sell.amazon.com/pricing) · 2026-12-23
- **PayPal — Merchant fees** — [https://www.paypal.com/us/business/paypal-business-fees](https://www.paypal.com/us/business/paypal-business-fees) · 2026-12-23
- **TikTok Shop — Referral fees** — [https://seller-us.tiktok.com/university/essay?knowledge_id=5988482086864682&lang=en](https://seller-us.tiktok.com/university/essay?knowledge_id=5988482086864682&lang=en) · 2026-12-23

## Related guides and data

- [TikTok Shop US Seller Fees 2027: Referral Fee, Affiliate and Payouts](./tiktok-shop-us-seller-fees.html) — guide
- [Refund Fees by Platform 2027: What Shopify, Stripe, PayPal, Etsy, eBay and Amazon Keep](./refund-fees-by-platform.html) — guide
- [High-Ticket Ecommerce Fees 2027: What a $150, $250 and $500 Sale Costs](./high-ticket-ecommerce-fees.html) — guide
- [All PayoutSheet guides](./index.html)
- [PayoutSheet home](../index.html) · [sources.json](../data/sources.json) · [calc.json](../data/calc.json) · [guides.json](../data/guides.json)
