// Lazy per-snapshot read-only view cache. No cross-life or persistent global references.
export function snapshotViews(factories){
 const values=new Map();
 return new Proxy(Object.create(null),{get(_target,key){if(!Object.prototype.hasOwnProperty.call(factories,key))return undefined;if(!values.has(key))values.set(key,factories[key]());return values.get(key);}});
}
