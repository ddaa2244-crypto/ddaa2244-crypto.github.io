---
title: "Shopify Payout Reconciliation: Match Payouts, Fees and Refunds (2027)"
description: "How to reconcile Shopify Payments payouts to orders, fees, refunds, chargebacks and reserves: the payout formula, a worked example, common causes of gaps and a CSV checklist."
target_keyword: "shopify payout reconciliation"
canonical: "https://ddaa2244-crypto.github.io/payoutsheet/guides/shopify-payout-reconciliation.html"
checked_at: "2026-12-23"
---

# Shopify Payout Reconciliation: How to Match Payouts to Orders, Fees and Refunds

A payout is not your sales. It is charges minus fees, refunds, chargebacks and adjustments, plus or minus reserves. Here is how to reconcile a Shopify Payments payout to the cent, and what to do when it does not tie.

_PayoutSheet · Published 2026-12-23 · Updated 2026-12-23 · USD · [Read the HTML version](./shopify-payout-reconciliation.html)_

> **Fees and policies checked 2026-12-23.** Public list rates in USD; one order = one unit unless stated. Official sources are listed at the end.

## Why the payout never equals your sales

A Shopify Payments payout is a settlement of many transactions, not a report of sales. Shopify's payout details page breaks a payout into charges, refunds, adjustments, fees, reserves and retried payouts, and the Payouts page lists Pending and Reserve amounts separately. A $49.99 charge on Monday lands in one payout with its fee; a refund issued on Wednesday can land in the next payout, and a chargeback can arrive a week later with a fee attached. That is why the bank number differs from the Orders page.

Reconciliation proves every cent between those two numbers: classify each transaction row by type, sum the types, and compare the expected net with the payout amount the platform reports. A gap should have a cause — pending, reserve, timing — or be flagged as unexplained.

**What a Shopify Payments payout can contain**

| Payout line | CSV type | What it does to the payout |
| --- | --- | --- |
| Charge | `charge` | Adds a payment made by a customer. |
| Refund | `refund` | Subtracts a refund you issued. |
| Refund failure | `refund_failure` | Adds back a refund that could not be completed. |
| Chargeback | `chargeback` | Subtracts the disputed amount. |
| Chargeback won | `chargeback won` | Adds back a disputed amount resolved in your favour. |
| Chargeback fee | `adjustment` | Subtracts the bank's chargeback fee; CSV files label it adjustment. |
| Reserved funds | `reserved_funds` | Moves money into or out of a reserve. |
| Adjustment | `adjustment` | Adds or removes credits, fees and corrections. |
| Marketplace sales tax | `marketplace sales tax` | Deducts or returns tax collected on a marketplace channel. |
| Bill payment | `bill payment` | Deducts a Shopify bill paid from your balance. |

_Source: Shopify Help Center — payout details (checked 2026-12-23). CSV types can be less specific than the Payouts page; a chargeback fee is exported as adjustment, so match it by date and amount._

## The payout reconciliation formula

Expected net for one payout is the sum of the lines above, bounded by payout ID or payout date, because a payout includes only transactions that settled before its cutoff.

- Add charges, refund failures, chargeback-won amounts and any credit adjustments.
- Subtract refunds, chargebacks, chargeback fees, fees, bill payments, marketplace tax and any debit adjustments.
- Add or subtract reserve movements for the period. A reserve hold or release is a transfer, not revenue and not an expense.
- Compare the result with the payout amount on the Payouts page — the amount Shopify sends to your bank.
- Compare the payout date with the bank line: a payout typically takes 1 to 3 business days to arrive after it is sent, so a late bank line is timing, not a gap.

### The four buckets to check first

- Fees: the card rate applied to the charge, plus the fixed fee and any third-party transaction fee.
- Refunds: use the refund date, not the order date. A refund posts to the next available payout.
- Chargebacks: the disputed amount and the fee are withdrawn together; if you win, both are returned.
- Reserves and Pending: money that has not been sent yet is not missing.

## A worked example with fictional numbers

A fictional month; these figures are illustrative and do not come from a real store.

**Fictional Shopify payout reconciliation — one month, USD**

| Payout line | Amount | Running total |
| --- | --- | --- |
| Charges | $6,240.00 | $6,240.00 |
| Fees | −$181.00 | $6,059.00 |
| Refunds | −$420.00 | $5,639.00 |
| Chargeback | −$79.00 | $5,560.00 |
| Chargeback fee | −$15.00 | $5,545.00 |
| Reserve held | −$600.00 | $4,945.00 |
| Expected payout | — | $4,945.00 |
| Actual payout reported | — | $4,930.00 |
| Gap | — | −$15.00 |

_Illustrative figures only. A $15 gap equals one US chargeback fee. Check the adjustments list for a second chargeback fee before treating it as an unexplained gap._

A gap that matches a known fee is the most common case: check the adjustments list first. If it remains after every adjustment is matched, export the transactions for that payout and find the row with no counterpart. Do not round it away — a $15 difference that repeats every month is a real cost.

## Common reasons a Shopify payout does not match

- Pending funds: a charge captured after the payout cutoff belongs to the next payout. The Payouts page shows it as Pending.
- Reserve: a fixed amount or a percentage held for a set period. It lowers the payout now and is returned at the end of the term, less any disputes or refunds covered by it.
- Refund timing: refunds are deducted from your next available payout and can post later than the original charge; a refund that fails returns as refund_failure.
- Chargeback and chargeback-fee timing: both are withdrawn when the bank opens the chargeback; if you win, both are returned.
- Adjustments: promotional credits, anomaly debits, marketplace tax reversals and other items with the adjustment type.
- Multi-currency or multiple business entities: payouts can be separated by currency and entity, so do not add across them.
- Third-party gateways: payments processed by another provider are not part of your Shopify Payments payout and may carry Shopify's third-party transaction fee.
- Bank timing: the payout date is when Shopify sends the money; the bank can take 1 to 3 business days to show it.

## How to reconcile step by step

1. In Shopify admin, open Finance > Payouts > View payouts and note the payout date, ID and amount.
2. Open View transactions, export the CSV for that payout or date range, and add the Payouts export for the reported paid total.
3. Group rows by payout ID or date, then sum charges, fees, refunds, chargebacks, adjustments and reserved funds.
4. Calculate expected net and compare it with the payout amount.
5. Classify each difference as Pending, Reserve, timing or Unexplained.
6. Match payouts to bank deposits 1 to 3 business days later so a bank delay is not booked as a loss.
7. Only then move to SKU profit: add a SKU column or a COGS table if you need unit economics, because the payout report does not attribute revenue to products.

## What this reconciliation does not cover

The formula ties a payout to the transaction rows in the export. These items sit outside it.

- **Excluded from the payout sum:** sales tax collected and remitted, shipping label purchases, Shopify bills and apps charged separately, and third-party gateway payouts.
- **Not published:** Shopify does not publish the formula used to set a reserve amount; the reserve examples are illustrations, not standard terms.
- **Multi-currency and multi-entity:** payouts are separated by currency and legal entity, so totals are not added across them.

_Shopify's payout details and reserves help pages were read on 2026-12-23._

## Where PayoutSheet fits

PayoutSheet is an offline HTML tool that reads the CSV files you already export: for Shopify, the Shopify Payments transactions CSV and the Payouts export. It sums each transaction type, compares the expected net with the amount the file reports as paid, and labels the difference: Pending, On hold, Reserve or Unexplained gap. Rows with no order or SKU stay separate instead of being spread across products.

The Shopify Payments export has no SKU column by default, so those rows stay unattributed unless your file has a SKU column or you map one in the Column mapping panel. COGS is stored in this browser only (localStorage key payoutsheet.cogs.v1) and is never uploaded. The app makes no network requests, has no account and no tracking, and exports payoutsheet-reconciliation.csv and payoutsheet-sku-pnl.csv. It is free today; paid tiers are plans, not offers.

## Month-end reconciliation checklist

- Every payout for the month has a matching bank deposit within 1 to 3 business days.
- Every chargeback has a matching fee and a status: open, won or lost.
- Reserve movements are recorded as transfers, not expenses; Pending amounts are carried into next month.
- Refunds issued after the cutoff are matched to the payout that deducted them.
- Adjustments are named; anything unnamed goes on the open list.
- SKU profit uses only attributed rows; account-level costs are not guessed across products.

## What to do with these numbers

Pick the row that matches your situation; the arithmetic is the same in every case.

### One store, quick check

Export the month's transactions, sum by type and compare with the payout. If the difference is Pending or Reserve, book it as timing rather than a loss.

### Multiple channels

Keep each channel's payout separate. Do not net one channel's gap against another's; each platform settles on its own schedule.

### High chargeback volume

Track chargeback fees as their own line and watch for a reserve. A reserve reduces the cash you can plan with even when sales are steady.

### Bookkeeper or agency

Ask for the payout export and the transactions export together. The payout total is the control number and the transaction rows are the evidence.

## Frequently asked questions

### Why is my Shopify payout lower than my sales?

Because a payout is net of card fees, refunds, chargebacks, chargeback fees, adjustments and any reserve held, and because some sales are still pending. It also includes only transactions that settled before the payout cutoff. Compare the payout with the sum of those lines, not with gross sales.

### What does Pending mean on the Shopify Payouts page?

Pending is money that has been captured but not yet added to a scheduled payout, and it does not include reserved funds. It can still change before the payout is sent because of refunds, chargebacks, reserves, adjustments or processing updates.

### How do refunds affect Shopify Payments fees?

Shopify says no additional transaction fee is charged when you process a refund, but the original credit card transaction fee is not refunded to you. The refunded amount is deducted from your next available payout.

### Where is the chargeback fee in the transactions CSV?

CSV files can label a chargeback fee as adjustment even though the Payouts page shows a separate Chargeback Fee line. Match the date and amount to the Payouts page to identify it.

### Does the Shopify Payments transactions export include SKU?

Not by default. Add a SKU (and optionally Quantity) column to your export, or map a column by hand in a tool that supports mapping. Without a SKU, rows can still reconcile, but they cannot be attributed to products.

## Official sources (checked 2026-12-23)

- **Shopify Help — Payout details** — [https://help.shopify.com/en/manual/payments/shopify-payments/payouts/view-details](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/view-details) · 2026-12-23
- **Shopify Help — Payments payouts** — [https://help.shopify.com/en/manual/payments/shopify-payments/payouts](https://help.shopify.com/en/manual/payments/shopify-payments/payouts) · 2026-12-23
- **Shopify Help — Payout timing** — [https://help.shopify.com/en/manual/payments/shopify-payments/payouts/payout-timing](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/payout-timing) · 2026-12-23
- **Shopify Help — Reserves** — [https://help.shopify.com/en/manual/payments/shopify-payments/payouts/reserves](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/reserves) · 2026-12-23
- **Shopify Help — Chargebacks** — [https://help.shopify.com/en/manual/payments/chargebacks](https://help.shopify.com/en/manual/payments/chargebacks) · 2026-12-23
- **Shopify Help — Responding to chargebacks** — [https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process) · 2026-12-23
- **Shopify Help — Refunds** — [https://help.shopify.com/en/manual/payments/shopify-payments/payouts/refunds](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/refunds) · 2026-12-23
- **Shopify — Pricing** — [https://www.shopify.com/pricing](https://www.shopify.com/pricing) · 2026-12-23
- **Shopify Help — Payments fees** — [https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments](https://help.shopify.com/en/manual/payments/shopify-payments/onboarding/cost-of-shopify-payments) · 2026-12-23
- **Shopify Help — Third-party provider** — [https://help.shopify.com/en/manual/payments/shopify-payments/using-shopify-payments-with-a-third-party-provider](https://help.shopify.com/en/manual/payments/shopify-payments/using-shopify-payments-with-a-third-party-provider) · 2026-12-23

## Related guides and data

- [Ecommerce Seller Fee Breakdown 2027: Shopify, Etsy, Amazon, eBay, Stripe, Square, PayPal](./ecommerce-seller-fee-breakdown.html) — guide
- [Settlement Timing and Payout Schedules 2027: Shopify, Stripe, Square, Etsy, Amazon, eBay](./payment-settlement-timing.html) — guide
- [Chargeback Fees and Reserve Holds 2027: Shopify, Stripe, Square, PayPal, Etsy and Amazon](./chargeback-fees-and-reserve-holds.html) — guide
- [All PayoutSheet guides](./index.html)
- [PayoutSheet home](../index.html) · [sources.json](../data/sources.json) · [calc.json](../data/calc.json) · [guides.json](../data/guides.json)
