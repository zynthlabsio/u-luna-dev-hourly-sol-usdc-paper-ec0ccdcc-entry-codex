import { runBars, type BarsState, type Batch, type OrderInput } from './vendor/makefun-bars.ts';

const HISTORY = 25;
const DIP_24H = -0.055;
const DIP_6H = -0.012;
const TAKE_PROFIT = 0.035;
const STOP_LOSS = -0.055;
const MAX_HOLD = 26;
const COOLDOWN = 6;
const TARGET_WEIGHT = 750;
const MAX_SLIPPAGE_BPS = 100;

type Track = { closes: bigint[]; enteredAt: number | null; lastExit: number };
const tracks = new Map<string, Track>();

function trackFor(symbol: string): Track {
  let track = tracks.get(symbol);
  if (!track) {
    track = { closes: [], enteredAt: null, lastExit: -1000000 };
    tracks.set(symbol, track);
  }
  return track;
}

function returnOver(closes: bigint[], bars: number): number | null {
  if (closes.length <= bars) return null;
  const before = Number(closes[closes.length - 1 - bars]);
  const now = Number(closes[closes.length - 1]);
  return before > 0 ? now / before - 1 : null;
}

function onBatch(state: BarsState, batch: Batch): OrderInput[] {
  const orders: OrderInput[] = [];
  const barBySymbol = new Map(batch.bars.map((bar) => [bar.symbol, bar]));

  for (const symbolInfo of state.hello.symbols) {
    const symbol = symbolInfo.symbol;
    const bar = barBySymbol.get(symbol);
    if (!bar) continue;
    const track = trackFor(symbol);
    track.closes.push(BigInt(bar.c));
    if (track.closes.length > HISTORY + 1) track.closes.shift();

    const position = state.positions.get(symbol);
    if (position) {
      if (track.enteredAt === null) track.enteredAt = batch.seq;
      const value = state.value(symbol, position.qty);
      const pnl = Number(value) / Number(position.cost) - 1;
      const age = batch.seq - track.enteredAt;
      if (pnl >= TAKE_PROFIT || pnl <= STOP_LOSS || age >= MAX_HOLD) {
        orders.push({ side: 'sell', symbol, qty: position.qty, max_slippage_bps: MAX_SLIPPAGE_BPS });
        track.enteredAt = null;
        track.lastExit = batch.seq;
      }
      continue;
    }
    track.enteredAt = null;
    if (state.warmingUp || batch.seq - track.lastExit < COOLDOWN || orders.length >= state.hello.caps.max_orders_per_bar) continue;
    const r24 = returnOver(track.closes, 24);
    const r6 = returnOver(track.closes, 6);
    if (r24 === null || r6 === null || r24 > DIP_24H || r6 > DIP_6H) continue;
    if (state.positions.size >= state.hello.caps.max_open_positions) continue;

    const reserve = state.equity * BigInt(TARGET_WEIGHT) / 10000n;
    const room = state.weightRoom(symbol);
    let notional = [reserve, room, state.cash * 9800n / 10000n].reduce((a, b) => a < b ? a : b);
    const impact = state.impactBps(symbol, notional);
    if (notional < BigInt(state.hello.fees.min_notional_quote_units) || impact === null || impact > 50n) continue;
    orders.push({ side: 'buy', symbol, notional_quote_units: notional, max_slippage_bps: MAX_SLIPPAGE_BPS });
    track.enteredAt = batch.seq + 1;
  }
  return orders;
}

await runBars({ onBatch });
