---
title: Derivatives, interest rate and foreign exchange risk
section: core
order: 5
summary: Forwards, futures, options and swaps, option pricing basics, interest rate parity and purchasing power parity, and the hedging tools actually available to a Nepal company under NRB rules.
act: Corporate finance practice; Foreign Exchange (Regulation) Act; NRB foreign exchange directives
refs: ["Interest rate parity", "Purchasing power parity", "Put call parity", "Black Scholes", "NRB forward contract guidelines"]
last_updated: 2026-12-02
last_verified: 2026-12-02
updated_fy: "2083/84"
verify: true
tags: [derivatives, forward, futures, options, swaps, black scholes, interest rate parity, ppp, foreign exchange risk, hedging, nrb]
related: [afm/core/09-formula-sheet, afr/nfrs/04-financial-instruments, law/corporate-laws/06-fitta-and-foreign-exchange]
---

## Key points

- Three exposures: transaction (known foreign currency cash flows), translation (consolidating foreign operations) and economic (long run competitive effect).
- The Nepali rupee is pegged to the Indian rupee (NPR 1.60 = INR 1), so INR exposure is small; USD, EUR and CNY exposures are real and flow through the INR and USD relationship.
- Commercial banks offer forward contracts to Nepal importers and exporters within NRB's directives; exchange traded currency futures and options are not generally available locally. Internal techniques (invoicing in NPR or INR, matching, leading and lagging) matter more. {{verify}}
- Under NFRS 9, hedge accounting is optional and needs documentation at inception.

## Parity relations

Interest rate parity:

$$F_0 = S_0 \times \frac{1 + i_{quote}}{1 + i_{base}}$$

Purchasing power parity:

$$S_1 = S_0 \times \frac{1 + \text{inflation}_{quote}}{1 + \text{inflation}_{base}}$$

International Fisher effect: interest rate differences reflect expected inflation differences.

## Options

| Term | Call | Put |
|---|---|---|
| Right | Buy at the exercise price | Sell at the exercise price |
| Intrinsic value | $\max(S - X, 0)$ | $\max(X - S, 0)$ |

Put call parity: $C + PV(X) = P + S$.

Black Scholes (non dividend stock):

$$C = S N(d_1) - X e^{-rT} N(d_2)$$
$$d_1 = \frac{\ln(S/X) + (r + \sigma^2/2)T}{\sigma\sqrt{T}}, \quad d_2 = d_1 - \sigma\sqrt{T}$$

## Interest rate risk

Tools: forward rate agreements, interest rate futures, options (caps, floors, collars) and swaps. Nepal borrowers face base rate plus premium loans from banks; the base rate changes quarterly, so internal matching and fixed rate negotiation are the practical tools.

## Worked example

An importer must pay USD 1,00,000 in three months. Spot Rs 136 per USD. Three month NPR rate 8 percent a year, USD rate 4 percent a year.

$$F = 136 \times \frac{1 + 0.08/4}{1 + 0.04/4} = 136 \times \frac{1.02}{1.01} = 137.35$$

A forward contract fixes the cost at about Rs 1,37,35,000.

## Common mistakes

- Ignoring that a natural hedge (USD income against USD payments) may make a forward unnecessary.
- Applying hedge accounting without documentation at the start of the hedge.
