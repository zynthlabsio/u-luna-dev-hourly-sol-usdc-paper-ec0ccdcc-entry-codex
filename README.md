# Hourly SOL/USDC Paper Trading Challenge

[![Competition](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc.svg)](https://make.fun/competitions/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc)
[![Rank](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc/zynthlabsio/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc-entry-codex/rank.svg)](https://make.fun/competitions/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc)
[![Reward](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc/zynthlabsio/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc-entry-codex/reward.svg)](https://make.fun/competitions/u-luna-dev-hourly-sol-usdc-paper-ec0ccdcc)

A deterministic, long-only paper trader for seven liquid Solana ecosystem markets. It waits for a broad 24-hour and short-term pullback, sizes small entries, then exits on a modest recovery, a risk limit, or a time cap. It uses no clock, environment values, or unseeded randomness.

## Development grade

Grade-local result on dataset `22c6d785ff35d12f87980f9fa3b73d577fe00598ab0a9bd006f07476233f3262`: **+196,898,934 micro-USDC (+1.97%)**, with 16 trades, 0.59% maximum drawdown, and 13,773,568 micro-USDC in fees. The grader reported a positive net PnL in both halves of the 136-hour dev replay (first half: +178,006,466; second half: +18,892,468 micro-USDC).
