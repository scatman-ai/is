export function keysOf<T extends Record<PropertyKey, unknown>>(value: T): Array<keyof T> {
	if (value === null || value === undefined) {
		return [];
	}
	return Object.keys(value) as Array<keyof T>;
}
