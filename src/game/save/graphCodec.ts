/**
 * Plain-data copies of object graphs. Objects reachable by more than one path (an aircraft's target is an
 * installation's own position, say) are written once and referred to after that, so they are still one object
 * when read back. Functions and class instances are refused: they would come back broken.
 */
export type Encoded = null | string | number | boolean | Encoded[] | { [key: string]: Encoded };

const isPlain = (v: object) => {
  const proto: unknown = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
};

const childrenOf = (v: object): unknown[] =>
  v instanceof Map ? [...v].flat() : v instanceof Set || Array.isArray(v) ? [...v] : Object.values(v);

/** Objects found more than once below `root`. */
function findShared(root: unknown): Set<object> {
  const seen = new Set<object>();
  const shared = new Set<object>();
  const stack: unknown[] = [root];
  while (stack.length > 0) {
    const v = stack.pop();
    if (v === null || typeof v !== 'object') continue;
    if (seen.has(v)) {
      shared.add(v);
      continue;
    }
    seen.add(v);
    for (const c of childrenOf(v)) stack.push(c);
  }
  return shared;
}

export function encodeGraph(root: unknown): Encoded {
  const shared = findShared(root);
  const ids = new Map<object, number>();
  const encode = (v: unknown, path: string): Encoded => {
    if (v === undefined) return { $u: 1 };
    if (v === null || typeof v === 'string' || typeof v === 'boolean') return v;
    if (typeof v === 'number') return Number.isFinite(v) ? v : { $n: String(v) };
    if (typeof v !== 'object') throw new Error(`cannot save ${path}: ${typeof v}`);
    const known = ids.get(v);
    if (known !== undefined) return { $r: known };
    const tag: { [key: string]: Encoded } = {};
    if (shared.has(v)) {
      ids.set(v, ids.size);
      tag.$id = ids.size - 1;
    }
    if (Array.isArray(v)) {
      const items = v.map((x, i) => encode(x, `${path}[${i}]`));
      return '$id' in tag ? { ...tag, $a: items } : items;
    }
    if (v instanceof Map) return { ...tag, $m: [...v].map(([k, x]) => [encode(k, path), encode(x, `${path}<${String(k)}>`)]) };
    if (v instanceof Set) return { ...tag, $s: [...v].map((x) => encode(x, path)) };
    if (!isPlain(v)) throw new Error(`cannot save ${path}: ${v.constructor.name}`);
    for (const [k, x] of Object.entries(v)) if (x !== undefined) tag[k] = encode(x, `${path}.${k}`);
    return tag;
  };
  return encode(root, '');
}

export function decodeGraph(data: Encoded): unknown {
  const byId = new Map<number, unknown>();
  const decode = (v: Encoded): unknown => {
    if (v === null || typeof v !== 'object') return v;
    // Registered before its contents are read, which may refer back to it
    const register = <T>(o: T, id: Encoded | undefined): T => {
      if (typeof id === 'number') byId.set(id, o);
      return o;
    };
    if (Array.isArray(v)) return v.map(decode);
    if ('$u' in v) return undefined;
    if ('$n' in v) return Number(v.$n);
    if ('$r' in v) return byId.get(v.$r as number);
    if ('$a' in v) {
      const out = register<unknown[]>([], v.$id);
      for (const x of v.$a as Encoded[]) out.push(decode(x));
      return out;
    }
    if ('$m' in v) {
      const out = register(new Map<unknown, unknown>(), v.$id);
      for (const [k, x] of v.$m as [Encoded, Encoded][]) out.set(decode(k), decode(x));
      return out;
    }
    if ('$s' in v) {
      const out = register(new Set<unknown>(), v.$id);
      for (const x of v.$s as Encoded[]) out.add(decode(x));
      return out;
    }
    const out = register<Record<string, unknown>>({}, v.$id);
    for (const [k, x] of Object.entries(v)) if (k !== '$id') out[k] = decode(x);
    return out;
  };
  return decode(data);
}
