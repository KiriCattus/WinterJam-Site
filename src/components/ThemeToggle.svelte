<script>
	import { createEventDispatcher, onDestroy } from 'svelte';
	import { HeartSolid } from 'flowbite-svelte-icons';

	export let themeMode = 'auto';

	const dispatch = createEventDispatcher();
	$: modeLabel = themeMode === 'auto' ? 'automatic, based on local time' : `forced ${themeMode}`;
	$: visibleModeLabel = themeMode === 'auto' ? 'auto' : themeMode === 'night' ? 'dark' : 'light';
	$: nextModeLabel = themeMode === 'auto' ? 'night' : themeMode === 'night' ? 'day' : 'automatic';
	$: themeToggleLabel = `Theme is ${modeLabel}. Activate to set ${nextModeLabel}.`;

	let showModePopup = false;
	let popupTimer = 0;

	function handleToggle() {
		dispatch('toggle');
		showModePopup = true;
		window.clearTimeout(popupTimer);
		popupTimer = window.setTimeout(() => {
			showModePopup = false;
		}, 1400);
	}

	onDestroy(() => window.clearTimeout(popupTimer));
</script>

<button
	type="button"
	class="relative inline-flex align-middle focus:outline-none focus-visible:ring-2"
	class:text-red-500={themeMode === 'auto'}
	class:text-green-600={themeMode === 'day'}
	class:text-sky-300={themeMode === 'night'}
	class:focus-visible:ring-red-400={themeMode === 'auto'}
	class:focus-visible:ring-green-400={themeMode === 'day'}
	class:focus-visible:ring-sky-300={themeMode === 'night'}
	aria-label={themeToggleLabel}
	aria-pressed={themeMode !== 'auto'}
	on:click={handleToggle}
>
	<HeartSolid class="inline-block w-5 h-5" />
	{#if showModePopup}
		<span
			role="status"
			class="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-black px-2 py-1 text-xs font-normal text-white shadow-lg"
		>
			{visibleModeLabel}
		</span>
	{/if}
</button>