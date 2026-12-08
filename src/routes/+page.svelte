<script lang="ts">
	import Countdown from '$components/Countdown.svelte';
	import ExternalLink from '$components/ExternalLink.svelte';
	import Meta from '$components/Meta.svelte';
	import { Tooltip } from 'flowbite-svelte';
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	import { CURRENT_JAM, formatUtcDate } from '$lib/jamSchedule';

	const jamStartDate = new Date(CURRENT_JAM.jam.start);
	const jamEndDate = new Date(CURRENT_JAM.jam.end);
	let now = Date.now();

	let diff = 0;
	let days = 0;
	let endDiff = 0;
	let endDays = 0;
	let jamStartDateLocal = '';
	let jamEndDateLocal = '';

	$: diff = jamStartDate.getTime() - now;
	$: days = Math.floor(diff / (1000 * 60 * 60 * 24));
	$: endDiff = jamEndDate.getTime() - now;
	$: endDays = Math.floor(endDiff / (1000 * 60 * 60 * 24));

	onMount(() => {
		jamStartDateLocal = jamStartDate.toLocaleString();
		jamEndDateLocal = jamEndDate.toLocaleString();
		const timer = window.setInterval(() => (now = Date.now()), 1000);
		return () => window.clearInterval(timer);
	});

	const submissionStartLabel = formatUtcDate(CURRENT_JAM.submissions.start);
	const submissionEndLabel = formatUtcDate(CURRENT_JAM.submissions.end);

	export let data: PageData;
</script>

<Meta title="Home" />

<header class="w-full pb-12 m-auto md:w-10/12 lg:w-3/4">
	<enhanced:img src="$assets/images/banner_large.png" alt="WinterJam Banner" class="md:pb-12" />
	<h1 class="block w-full">Welcome to WinterJam!</h1>
</header>

<section
	id="timers"
	class="flex flex-col items-center w-full gap-4 p-5 m-auto mb-8 align-middle bg-black md:w-10/12 lg:w-3/4 rounded-xl bg-opacity-30"
>
	{#if diff > 0}
		<Countdown date={jamStartDate} {now} class="m-auto" />
		<p class="m-0 text-2xl font-blocky">
			WinterJam {CURRENT_JAM.year} starts {days === 0 ? 'today' : `in ${days} ${days === 1 ? 'day' : 'days'}`}!
		</p>
	{:else if endDiff > 0}
		<Countdown date={jamEndDate} {now} class="m-auto" />
		<p class="m-0 text-2xl font-blocky">
			WinterJam {CURRENT_JAM.year} ends {endDays === 0
				? 'today'
				: `in ${endDays} ${endDays === 1 ? 'day' : 'days'}`}!
		</p>
		<p class="text-2xl text-justify">
			(The submissions window opens on {submissionStartLabel} and closes on {submissionEndLabel}. Please submit your project before then so it can be ready for the pack and server!)
		</p>
	{:else}
		<h1>WinterJam {CURRENT_JAM.year} is now over! Come back next year to join us again!</h1>
	{/if}
</section>
<Tooltip>{diff > 0 ? jamStartDateLocal : jamEndDateLocal}</Tooltip>

<section id="info" class="p-5 bg-black bg-opacity-30 rounded-xl">
	<p class="text-2xl text-justify">
		This is the annual winter celebration for the modded Minecraft community. During winter we host
		a mod jam where members of the community are encouraged to create new mods that fit the seasonal
		theme. Participants are encouraged to collaborate, explore new skills, and challenge themselves.
		During WinterJam we also host Minecraft servers where anyone can join and check out the mod
		submissions.
	</p>
</section>

<section id="news" class="p-5 bg-black bg-opacity-30 rounded-xl">
	<h2 class="pb-5 mb-4 text-6xl text-left underline font-blocky">News</h2>
	<div class="flex flex-col gap-4">
		<article>
			<h3 class="mb-0 text-2xl text-left underline font-blocky">
				2026-12-07 &ast; It seems to be getting frosty around here!
			</h3>
			<p class="text-xl text-justify">
				WinterJam 2026 is just around the corner! Time to get out the ice skates and snow shovels! Ready your snowball launchers and prepare for a frosty adventure!
				The jam will be starting on December 12th, 2026 and will run until January 10th, 2027. Please make sure to check back soon for this years rules and FAQ!
			</p>
		</article>
	</div>
</section>

<section id="temp-24-link" class="flex items-center">
	<a href="/jams/2026" class="m-auto group" tabindex="0">
		<p
			class="m-0 text-2xl font-blocky text-sky-950 hover:text-important group-focus:text-important"
		>
			&gt;&gt; CLICK HERE FOR MORE DETAILS! &lt;&lt;
		</p>
	</a>

</section>
