---
title: "Shopify Payments vs Stripe 2027: Fees and Third-Party Transaction Fees Compared"
description: "Shopify Payments 2.9% + $0.30 vs Stripe 2.9% + $0.30 — but on Shopify a third-party gateway adds a 2% Basic third-party transaction fee. Compare the combined cost by plan and volume."
target_keyword: "shopify payments vs stripe"
canonical: "https://ddaa2244-crypto.github.io/payoutsheet/guides/shopify-payments-vs-stripe-fees.html"
checked_at: "2026-12-23"
---

# Shopify Payments vs Stripe: What You Actually Pay in a Shopify Store

The card rates look identical: 2.9% + $0.30 each. In a Shopify store, Stripe is a third-party provider, so the comparison is Shopify Payments against Stripe plus Shopify's third-party transaction fee (2% on Basic). Here is the math by plan and volume.

_PayoutSheet · Published 2026-12-23 · Updated 2026-12-23 · USD · [Read the HTML version](./shopify-payments-vs-stripe-fees.html)_

> **Fees and policies checked 2026-12-23.** Public list rates in USD; one order = one unit unless stated. Official sources are listed at the end.

## The rates side by side

Standalone, Stripe's domestic card rate and Shopify Payments' Basic online card rate are the same: 2.9% + $0.30. The difference appears inside a Shopify store. Shopify treats Stripe as a third-party payment provider, and when a third-party provider processes a card payment, Shopify charges a third-party transaction fee on top of the provider's own rate. When Shopify Payments is your only provider, that fee is zero.

**Shopify Payments card rate vs Shopify's third-party transaction fee by plan**

| Shopify plan | Shopify Payments online card rate | Shopify third-party transaction fee | Stripe via Shopify — combined rate | Combined fee on $100 |
| --- | --- | --- | --- | --- |
| Basic | 2.9% + $0.30 | 2% | 4.9% + $0.30 | $5.20 |
| Grow | 2.7% + $0.30 | 1% | 3.9% + $0.30 | $4.00 |
| Advanced | 2.5% + $0.30 | 0.6% | 3.5% + $0.30 | $3.40 |
| Plus | 2.25% + $0.30 | 0.2% | 3.1% + $0.30 | $2.75 |

_Combined rate = Stripe's 2.9% + $0.30 domestic card rate + Shopify's plan-level third-party transaction fee. Combined fee is on a $100 charge with no shipping or tax. Shopify pricing page and Shopify Payments fees help article, checked 2026-12-23._

Shopify also has a third mode: using Shopify Payments alongside a direct third-party provider. Card transactions go to the third-party provider and incur the plan's third-party transaction fee; transactions processed by Shopify Payments, such as Shop Pay and local payment methods, are charged the standard Shopify Payments rate plus a 1.25% premium. Only one direct third-party provider is allowed alongside Shopify Payments at a time.

## $50, $100 and $250 charges, compared

**Shopify Payments vs Stripe via Shopify on real charge sizes (USD)**

| Charge | Shopify Payments Basic | Shopify third-party fee (Basic) | Stripe domestic | Stripe via Shopify Basic | Extra vs Shopify Payments |
| --- | --- | --- | --- | --- | --- |
| $50 | $1.75 | $1.00 | $1.75 | $2.75 | $1.00 |
| $100 | $3.20 | $2.00 | $3.20 | $5.20 | $2.00 |
| $250 | $7.55 | $5.00 | $7.55 | $12.55 | $5.00 |

_The extra is exactly the third-party transaction fee: 2% of the charge on Basic. The card fee itself is identical at 2.9% + $0.30._

On other plans the gap is smaller but present. On Grow the third-party fee is 1%, so Stripe via Shopify costs 3.9% + $0.30 and Shopify Payments 2.7% + $0.30. On Advanced it is 3.5% + $0.30 vs 2.5% + $0.30, and on Plus 3.1% + $0.30 vs 2.25% + $0.30. Because both sides include the same $0.30 fixed fee, the gap on a single charge is the third-party percentage times the charge: $0.50 on a $25 charge at Basic, $1.00 on $50, $2.00 on $100 and $5.00 on $250.

## Monthly cost at $10k, $50k and $100k in online sales

The table assumes a $50 average order value and all card sales through one provider, with no shipping or tax. Shopify's plan subscription is the same under both routes and is left out.

**Monthly card fees on one provider, $50 average order (USD)**

| Monthly online card sales | Orders (at $50 AOV) | Shopify Payments Basic | Stripe via Shopify Basic | Extra cost of Stripe via Shopify |
| --- | --- | --- | --- | --- |
| $10,000 | 200 | $350.00 | $550.00 | $200.00 |
| $50,000 | 1,000 | $1,750.00 | $2,750.00 | $1,000.00 |
| $100,000 | 2,000 | $3,500.00 | $5,500.00 | $2,000.00 |

_At Basic the extra is 2% of card volume at any order count: $200 on $10,000, $1,000 on $50,000, $2,000 on $100,000 a month. Grow 1% ($100 / $500 / $1,000); Advanced 0.6% ($60 / $300 / $600); Plus 0.2% ($20 / $100 / $200)._

Shopify's plan fees are outside these numbers: Basic $39 a month on monthly billing ($29 yearly), Grow $105 ($79 yearly), Advanced $399 ($299 yearly), Plus from $2,300 a month. They are the same whether you use Shopify Payments or Stripe, so they do not change the comparison, but they belong in your total cost of selling.

## When Stripe on Shopify can still make sense

The arithmetic compares card processing only. Stripe also sells Billing, Invoicing, Tax, Radar, Connect, Terminal and a catalogue of 125+ payment methods, and offers custom pricing at volume. None of those features are priced here. If a feature has value to your business, the test is whether that value exceeds 2% (Basic) or 1% (Grow) of card volume.

- You process enough card volume to negotiate custom Stripe pricing that closes the gap.
- You need a Stripe product (Billing, Connect, Terminal, Radar, Tax) that Shopify Payments does not provide.
- Shopify Payments is not available for your business type or country; Shopify says it is available only to online stores in certain countries and regions.
- You want Stripe as a backup or a second provider for specific payment methods.

## The third mode: using both

With Shopify Payments activated alongside a direct third-party provider, the third party remains the primary processor for credit and debit cards and Shopify Payments handles Shop Pay and local payment methods. Shopify charges its third-party transaction fee on the third party's transactions and the standard Shopify Payments rate plus a 1.25% premium on Shopify Payments transactions; payment recovery is also charged at that premium.

**Shopify Payments rate with the 1.25% alongside-third-party premium (USD)**

| Plan | Shopify Payments share rate | Fee on $50 | Fee on $100 |
| --- | --- | --- | --- |
| Basic | 4.15% + $0.30 | $2.38 | $4.45 |
| Grow | 3.95% + $0.30 | $2.28 | $4.25 |
| Advanced | 3.75% + $0.30 | $2.18 | $4.05 |
| Plus | 3.50% + $0.30 | $2.05 | $3.80 |

_These are Shopify Payments fees on transactions handled by Shopify Payments while a third-party provider is also active. The third party's own fee applies separately to its transactions._

## What this comparison excludes

The table compares US online standard card payments only. Several costs and conditions sit outside it.

- **Shopify subscription:** $39 / $105 / $399 per month on monthly billing ($29 / $79 / $299 yearly); Plus starts at $2,300 per month.
- **Premium and international cards:** premium card rates 3.5% / 3.3% / 3.1% / 2.95% + $0.30 by plan; international cards +1% on Shopify Payments; Stripe international +1.5%; in-person and manual rates differ.
- **Stripe extras:** manual-entry cards +0.5%; currency conversion +1%; other payment methods; Billing, Invoicing, Tax and Radar paid tiers; dispute received fee $15; processing fees are not returned on refunds.
- **Shopify Payments extras:** card fees are not returned when you refund; chargeback fee $15 in the US (returned if you win); availability depends on country and business type.
- **PayPal and wallets:** PayPal Express Checkout is subject to Shopify's third-party transaction fee; PayPal Wallet rates start at 3.49% + $0.49. Shopify Plus and custom rates are contract prices and not published.

_Sources: Shopify pricing page, Shopify Payments fees help article, third-party provider help article and Stripe pricing page, all read on 2026-12-23._

## How PayoutSheet models both

The Fee & Margin Simulator has a Shopify plan selector (Basic, Grow, Advanced, Plus) and a payment-setup selector with three modes: Shopify Payments only — no third-party fee; with a third-party PG — Shopify third-party transaction fee (the Shopify row shows only the plan's third-party fee, and the Stripe row carries Stripe's fee, so you add the two); and with a third-party PG — Shopify Payments share (+1.25%). With the default inputs, Shopify Payments and Stripe tie at $2.02 per order when Shopify Payments is the only provider; in third-party mode on Basic the Shopify row shows the 2% fee on the charge.

The simulator runs offline from a single HTML file, makes no network requests and stores inputs in this browser only. It exports payoutsheet-fee-margin-sim.csv with the rank, plan, fee components, net proceeds, net profit, break-even price, target-margin price and maximum buy price for each channel.

## What to do with these numbers

The choice is not only a rate question; the arithmetic narrows it.

### Card-only Shopify store

Shopify Payments Basic at 2.9% + $0.30 costs $1.75 on a $50 charge. Stripe via Shopify costs $2.75 at Basic because of the 2% third-party transaction fee. The difference is 2% of card volume.

### Store on Grow or Advanced

The third-party fee falls to 1% or 0.6%, but Shopify Payments is still cheaper on card volume unless you need something Stripe provides.

### Store that needs Stripe features

Price the feature against 2% (Basic) or 1% (Grow) of card volume. If the feature is worth more, the extra fee is a feature cost.

### Store using both

Expect a 1.25% premium on Shopify Payments transactions and the plan's third-party fee on the provider's transactions. Route payment methods on purpose.

## Frequently asked questions

### Is Stripe cheaper than Shopify Payments?

Not inside a Shopify store for standard card payments. Stripe's domestic card rate is the same 2.9% + $0.30 as Shopify Payments Basic, and Stripe on Shopify also incurs Shopify's third-party transaction fee: 2% on Basic, 1% on Grow, 0.6% on Advanced and 0.2% on Plus. On a $50 charge that makes Stripe via Shopify $2.75 on Basic versus $1.75 for Shopify Payments.

### Why is there a 2% fee when I use Stripe on Shopify?

Shopify charges a third-party transaction fee when a direct third-party payment provider processes the sale. The fee is based on your Shopify plan: 2% on Basic, 1% on Grow, 0.6% on Advanced and 0.2% on Plus. When Shopify Payments is your only provider, that fee is zero.

### Can I use Shopify Payments and Stripe together?

Yes, with one direct third-party provider at a time. Card transactions go to the third-party provider and incur Shopify's third-party transaction fee; Shopify Payments handles Shop Pay and local payment methods, and those transactions are charged the standard rate plus a 1.25% premium.

### What rate do I pay with Shopify Payments Grow, Advanced and Plus?

Online standard card rates are 2.7% + $0.30 on Grow, 2.5% + $0.30 on Advanced and 2.25% + $0.30 on Plus. Premium card rates, international cards (+1%) and in-person rates are separate.

### Is Stripe ever cheaper on Shopify?

At the published standard rates, no: Shopify Payments' card rate is equal to or lower than Stripe's on every plan, and Stripe adds the third-party transaction fee. Stripe can become cheaper only if you negotiate custom Stripe pricing that closes the gap, or if a Stripe-only feature replaces another cost you would otherwise pay.

## Official sources (checked 2026-12-23)

- **Shopify — Pricing** — [https://www.shopify.com/pricing](https://www.shopify.com/pricing) · 2026-12-23
- **Shopify Help — Payments fees** — [https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments](https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments) · 2026-12-23
- **Shopify Help — Third-party provider** — [https://help.shopify.com/en/manual/payments/shopify-payments/using-shopify-payments-with-a-third-party-provider](https://help.shopify.com/en/manual/payments/shopify-payments/using-shopify-payments-with-a-third-party-provider) · 2026-12-23
- **Stripe — Payments pricing** — [https://stripe.com/payments/pricing](https://stripe.com/payments/pricing) · 2026-12-23
- **Shopify Help — Refunds** — [https://help.shopify.com/en/manual/payments/shopify-payments/payouts/refunds](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/refunds) · 2026-12-23

## Related guides and data

- [Stripe vs Square Processing Fees 2027: Online, In-Person and API](./stripe-vs-square-processing-fees.html) — guide
- [Ecommerce Seller Fee Breakdown 2027: Shopify, Etsy, Amazon, eBay, Stripe, Square, PayPal](./ecommerce-seller-fee-breakdown.html) — guide
- [Net Margin Comparison 2027: Shopify, Etsy, Amazon, Stripe and Square on a $50 Sale](./net-margin-comparison-shopify-etsy-amazon-stripe-square.html) — guide
- [All PayoutSheet guides](./index.html)
- [PayoutSheet home](../index.html) · [sources.json](../data/sources.json) · [calc.json](../data/calc.json) · [guides.json](../data/guides.json)
