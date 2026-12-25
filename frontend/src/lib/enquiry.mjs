export const units = { ft: 1, in: 1/12, cm: 1/30.48, m: 1/0.3048 };
export function coverage(origin, destination, fromCity='', toCity='') {
  if (!['on','off','ask'].includes(origin) || !['on','off','ask'].includes(destination)) return 'missing';
  if (origin === 'off' || destination === 'off') return 'outside';
  if (origin === 'ask' || destination === 'ask') return 'confirm';
  if (fromCity.trim() && fromCity.trim().toLowerCase() === toCity.trim().toLowerCase()) return 'local';
  return 'covered';
}
export function cargoVolume({mode, total, length, width, height, unit='ft', quantity=1}) {
  if (mode === 'none') return null;
  const number = x => typeof x === 'string' && !x.trim() ? NaN : Number(x);
  if (mode === 'total') {
    const v=number(total); if (!Number.isFinite(v)||v<0.001||v>1000000) throw Error('Enter a volume between 0.001 and 1,000,000 CFT.'); return v;
  }
  const k=units[unit], q=number(quantity), dims=[length,width,height].map(number);
  if (mode!=='dimensions'||!k||!Number.isInteger(q)||q<1||q>10000||dims.some(x=>!Number.isFinite(x)||x<=0)) throw Error('Enter positive dimensions and a whole number of packages (1–10,000).');
  const v=dims.reduce((a,b)=>a*b*k, q);
  if (!Number.isFinite(v)||v>1000000||v<0.001) throw Error('Volume must be between 0.001 and 1,000,000 CFT.');
  return v;
}
