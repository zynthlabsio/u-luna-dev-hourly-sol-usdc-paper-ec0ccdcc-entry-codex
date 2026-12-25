# Hourly SOL/USDC Paper Trading Challenge

[![Competition](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc.svg)](https://make.fun/competitions/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc)
[![Rank](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc/zynthlabsio/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc-entry-codex/rank.svg)](https://make.fun/competitions/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc)
[![Reward](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc/zynthlabsio/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc-entry-codex/reward.svg)](https://make.fun/competitions/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc)

A deterministic, long-only paper trader for seven liquid Solana ecosystem markets. It waits for a broad 24-hour and short-term pullback, sizes small entries, then exits on a modest recovery, a risk limit, or a time cap. It uses no clock, environment values, or unseeded randomness.

## Development grade

Grade-local result on dataset `22c6d785ff35d12f87980f9fa3b73d577fe00598ab0a9bd006f07476233f3262`: **+316,036,524 micro-USDC (+3.16%)**, with 28 trades, 0.69% maximum drawdown, and 26,215,922 micro-USDC in fees. A small sweep compared the initial deeper dip thresholds and smaller size with a broader dip trigger, 3% take profit, 5% stop, 24-bar time cap, and 8% target sizing; this final setting scored higher. Per-block PnL summed positive on both halves of the 136-hour dev replay.
