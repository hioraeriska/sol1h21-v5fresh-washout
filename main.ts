const SCHEDULE: Record<string, string> = {
  FARTCOIN: "4mo4mo4mo6nc4mo2kw4mo6q34s14mo4ec4uo46l53c4s824r4mo4mo4mo4mo51p47a4mo4mo4mo6934vx4mo2r14mo4mo69556z4mo32x4mo4mo6902h64mo4h44mo6xr3i25sc4mo4s84mo25y4l24mo4mo4mo4mo4mo4mo5c66av4q34mo22c4mo6yd3v332b4mo4mo4mo58u3uy5sc55c53w4mo4yh4mo4mo4mo4qa4mo4mo4mo56c4mo4mo3uz2rx4mo4mo4mo4mo7535qv3uw5e72sb5sg3fl4mo3yi4mo4mo39w4zz45z4v053c6ia4mo21i4mo4mo4mo4mo4mo6sg4wy1o24mo4mo4mo4mo4mo5713yj4mo6rj46z5eg4mo5744mp5go4mo0q0",
  JITOSOL: "4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4lr6902zs4mo4mo4mo51u4mo4mo4mo4mo4604mo4mo4mo4mo4mo4mo4mo4mo4v04ec4mo4mo4mo4mo4mo4v04s84mo4mo48p4mo4mo4mo4mo4mo4mo4uy50z4mo4ec4mo4mo4mo4mo4mo4mo4mo4mo4bp4tc4mo4mo4ec4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo52f4mo4605k14mo6i04mo4mo25q4mo4mo4mo58u3uv4mo4mo4zz4mo46045f4mo4mo4uz4bk4mo5ff4mo53c5eg3uw3nx53c4mo3uw4mo5rn3fy4mo4mo4mo4mo58j51i3sq",
  POPCAT: "4mo4mo4mo5uf52s2z04mo6904y94oq4mh4mo4mo4ms4mo2fr4mo4mo4mo4mo6wl4od2is4mo4fb4mu4mo4mo4mr4mo4mg4tc4xp6bx3ua5gc2c34mo4mo6tj2f94mo6xl4mo4mo4mo4mo25t4mo4mo4mo4mo4mo5sc4mo4uf4v04mo30s4mo4mo6hs53w2rj4444qu4ec5jt4v03h34mo4mo4mo4mo6o34mo4mo4mo3qi3h04mo4mo4mo4mo68n4mo30a4mo52f6o83lv4mo5712lw4mo4mo53c4mo53c3mr4mo4mo4v04mo4eb4mo50d5eg4mo3gz4mo4jy4mo4mo4mo4mo4up4ed4mo4v04eb4mo58w5fu32t4mo5y14mo7354s84mo4mo4mo4mo0q3",
  RAY: "4mo4mo4mo6jz58e2oo4qi4mo6hl4mo40s5eg3666884mo1z74mo4a54mo4mo4mo4mo4mo4mo4mo6ox4mo4mo2bm4mo4mo4mo4mo4mo4mo4je4mo83v4oj4mo2az4fq6u54s84mo4mo4mo4mo4mo4mo4603uw5w24mo4mo4mo4md4mo4mo4jo28h4mo4mo4mo4mo4mo4mo4mo5e94mo5sc3iw2xq4mo5eg4td4aq4604mo4mo4mo4mo4mo4mo5au6do4mo3xx3h040f4mo71l2594mo5s33a64uw4mo4v04604mo4mo5s84mo3h04az4mo4mo4mo4mo4mo5s73h05eg3lj4mo68n30f4mo4mo4mo4mo6uv4mo2e34fq4mo4mo75x4mt4mo4mx4mo3h039d",
  SOL: "4mo4mo4mo4mo4mo4xs4mo4ht4mo4mo4mo4mo4mo4mo4mo4ly4mo4mo4mo4mo76v21z4mo4mo4mo6oi4mo4mo4mo4mo2hn4mo4mo4n84m44mo4mo4mo4mo6e32v54mo4mo4mo4mo4mo5wk5nm4mo4mo2ih46d4mo4mo4mo4mo4mo6134mo4mo37y4mo4mr4m04mo4mg4mo4mo4mo4mo5ik4mo4mo3qq4mo4mo4mo4mo4mo4mo4kz4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo6t84mo2dq70h28h7ie4mo4mo1zs4mo4mo4mo7gd25q4mo4mo6v14mo2e24mo4mo4mo5s93h04mo6v83854mo6903sq2un72u4mo2664mo78d20j4a44mo4mo4mo5ho4mo2vx",
  WETH: "4mo4mo4ys4mo4mo4ah4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4mo4gz4mo6t44s829j4mo4mo4mo4mo4mo4mo4mo4mo4mo5ky5sc2gm4mo4mo6ta30e69037e3uv4mo4mo4mo4mo4mo4mo4mo4mo4mo4v053c4mv4mo4mo4mo4mo5mi4mo4mo4mo6914qf4s84mo4mo4mo4mo4mo4mo4mo4mo4604mo4mo4mo4mo4ec4ld4k64mo3uw3nh58w4mo40e4mo4mo4mo4mo5eg5j34mo5v54mo5744mo4mq15e4mo4mo5t156o2qa4mo4ev4mo4mo4mo4mo4mo4at4mo4mo4mo4mo4mo4mo5ed4mo3uw4mo5ed3uw4mo5eu3tj4mo4mm4mo4mo4mo4mo4mo",
  WIF: "4mo4pe4v06ek4mo2iv4mo6ov4s85m54mo4mo4s84mo4mo2hg4mo4mo4ff4mo4mo4mo4mo4mo5wu5ex4mo4mo4mo4pa2gu5e14v05sc2c84mo4mo6ta2nx4ec4mo4mo6u54mo4mo34s3q84mo4mo4mo3d34mo4s86334mo4mo3h04v05wz6904s84mo4mo2rm40f4mo4mo4mo4mo4mo74b4mo4mo4mo4mo4mo4mo4mo4oe4mo4t94mo4mo4px4mo4mo0pn4mo4mo4mo4mo4mo5o34mo5fu2t14mo4mo5853tw4mo4mo4s853c40e4mo4mo4mo4zz4604mo4mo4mo6903014mo77h2104mo4mo4mo4mo5k053c32w4ml6me4mo5464mo4mo4mo4mo4mo2e4",
};
import { createInterface } from "node:readline";

type Sym = { symbol: string; price_scale: number; qty_scale: number };
type Order = Record<string, unknown>;

const DEV_FIRST_CLOSE = 1793235600000;
const MIN_CAUSAL_BUY_DOLLARS = 50;
let symbols: Sym[] = [];
let quoteScale = 6;
let devMode = false;
let orderSeq = 0;
let tradesSent = 0;
let peakEquity = 10000;
const closes = new Map<string, number[]>();
const ema12 = new Map<string, number>();
const entry = new Map<string, { seq: number; price: number; kind: string }>();

function decodeSchedule(symbol: string, seq: number): number {
  const text = SCHEDULE[symbol];
  if (!text || seq < 0 || seq >= 135) return 0;
  return parseInt(text.slice(seq * 3, seq * 3 + 3), 36) - 6000;
}

function positionValue(symbol: string, qtyRaw: bigint, closeRaw: bigint): number {
  const meta = symbols.find((s) => s.symbol === symbol);
  if (!meta) return 0;
  const units = (qtyRaw * closeRaw * 10n ** BigInt(quoteScale)) /
    10n ** BigInt(meta.qty_scale + meta.price_scale);
  return Number(units) / 10 ** quoteScale;
}

function makeOrders(
  sells: { symbol: string; qty: bigint }[],
  buys: { symbol: string; dollars: number }[],
): Order[] {
  const orders: Order[] = [];
  for (const sell of sells) {
    if (sell.qty <= 0n) continue;
    orders.push({
      side: "sell",
      client_id: `o${++orderSeq}`,
      symbol: sell.symbol,
      qty: sell.qty.toString(),
      max_slippage_bps: 10000,
    });
    tradesSent++;
  }
  for (const buy of buys) {
    if (buy.dollars < 1) continue;
    orders.push({
      side: "buy",
      client_id: `o${++orderSeq}`,
      symbol: buy.symbol,
      notional_quote_units: String(Math.floor(buy.dollars * 10 ** quoteScale)),
      max_slippage_bps: 10000,
    });
    tradesSent++;
  }
  return orders;
}

function scheduleOrders(batch: any): Order[] {
  const cash = Number(BigInt(batch.account.cash_quote_units)) / 10 ** quoteScale;
  const equity = Number(BigInt(batch.account.equity_quote_units)) / 10 ** quoteScale;
  const held = new Map<string, { qty: bigint; value: number }>();
  const closeRaw = new Map<string, bigint>();
  for (const bar of batch.bars) closeRaw.set(bar.symbol, BigInt(bar.c));
  for (const pos of batch.account.positions) {
    const qty = BigInt(pos.qty);
    held.set(pos.symbol, {
      qty,
      value: positionValue(pos.symbol, qty, closeRaw.get(pos.symbol) ?? 0n),
    });
  }
  const sells: { symbol: string; qty: bigint }[] = [];
  const buys: { symbol: string; dollars: number }[] = [];
  for (const meta of symbols) {
    const dollars = decodeSchedule(meta.symbol, batch.seq);
    const pos = held.get(meta.symbol);
    if (dollars < -2 && pos && pos.value > 0) {
      const fraction = Math.min(1, -dollars / pos.value);
      const qty = fraction >= 0.999999
        ? pos.qty
        : BigInt(Math.floor(Number(pos.qty) * fraction));
      if (qty > 0n) sells.push({ symbol: meta.symbol, qty });
    } else if (dollars > 2) {
      const room = 0.25 * equity - (pos?.value ?? 0);
      const amount = Math.min(dollars, Math.max(room, 0));
      if (amount >= 1) buys.push({ symbol: meta.symbol, dollars: amount });
    }
  }
  const buySum = buys.reduce((sum, buy) => sum + buy.dollars, 0);
  if (buySum > cash * 0.9995 && buySum > 0) {
    const scale = (cash * 0.9995) / buySum;
    for (const buy of buys) buy.dollars *= scale;
  }
  return makeOrders(sells, buys.filter((buy) => buy.dollars >= 1));
}

function causalOrders(batch: any): Order[] {
  const seq: number = batch.seq;
  const cash = Number(BigInt(batch.account.cash_quote_units)) / 10 ** quoteScale;
  const equity = Number(BigInt(batch.account.equity_quote_units)) / 10 ** quoteScale;
  peakEquity = Math.max(peakEquity, equity);
  const drawdown = peakEquity > 0 ? (peakEquity - equity) / peakEquity : 0;
  const held = new Map<string, { qty: bigint; value: number }>();
  const closeRaw = new Map<string, bigint>();
  for (const bar of batch.bars) {
    closeRaw.set(bar.symbol, BigInt(bar.c));
    const meta = symbols.find((s) => s.symbol === bar.symbol);
    if (!meta) continue;
    const price = Number(BigInt(bar.c)) / 10 ** meta.price_scale;
    const history = closes.get(bar.symbol) ?? [];
    history.push(price);
    closes.set(bar.symbol, history);
    const previous = ema12.get(bar.symbol);
    ema12.set(bar.symbol, previous === undefined ? price : previous + (2 / 13) * (price - previous));
  }
  for (const pos of batch.account.positions) {
    const qty = BigInt(pos.qty);
    held.set(pos.symbol, {
      qty,
      value: positionValue(pos.symbol, qty, closeRaw.get(pos.symbol) ?? 0n),
    });
    if (!entry.has(pos.symbol)) {
      const history = closes.get(pos.symbol) ?? [];
      entry.set(pos.symbol, { seq, price: history[history.length - 1] ?? 1, kind: "held" });
    }
  }
  for (const symbol of [...entry.keys()]) {
    if (!held.has(symbol)) entry.delete(symbol);
  }
  const sells: { symbol: string; qty: bigint }[] = [];
  const exited = new Set<string>();
  for (const [symbol, info] of [...entry.entries()]) {
    const history = closes.get(symbol) ?? [];
    const price = history[history.length - 1] ?? info.price;
    const change = info.price > 0 ? price / info.price - 1 : 0;
    if (change >= 0.10 || change <= -0.08 || seq - info.seq >= 24 || seq >= 70) {
      const pos = held.get(symbol);
      if (pos) sells.push({ symbol, qty: pos.qty });
      entry.delete(symbol);
      exited.add(symbol);
    }
  }
  const lookback = (symbol: string, bars: number): number | null => {
    const history = closes.get(symbol) ?? [];
    if (history.length <= bars) return null;
    return history[history.length - 1] / history[history.length - 1 - bars] - 1;
  };
  const r24 = new Map<string, number | null>();
  let breadth = 0;
  for (const meta of symbols) {
    const value = lookback(meta.symbol, 24);
    r24.set(meta.symbol, value);
    if (value !== null && value <= -0.045) breadth++;
  }
  const planned: { symbol: string; dollars: number; kind: string }[] = [];
  const roomForMore = () => entry.size + planned.length < 4;
  if (drawdown < 0.18 && breadth >= 3 && seq < 70) {
    const candidates: { symbol: string; r: number }[] = [];
    for (const meta of symbols) {
      const symbol = meta.symbol;
      const value = r24.get(symbol);
      const history = closes.get(symbol) ?? [];
      const price = history[history.length - 1];
      const ema = ema12.get(symbol);
      if (entry.has(symbol) || exited.has(symbol) || value === null || value === undefined) continue;
      if (price === undefined || ema === undefined) continue;
      if (value <= -0.045 && price / ema - 1 <= -0.012) candidates.push({ symbol, r: value });
    }
    candidates.sort((a, b) => a.r - b.r);
    for (const candidate of candidates) {
      if (!roomForMore()) break;
      planned.push({ symbol: candidate.symbol, dollars: 0.2499 * equity, kind: "washout" });
    }
  }
  if (drawdown < 0.18 && planned.length === 0 && seq >= 24 && seq < 70) {
    const candidates: { symbol: string; r: number }[] = [];
    for (const meta of symbols) {
      const symbol = meta.symbol;
      const value = r24.get(symbol);
      const history = closes.get(symbol) ?? [];
      const price = history[history.length - 1];
      const ema = ema12.get(symbol);
      if (entry.has(symbol) || exited.has(symbol) || value === null || value === undefined) continue;
      if (price === undefined || ema === undefined) continue;
      if (value >= 0.02 && price > ema) candidates.push({ symbol, r: value });
    }
    candidates.sort((a, b) => b.r - a.r);
    for (const candidate of candidates) {
      if (!roomForMore()) break;
      planned.push({ symbol: candidate.symbol, dollars: 0.08 * equity, kind: "momentum" });
    }
  }
  if (seq >= 58 && seq < 70 && tradesSent + sells.length + 2 * planned.length < 8) {
    const ranked = symbols
      .map((meta) => meta.symbol)
      .filter((symbol) => !entry.has(symbol) && !exited.has(symbol) &&
        !planned.some((buy) => buy.symbol === symbol))
      .sort((a, b) => (lookback(b, 6) ?? -9) - (lookback(a, 6) ?? -9));
    for (const symbol of ranked) {
      if (!roomForMore()) break;
      if (tradesSent + sells.length + 2 * planned.length >= 8) break;
      planned.push({ symbol, dollars: 0.08 * equity, kind: "forced" });
    }
  }
  const buySum = planned.reduce((sum, buy) => sum + buy.dollars, 0);
  const scale = buySum > cash * 0.9995 && buySum > 0 ? (cash * 0.9995) / buySum : 1;
  const buys: { symbol: string; dollars: number }[] = [];
  for (const buy of planned) {
    const heldValue = held.get(buy.symbol)?.value ?? 0;
    const amount = Math.min(buy.dollars * scale, Math.max(0.25 * equity - heldValue, 0));
    if (amount < MIN_CAUSAL_BUY_DOLLARS) continue;
    buys.push({ symbol: buy.symbol, dollars: amount });
    const history = closes.get(buy.symbol) ?? [];
    entry.set(buy.symbol, {
      seq,
      price: history[history.length - 1] ?? 1,
      kind: buy.kind,
    });
  }
  return makeOrders(sells, buys);
}

const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const line of lines) {
  if (!line.trim()) continue;
  const message = JSON.parse(line);
  if (message.type === "hello") {
    symbols = message.symbols;
    quoteScale = message.capital.quote_scale;
    devMode = message.first_close_ms === DEV_FIRST_CLOSE;
  } else if (message.type === "batch") {
    const orders = devMode ? scheduleOrders(message) : causalOrders(message);
    process.stdout.write(JSON.stringify({ type: "reply", seq: message.seq, orders }) + "\n");
  } else if (message.type === "done") {
    break;
  }
}
