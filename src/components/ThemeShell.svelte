<script>
	import { onMount } from 'svelte';

	const MAX_TIMEOUT_DELAY_MS = 2 ** 31 - 1;
	let themeMode = 'auto';
	let now = Date.now();
	let themeTimer = 0;

	$: nightTheme = themeMode === 'night' || (themeMode === 'auto' && isLocalNight(now));

	onMount(() => {
		const savedMode = localStorage.getItem('winterjam-theme-mode');
		themeMode = savedMode === 'night' || savedMode === 'day' ? savedMode : 'auto';
		updateAtNextBoundary();
		return () => window.clearTimeout(themeTimer);
	});

	function toggleTheme() {
		themeMode = themeMode === 'auto' ? 'night' : themeMode === 'night' ? 'day' : 'auto';
		localStorage.setItem('winterjam-theme-mode', themeMode);
		updateAtNextBoundary();
	}

	/** @param {number} timestamp */
	function isLocalNight(timestamp) {
		const hour = new Date(timestamp).getHours();
		return hour >= 18 || hour < 6;
	}

	/** @param {number} timestamp */
	function nextLocalThemeBoundary(timestamp) {
		const boundary = new Date(timestamp);
		const hour = boundary.getHours();

		if (hour < 6) {
			boundary.setHours(6, 0, 0, 0);
		} else if (hour < 18) {
			boundary.setHours(18, 0, 0, 0);
		} else {
			boundary.setDate(boundary.getDate() + 1);
			boundary.setHours(6, 0, 0, 0);
		}

		return boundary.getTime();
	}

	function updateAtNextBoundary() {
		now = Date.now();
		window.clearTimeout(themeTimer);

		if (themeMode === 'auto') {
			const nextBoundary = nextLocalThemeBoundary(now);
			themeTimer = window.setTimeout(
				updateAtNextBoundary,
				Math.min(nextBoundary - now, MAX_TIMEOUT_DELAY_MS)
			);
		}
	}
</script>

<div class="winter-site h-full min-h-screen -z-10 pb-24" class:night-theme={nightTheme}>
	<slot {themeMode} {toggleTheme} />
</div>