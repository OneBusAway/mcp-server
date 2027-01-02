import { describe, expect, it } from 'vitest';
import { compactToolResult } from '../../src/routes/api/chat/compact.js';

describe('compactToolResult', () => {
	it('tells the model which stop each nearby arrival is for', () => {
		const result = {
			data: {
				items: [
					{ stop_id: 'test_1013', trip_id: 'test_trip', route_id: 'test_10', route_name: '10' },
					{ stop_id: 'test_1014', trip_id: 'test_trip', route_id: 'test_10', route_name: '10' },
				],
			},
			meta: {},
		};

		const { payload } = compactToolResult('get_arrivals_for_location', {}, result);

		expect(payload.arrivals.map((a) => a.stop_id)).toEqual(['test_1013', 'test_1014']);
	});
});
