---
title: "Chargeback Fees and Reserve Holds 2027: Shopify, Stripe, Square, PayPal, Etsy and Amazon"
description: "What a chargeback costs on each platform as of 2026-12-23: dispute fees, who returns them if you win, which platforms charge nothing, and how rolling reserves hold your cash."
target_keyword: "chargeback fees and reserve holds"
canonical: "https://ddaa2244-crypto.github.io/payoutsheet/guides/chargeback-fees-and-reserve-holds.html"
checked_at: "2026-12-23"
---

# Chargeback Fees and Reserve Holds: What Each Platform Charges and Holds Back

A chargeback is the disputed amount plus a fee plus, on some accounts, a reserve that holds a percentage of every sale for 30 to 120 days. Here are the published numbers, what is not published, and how to model the cash hit.

_PayoutSheet · Published 2026-12-23 · Updated 2026-12-23 · USD · [Read the HTML version](./chargeback-fees-and-reserve-holds.html)_

> **Fees and policies checked 2026-12-23.** Public list rates in USD; one order = one unit unless stated. Official sources are listed at the end.

## What a chargeback actually costs

A chargeback reverses the payment. The disputed amount leaves your balance, a fee is often charged in the same step, and on some accounts a reserve holds part of every sale for a set period. The fee is visible; the reserve changes how much cash you have because it delays money already earned.

The platforms use different words: Stripe charges a dispute fee, PayPal a chargeback fee plus a separate dispute fee, Square no dispute management fee, and eBay a dispute fee when the seller is found responsible. Etsy's fee pages list no chargeback fee, and Amazon's marketplace selling fee page lists none.

## Chargeback and dispute fees by platform

**Chargeback and dispute fees, US accounts (checked 2026-12-23)**

| Platform | Fee (USD) | Returned if you win? | Notes |
| --- | --- | --- | --- |
| Shopify Payments | $15 per chargeback | Yes, the fee is returned if you win | Disputed amount and fee are withdrawn immediately. |
| Stripe | $15 dispute received; $15 countered if you respond manually | Countered fee is returned for won disputes; received fee is charged per dispute | Smart Disputes: 30% of the disputed amount, only if you win; received fee still applies. |
| Square | $0 dispute management fee | No fee is charged | Square covers the fee for every dispute it works with the seller to challenge. Processing fees are not refunded if you lose. |
| PayPal | $20 chargeback fee; $15 standard dispute fee; $30 high-volume dispute fee | Chargeback fee waived under Seller Protection; standard dispute fee reimbursed if you win; high-volume fee is not | Chargeback fee applies to card chargebacks outside a buyer's PayPal account or guest checkout. |
| eBay | $20 dispute fee when the seller is found responsible | Waived if you accept and refund, or if eligible for payment dispute seller protections | Disputed amount can be held up to 90 days while the dispute is open. |
| Etsy | No chargeback fee listed on Etsy's fee pages | Not published | A chargeback is recovered as a debit from your Payment account. |
| Amazon (marketplace) | No per-chargeback fee listed on the standard selling fee page | Not published | Chargebacks and A-to-z claims affect reserves and performance. Amazon Pay, the separate off-Amazon checkout, publishes its own disputed chargeback fee. |

_USD list amounts from US fee and help pages, checked 2026-12-23. Where a platform publishes no chargeback fee, the table says so rather than inserting a number._

## Reserve types and typical terms

A reserve holds part of your balance to cover future refunds and disputes. It is not a fee and not a loss. Terms are set per account after a risk review, so the examples below show the design, not a rate to expect.

**Reserve designs and published examples (checked 2026-12-23)**

| Platform | Reserve types | Published examples | Release |
| --- | --- | --- | --- |
| Shopify Payments | Fixed amount or percentage; manual review or automatic | Fixed $1,000 for 120 days; or 10% of each transaction for 120 days | At the end of the period, remaining funds are returned in full (less disputes or refunds). |
| Stripe | Fixed reserve with a release date, or rolling reserve | Usually 30 to 90 days; support page illustrates 25% on a 30-day rolling window | Fixed: on the release date. Rolling: each transaction's share is released when it leaves the window. |
| PayPal | Rolling, minimum or jumpstart reserve | Rolling example: 10% of each day's receipts held 90 days (day 1 funds released on day 91) | On the schedule in the reserve terms; minimum reserves reviewed within every 180 days. |
| Etsy | Payment account reserve: a percentage of each new sale for a period shown in your account | Percentage and holding time vary; Etsy says most reserves are removed within 90 days | When tracking shows in transit, or after the default holding period; funds available at 6pm ET on the release day. |
| Amazon | Account-level reserve withheld from each settlement; delivery-date deferred transactions | Settlements every 14 days; Amazon says it typically reserves funds for 7 days on deliveries | When the deferral or reserve period ends and the transaction is released for a settlement. |
| Square | Square says standard and custom transfer schedules have no transfer limits and it does not hold funds by amount, frequency or type | A disputed amount is held immediately when the dispute is opened | Held disputed funds are released if the dispute is resolved in your favour. |

_Reserve terms are risk-based and set per account; these are platform examples, not standard rates. Square may debit the linked bank account if the Square balance cannot cover a dispute._

### Worked cash example: a rolling reserve on $30,000 a month

At $30,000 a month in card sales, about $1,000 a day, a rolling reserve holds daily sales × percentage × holding days. That is the cash you cannot spend yet.

**Cash held by different rolling reserves at $1,000 a day in sales**

| Reserve terms | Calculation | Cash held at steady state |
| --- | --- | --- |
| 10% for 90 days (PayPal's example pattern) | $1,000 × 10% × 90 | $9,000 |
| 10% for 120 days (Shopify Payments' example pattern) | $1,000 × 10% × 120 | $12,000 |
| 30% for 45 days | $1,000 × 30% × 45 | $13,500 |

_Illustrative arithmetic on stated assumptions. Each day's held amount is released after its own window; it is a delay, not an expense._

## The $60 chargeback, by platform

On one $60 order charged back and lost: Shopify Payments costs $75 ($60 + a $15 fee), returned if you win. Stripe costs $75, plus $15 if you respond manually; the countered fee is returned if you win, the received fee is not. Square costs $60 with no dispute fee. PayPal is $60 + a $20 chargeback fee (waived under Seller Protection) or a $15 standard dispute fee (reimbursed if you win; the $30 high-volume fee is not). eBay is $60 + a $20 dispute fee when found responsible. Etsy debits $60 with no published chargeback fee; Amazon's marketplace page lists no per-chargeback fee.

At 500 orders a month, a $60 average order and a 1% chargeback rate, five chargebacks mean $300 of disputed revenue plus $75 of Shopify Payments fees if all are lost — $375 before the cost of the goods.

## How a reserve changes cash planning

- Separate Pending from Reserve: Pending is money waiting for its payout date; Reserve is money held for a term.
- Book a reserve as a transfer to restricted cash, not an expense.
- Add the full steady-state reserve, not this month's deduction, to your working capital forecast. Square can debit your linked bank account if its balance is short.

## What is not published

Several of these numbers are account-specific or absent from the fee pages. Do not treat an example as your rate.

- **Shopify Payments:** the reserve amount and duration come from a risk assessment; the $1,000/120-day and 10%/120-day figures are examples in Shopify's help article.
- **Stripe and PayPal:** reserve terms are communicated before placement and vary by account; PayPal risk holds generally last up to 21 days and up to 180 days if disputed.
- **Etsy, Amazon and eBay:** Etsy's reserve percentage and period vary by account; the marketplace selling fee pages list no per-chargeback fee. eBay's $20 dispute fee applies to ebay.com listings; EU sites charge none.

_Official pages linked below were read on 2026-12-23. Reserve terms can change after a risk review._

## Where PayoutSheet fits

PayoutSheet reads the Shopify Payments, Amazon settlement and eBay transaction CSVs you export. Chargeback lines, chargeback fees and reserve movements are labelled: a reserve is flagged as a timing hold, not a loss, and chargeback fees exported as adjustment are matched by date and amount. It does not connect to Stripe, Square or PayPal and does not predict a reserve. It is an offline HTML file; payoutsheet-reconciliation.csv gives a line-by-line view.

## What to do with these numbers

Match the response to your situation.

### New store

Expect a possible early reserve and a 21-day PayPal hold. Keep a cash buffer for the first 90 days.

### Store with a 1% chargeback rate

Losing the sale costs more than the fee. Track disputes by reason and respond inside the platform's window; winning returns the disputed amount and, at Shopify, the fee.

### Store with an active reserve

Book the reserve as restricted cash, note its release date, and add the full steady-state amount to your working capital forecast.

### Bookkeeper or agency

Separate disputed amounts, fees and reserve movements in the ledger. Do not expense a reserve hold; it reverses when released.

## Frequently asked questions

### Are chargeback fees refundable?

It depends. Shopify Payments returns the chargeback fee if you win. Stripe returns the $15 countered fee for a won dispute but charges the $15 dispute received fee per dispute. PayPal reimburses the standard dispute fee if you win and waives the chargeback fee under Seller Protection, but not the high-volume fee. Square charges no dispute management fee.

### Does Square charge a chargeback fee?

No. Square says there are no fees for dispute management services for chargebacks. The disputed amount is held immediately, and processing fees are not refunded if the dispute is lost.

### How long does a reserve last?

It varies. Shopify Payments illustrates 120-day reserves; Stripe says reserves are normally 30 to 90 days; PayPal gives a 90-day rolling example; Etsy says most are removed within 90 days. Check your dashboard or reserve notice.

### What is the difference between a PayPal chargeback fee and a dispute fee?

PayPal lists a $20 chargeback fee for card chargebacks outside a buyer's PayPal account or guest checkout, and a separate dispute fee of $15 standard or $30 high volume for claims through PayPal. The chargeback fee can be waived under Seller Protection; the standard dispute fee is reimbursed if you win.

### Does Amazon charge a chargeback fee on marketplace orders?

Amazon's standard selling fee page lists referral and selling plan fees and does not publish a per-chargeback fee. Chargebacks and A-to-z claims affect account reserves and performance. Amazon Pay, the separate checkout for your own site, publishes its own disputed chargeback fee.

## Official sources (checked 2026-12-23)

- **Shopify Help — Responding to chargebacks** — [https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process](https://help.shopify.com/en/manual/payments/chargebacks/chargeback-process) · 2026-12-23
- **Shopify Help — Reserves** — [https://help.shopify.com/en/manual/payments/shopify-payments/payouts/reserves](https://help.shopify.com/en/manual/payments/shopify-payments/payouts/reserves) · 2026-12-23
- **Stripe — Payments pricing** — [https://stripe.com/payments/pricing](https://stripe.com/payments/pricing) · 2026-12-23
- **Stripe Docs — Disputes** — [https://docs.stripe.com/disputes](https://docs.stripe.com/disputes) · 2026-12-23
- **Stripe Support — Reserves** — [https://support.stripe.com/topics/reserves](https://support.stripe.com/topics/reserves) · 2026-12-23
- **Square Support — Payment disputes** — [https://squareup.com/help/us/en/article/3882-payment-disputes-walkthrough](https://squareup.com/help/us/en/article/3882-payment-disputes-walkthrough) · 2026-12-23
- **PayPal — Merchant fees** — [https://www.paypal.com/us/business/paypal-business-fees](https://www.paypal.com/us/business/paypal-business-fees) · 2026-12-23
- **PayPal — Account reserves** — [https://www.paypal.com/us/brc/article/account-reserves](https://www.paypal.com/us/brc/article/account-reserves) · 2026-12-23
- **PayPal — Dispute fee** — [https://www.paypal.com/us/cshelp/article/what-is-the-paypal-dispute-fee-and-why-was-i-charged-one-help349](https://www.paypal.com/us/cshelp/article/what-is-the-paypal-dispute-fee-and-why-was-i-charged-one-help349) · 2026-12-23
- **Etsy Help — Chargebacks** — [https://help.etsy.com/hc/en-us/articles/4403482405527-Chargebacks-on-Etsy](https://help.etsy.com/hc/en-us/articles/4403482405527-Chargebacks-on-Etsy) · 2026-12-23
- **Etsy Help — Payment account reserve** — [https://help.etsy.com/hc/en-us/articles/360058722214-What-is-a-Payment-Account-Reserve](https://help.etsy.com/hc/en-us/articles/360058722214-What-is-a-Payment-Account-Reserve) · 2026-12-23
- **Amazon — Standard selling fees** — [https://sell.amazon.com/pricing](https://sell.amazon.com/pricing) · 2026-12-23
- **eBay — Managed payments fees** — [https://export.ebay.com/sea-en/fees-regulations-policies/seller-fees/selling-fees-for-managed-payments-sellers/](https://export.ebay.com/sea-en/fees-regulations-policies/seller-fees/selling-fees-for-managed-payments-sellers/) · 2026-12-23

## Related guides and data

- [Shopify Payout Reconciliation: Match Payouts, Fees and Refunds (2027)](./shopify-payout-reconciliation.html) — guide
- [Settlement Timing and Payout Schedules 2027: Shopify, Stripe, Square, Etsy, Amazon, eBay](./payment-settlement-timing.html) — guide
- [Ecommerce Seller Fee Breakdown 2027: Shopify, Etsy, Amazon, eBay, Stripe, Square, PayPal](./ecommerce-seller-fee-breakdown.html) — guide
- [All PayoutSheet guides](./index.html)
- [PayoutSheet home](../index.html) · [sources.json](../data/sources.json) · [calc.json](../data/calc.json) · [guides.json](../data/guides.json)
