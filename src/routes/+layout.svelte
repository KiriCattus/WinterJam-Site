<script>
	import { onMount } from 'svelte';
	import { Footer, FooterIcon, NavLi, Dropdown, DropdownItem } from 'flowbite-svelte';
	import { ChevronDownOutline, HeartSolid, GithubSolid, DiscordSolid, MoonSolid } from 'flowbite-svelte-icons';
	import '@fontsource/press-start-2p';
	import '../app.postcss';
	import { page } from '$app/stores';
	import SnowParticles from '$components/fx/SnowParticles.svelte';
	import Navbar from '$components/Navbar.svelte';
	import ExternalLink from '$components/ExternalLink.svelte';
	import { CURRENT_JAM, isWindowOpen, nextWindowBoundary } from '$lib/jamSchedule';

	$: activeUrl = $page.url.pathname;

	const currentYear = new Date().getFullYear();
	const years = Array.from({ length: CURRENT_JAM.year - 2018 + 1 }, (_, index) => String(CURRENT_JAM.year - index));
	const newsYears = ['2025', '2024', '2023'];
	const dropdownItemClass =
		'text-center text-xl text-white transition-colors hover:bg-black hover:bg-opacity-40 hover:underline focus:bg-black focus:bg-opacity-40 focus:underline';
	const activeDropdownItemClass = 'underline text-center text-xl text-white';
	const visibilityWindows = [CURRENT_JAM.jam, CURRENT_JAM.submissions];
	// setTimeout delays use a signed 32-bit millisecond limit.
	const MAX_TIMEOUT_DELAY_MS = 2 ** 31 - 1;
	let now = Date.now();
	let jamInProgress = false;
	let submissionWindowOpen = false;

	$: jamInProgress = isWindowOpen(CURRENT_JAM.jam, now);
	$: submissionWindowOpen = isWindowOpen(CURRENT_JAM.submissions, now);

	onMount(() => {
		let timer = 0;

		function updateAtNextBoundary() {
			now = Date.now();
			const nextBoundary = nextWindowBoundary(visibilityWindows, now);

			if (nextBoundary !== undefined) {
				timer = window.setTimeout(
					updateAtNextBoundary,
					Math.min(nextBoundary - now, MAX_TIMEOUT_DELAY_MS)
				);
			}
		}

		updateAtNextBoundary();
		return () => window.clearTimeout(timer);
	});
</script>

<div class="h-full min-h-screen from-sky-500 bg-gradient-to-t to-sky-300 -z-10 pb-24">
	<SnowParticles class="fixed md:block" />
	<div class="container relative mx-auto">
		<Navbar {activeUrl}>
			<NavLi href="/">Home</NavLi>
			{#if jamInProgress}
				<NavLi href="/rules">Rules</NavLi>
				<NavLi href="/faq">FAQ</NavLi>
			{/if}
			{#if submissionWindowOpen}
				<NavLi href="/jams/submit">Submit a Project</NavLi>
			{/if}
			<NavLi class="cursor-pointer">
				News<ChevronDownOutline class="inline w-3 h-3 ml-2 text-primary-800 dark:text-white" />
			</NavLi>
			<Dropdown class="p-2 rounded-md bg-black/80 w-44" rounded color="none" shadow={false} {activeUrl}>
				{#each newsYears as year}
					<DropdownItem
						defaultClass={dropdownItemClass}
						activeClass={activeDropdownItemClass}
						href={`/news/${year}`}
					>
						{year} News
					</DropdownItem>
				{/each}
			</Dropdown>
			<NavLi class="cursor-pointer">
				Jams<ChevronDownOutline class="inline w-3 h-3 ml-2 text-primary-800 dark:text-white" />
			</NavLi>
			<Dropdown class="p-2 rounded-md bg-black/80 w-44" rounded color="none" shadow={false} {activeUrl}>
				{#each years as year}
					<DropdownItem
						defaultClass={dropdownItemClass}
						activeClass={activeDropdownItemClass}
						href={`/jams/${year}`}
					>
						WinterJam {year}
					</DropdownItem>
				{/each}
			</Dropdown>
			<ExternalLink class="text-xl font-bold text-primary" href="/discord" noIcon>Discord</ExternalLink>
			<ExternalLink class="text-xl font-bold text-primary" href="https://bsky.app/profile/tophatcat.dev" noIcon>Bluesky</ExternalLink>
		</Navbar>
		<main class="w-11/12 mx-auto lg:w-3/4">
			<slot />
		</main>
		<Footer class="p-5 bg-black bg-opacity-30 rounded-xl">
			<div class="sm:flex sm:items-center sm:justify-between">
				<p class="mb-2 text-lg">
					Made with <HeartSolid class="inline-block w-5 h-5 text-green-600 mb-1" /> by the WinterJam Team.
				</p>
				<p class="mb-2 text-lg">
					&copy; 2018 - {currentYear} WinterJam - All rights reserved
				</p>
			</div>
			<div class="mt-4 flex space-x-6 sm:mt-0 sm:justify-center rtl:space-x-reverse">
				<FooterIcon href="https://discord.tophatcat.dev">
					<DiscordSolid class="h-6 w-6 text-white hover:text-gray-700" />
				</FooterIcon>
				<FooterIcon href="https://bsky.app/profile/tophatcat.dev">
					<MoonSolid class="h-6 w-6 text-white hover:text-gray-700" />
				</FooterIcon>
				<FooterIcon href="https://github.com/kiricattus/winterjam-site">
					<GithubSolid class="h-6 w-6 text-white hover:text-gray-700" />
				</FooterIcon>
			</div>
		</Footer>
	</div>
</div>
