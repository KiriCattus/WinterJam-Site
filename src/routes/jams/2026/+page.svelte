<script lang="ts">
	import ExternalLink from '$components/ExternalLink.svelte';
	import Sponsor from '$components/Sponsor.svelte';

	import logoRoyalFaery from '$assets/sponsors/royalfaery/carrot.png?enhanced';
	import logoKiriCattus from '$assets/sponsors/kiricattus/cat.png?enhanced';
	import logoUp from '$assets/sponsors/up/up.png?enhanced';
	import logoCurle from '$assets/sponsors/curle/bolbmas.png?enhanced';
	import logoCurseForge from '$assets/sponsors/curseforge/anvil_2024.png?enhanced';
	import ModEntry from '$components/ModEntry.svelte';
	import type { PageData } from './$types';
	import { InfoCircleOutline } from 'flowbite-svelte-icons';
	import { CURRENT_JAM, isWindowOpen } from '$lib/jamSchedule';

	const sponsors = [
		{
			name: 'Up',
			logo: logoUp,
			href: 'https://upcraft.dev',
			description:
				'Freelance software and game developer, Up has helped run WinterJam and has been working on and maintaining the WinterJam website and services throughout the years! Without Up we would not be able to host these jams!'
		},
		{
			name: 'RoyalFaery',
			logo: logoRoyalFaery,
			href: 'https://royalfaery.art',
			description:
				'RoyalFaery makes amazing banners and other digital art for coin! Please spare some time to check them out and be nice!!! (WinterJam assets made by RoyalFaery)'
		},
		{
			name: 'CurseForge',
			logo: logoCurseForge,
			href: 'https://curseforge.com',
			description:
				'CurseForge is a platform for modders to host and distribute their mods. They have kindly sponsored WinterJam by providing us with exclusive CurseForge x WinterJam shirts!'
		},
		{
			name: 'KiriCattus',
			logo: logoKiriCattus,
			href: 'https://tophatcat.dev',
			description:
				'I made a thing. It broke... I made another thing. Why is it working!?!? I help run Winterjam, a Discord community and other modding events.'
		},
		{
			name: 'Curle',
			logo: logoCurle,
			href: 'https://gemwire.uk',
			description:
				'Curle is a software developer and retro tech enthusiast who has kindly sponsored WinterJam by providing a server to run the pack on!'
		}
	];

	export let data: PageData;
	const now = Date.now();
	const submissionWindowOpen = isWindowOpen(CURRENT_JAM.submissions, now);
	const showJamNotice = isWindowOpen(CURRENT_JAM.jam, now);
</script>

{#if now >= CURRENT_JAM.jam.end}
<section id="intro">
	<div class="bg-blue-400 text-blue-50 rounded-lg p-5 flex flex-row w-11/12 lg:w-4/6 m-auto items-center">
		<InfoCircleOutline class="w-16 h-16 mr-5 text-blue-100" />
		<div class="min-w-0 flex-1">
			<p class="m-0 text-center text-xl font-blocky">WinterJam 2026 has ended. Thank you all for participating!</p>
			<p class="m-0 text-center text-xl font-blocky">
				There were a total of {data.mods.length} projects submitted this time!
			</p>
		</div>
	</div>
</section>
{/if}

<section id="info" class="mt-12 w-5/6">
	<div class="p-5 bg-black bg-opacity-30 rounded-xl flex place-items-center flex-col">
		<h2>Submissions</h2>
		<h4>The submissions window opens on the 20th of December! Please check back then!</h4>
		
		{#if submissionWindowOpen}
			<a href="/jams/submit" class="underline hover:text-important focus:text-important">
				Click here to submit your project!
			</a>
		{/if}
		<hr class="mx-auto h-px my-8 bg-gray-200 border-0 dark:bg-gray-70 w-9/12" />
		{#if showJamNotice}
		<div class="self-start">
			<h4>Notice: Work on world generation first!</h4>
			<span>
				For mods that intend on including world generation, we STRONGLY recommend you work on that
				first (or as soon as possible) so that it can be tested and generated when we set up the
				server and pack. The remainder of content can be added later on if required.
			</span>
		</div>
		{/if}
	</div>
</section>

<section id="entries">
	<h2>Entries</h2>
	{#if data.mods.length > 0}
		<ul class="flex flex-col items-center justify-center w-full m-auto mt-8">
			{#each data.mods as mod}
				<li class="min-h-max">
					<ModEntry data={mod} />
				</li>
			{/each}
		</ul>
	{:else}
		<p class="text-center">No submissions have been made yet. Check back soon!</p>
	{/if}
</section>

<section id="sponsors" class="text-center">
	<h2>Sponsors</h2>
	<ul class="m-auto mt-8 w-full flex flex-col items-center justify-center">
		{#each sponsors as sponsor, i}
			<li class="min-h-max">
				<Sponsor {...sponsor} reverse={i % 2 !== 0}>
					{sponsor.description}
				</Sponsor>
			</li>
		{/each}
	</ul>
</section>
