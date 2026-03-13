import {keysOf} from './utilities';

// Test for keysOf utility

test('keysOf should return keys of an object', () => {
	const obj = {a: 1, b: 2};
	expect(keysOf(obj)).toEqual(['a', 'b']);
});

test('keysOf should return an empty array for null', () => {
	expect(keysOf(null)).toEqual([]);
});

test('keysOf should return an empty array for undefined', () => {
	expect(keysOf(undefined)).toEqual([]);
});