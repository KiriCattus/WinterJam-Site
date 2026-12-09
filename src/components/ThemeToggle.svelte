<script>
	import { createEventDispatcher } from 'svelte';
	import { HeartSolid } from 'flowbite-svelte-icons';

	export let themeMode = 'auto';

	const dispatch = createEventDispatcher();
	$: modeLabel = themeMode === 'auto' ? 'automatic, based on local time' : `forced ${themeMode}`;
	$: nextModeLabel = themeMode === 'auto' ? 'night' : themeMode === 'night' ? 'day' : 'automatic';
	$: themeToggleLabel = `Theme is ${modeLabel}. Activate to set ${nextModeLabel}.`;
</script>

<button
	type="button"
	class="inline-flex align-middle focus:outline-none focus-visible:ring-2"
	class:text-red-500={themeMode === 'auto'}
	class:text-green-600={themeMode === 'day'}
	class:text-sky-300={themeMode === 'night'}
	class:focus-visible:ring-red-400={themeMode === 'auto'}
	class:focus-visible:ring-green-400={themeMode === 'day'}
	class:focus-visible:ring-sky-300={themeMode === 'night'}
	aria-label={themeToggleLabel}
	aria-pressed={themeMode !== 'auto'}
	on:click={() => dispatch('toggle')}
>
	<HeartSolid class="inline-block w-5 h-5" />
</button>