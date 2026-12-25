export function coverage(origin: string | undefined, destination: string | undefined, fromCity?: string, toCity?: string): 'missing'|'outside'|'confirm'|'local'|'covered';
export function cargoVolume(input: {mode:string; total?:string|number; length?:string|number; width?:string|number; height?:string|number; unit?:string; quantity?:string|number}):number|null;
