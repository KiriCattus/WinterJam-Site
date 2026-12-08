export interface DateWindow {
	start: number;
	end: number;
}

export const CURRENT_JAM = {
	year: 2026,
	jam: {
		start: Date.parse('2026-12-12T00:00:00Z'),
		end: Date.parse('2027-01-10T00:00:00Z')
	} satisfies DateWindow,
	submissions: {
		start: Date.parse('2026-12-20T00:00:00Z'),
		end: Date.parse('2027-01-10T00:00:00Z')
	} satisfies DateWindow
};

export function isWindowOpen(window: DateWindow, timestamp = Date.now()): boolean {
	return timestamp >= window.start && timestamp < window.end;
}

export function nextWindowBoundary(windows: DateWindow[], timestamp: number): number | undefined {
	return windows
		.flatMap(({ start, end }) => [start, end])
		.filter((boundary) => boundary > timestamp)
		.sort((first, second) => first - second)[0];
}

export function formatUtcDate(timestamp: number): string {
	return new Intl.DateTimeFormat('en-US', {
		timeZone: 'UTC',
		month: 'long',
		day: 'numeric',
		year: 'numeric'
	}).format(timestamp);
}