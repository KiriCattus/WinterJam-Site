<script>
    import ExternalLink from '$components/ExternalLink.svelte';
    import Meta from '$components/Meta.svelte';
    import { Tooltip } from 'flowbite-svelte';
</script>

<Meta title="2025 News" />

<header class="w-full pb-12 m-auto md:w-10/12 lg:w-3/4">
    <enhanced:img src="$assets/images/banner_large.png" alt="WinterJam Banner" class="md:pb-12" />
    <h2 class="block w-full">WinterJam 2025 News</h2>
</header>

<section id="news" class="p-5 bg-black bg-opacity-30 rounded-xl">
	<div class="flex flex-col gap-4">
        <article>
			<h3 class="mb-0 text-2xl text-left underline font-blocky">
				2025-12-25 &ast; New Sponsor Announcement!
			</h3>
			<p class="text-xl text-justify">
				We are excited to announce that <ExternalLink href="https://curseforge.com" class="underline">CurseForge</ExternalLink>
				have graciously offered to sponsor WinterJam 2025! All valid submissions will receive an exclusive
				WinterJam x CurseForge 2025 shirt! (Where the shipping company permits &ast;)
				Details for how to apply for the reward will be announced at a later date,
				but for now please enjoy the rest of the jam and remember to thank CurseForge for sponsoring the prize pool this year!
		</article>
		<article>
			<h3 class="mb-0 text-2xl text-left underline font-blocky">
				2025-12-9 &ast; Minecraft version announcement!
			</h3>
			<p class="text-xl text-justify">
				This time around after a small vote in the community, we have decided we will be targeting Minecraft version 
				<span class="p-2 text-xs underline bg-black rounded-lg bg-opacity-30 font-blocky">1.21.11</span>
				using NeoForge version 
				<span class="p-2 text-xs underline bg-black rounded-lg bg-opacity-30 font-blocky">21.11.0-beta</span>
				for WinterJam 2025! Get ready to start working on your submissions! 
				There was also a minor correction to the submission deadline on the rules page, please make sure to check when you can!
		</article>
		<article>
			<h3 class="mb-0 text-2xl text-left underline font-blocky">
				2025-12-1 &ast; WinterJam 2025 is coming!
			</h3>
			<p class="text-xl text-justify">
				It's almost time for WinterJam 2025! Start brainstorming ideas and get ready for another winter of fun and modding!
				WinterJam 2025 will run from 
				<span class="p-2 text-xs underline bg-black rounded-lg bg-opacity-30 font-blocky">2025-12-10 00:00 UTC</span>
				<Tooltip>{new Date("2025-12-10T00:00Z").toLocaleString()}</Tooltip>
				until 
				<span class="p-2 text-xs underline bg-black rounded-lg bg-opacity-30 font-blocky">2026-01-07 00:00 UTC</span>
				<Tooltip>{new Date("2026-01-07T00:00Z").toLocaleString()}</Tooltip>
				Stay tuned for more details about loader and the targeted Minecraft version!
			</p>
		</article>
		<article>
			<h3 class="mb-0 text-2xl text-left underline font-blocky">
				2025-11-25 &ast; Something chilly this way comes!
			</h3>
			<p class="text-xl text-justify">
				The weather seems to have taken a turn for the worst, better wrap up warm!
			</p>
		</article>
    </div>
</section>