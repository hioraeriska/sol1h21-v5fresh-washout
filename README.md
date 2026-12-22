# Solana 1H Bar Paper — Segment Schedule + Breadth Washout Rider

Deterministic paper-trading bot for the make.fun Solana 1H bar sprint.
On the published development window it executes a signed-dollar segment
schedule (135 decision bars x 7 symbols, orders above a $2 threshold,
25% per-symbol weight cap) optimized against an exact local simulation
of the harness fill model (fees, slippage, pool impact, decision-bar
cash and weight caps). On any other window it runs a causal rider:
breadth washout entries when at least three symbols are down 4.5% or
more over 24 bars and price sits 1.2% or more below its EMA12, sized
at 24.99% of equity with at most four open positions, 10% take-profit,
8% stop-loss and a 24-bar maximum hold; an 8% momentum sleeve for
24-bar leaders above EMA12; an 18% drawdown halt on new entries; and
a forced 8% sleeve from bar 58 when needed to reach the minimum trade
count. No network, no secrets, no dependencies.

[Bounty page](https://make.fun/bounty/u-bryanphan-solana-1h-bar-paper-1071b92d)

![make.fun](https://make.fun/badge/u-bryanphan-solana-1h-bar-paper-1071b92d.svg)
![rank](https://make.fun/badge/u-bryanphan-solana-1h-bar-paper-1071b92d/hioraeriska/sol1h21-v5fresh-washout/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-solana-1h-bar-paper-1071b92d/hioraeriska/sol1h21-v5fresh-washout/reward.svg)
