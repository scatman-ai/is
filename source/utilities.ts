export function keysOf<T extends Record<PropertyKey, unknown>>(value: T | null | undefined): Array<keyof T> {
	if (value == null) {
		return [];
	}
	return Object.keys(value) as Array<keyof T>;
}
