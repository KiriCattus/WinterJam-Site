<script>
    import { Alert } from "flowbite-svelte";
    import { InfoCircleSolid } from "flowbite-svelte-icons";
	import ExternalLink from "$components/ExternalLink.svelte";
	import Meta from "$components/Meta.svelte";

</script>

<Meta title="Rules" />
<h1>WinterJam 2026 Rules</h1>

<ol class="text-justify md:child:text-xl child:text-lg child:rounded-lg child:bg-slate-950 child:bg-opacity-30 child:p-4 list-decimal list-inside [&>li>h4]:inline [&>li>h4]:text-2xl [&>li::marker]:text-2xl [&>li::marker]:font-bold [&>li>span]:block">
    <li>
        <h4>
            Submissions must only be created between December 12th until January 10th UTC.
        </h4>
        <span>
            You may think about and plan your project ahead of time but all code, datapacks and resources (including textures, sounds, models and animations) must be made during the specified time window.<br>
            While the submissions window is between the 20th of December until the 10th of January, submissions can still be updated in the pack after that.
        </span>
        <div class="m-auto mt-2 md:w-4/5">
            <Alert color="blue">
                <span class="font-medium">
                    <InfoCircleSolid class="inline w-6 h-6 mb-1 mr-1" />
                    Adding new features to existing projects is allowed, but you must be able to prove that the new features were made during the event.
                    Existing content must not overshadow other submissions that were made during the event.
                </span>
            </Alert>
        </div>
    </li>
    <li>
        <h4>
            Submissions should fit with the broader themes of the jam.
        </h4>
        <span>
            These themes include anything that is related to winter and the holidays closely surrounding the event.
            Christmas, New Year and The Solstice events for the Northern or Southern hemisphear are all during this period.
            Other holidays that are not mentioned here are also permitted. If you are unsure feel free to ask us on discord.
        </span>
    </li>
    <li>
        <h4>
            Submissions must load on clients and dedicated servers without crashing the game.
        </h4>
        <span>
            Targeting only one of these environments is fine as long as loading in an unsupported environment does not crash or cause the game
            to be unplayable. (Please test on both, better to test first than fix later)
        </span>
    </li>
    <li>
        <h4>
            Third party dependencies such as libraries, frameworks, APIs and other mods are allowed.
        </h4>
        <span>
            You may depend on any existing mod/library that was created prior to the event, provided that your mod still adds new content on top of that.
            However, you are responsible for any issues that may occur and should fix them or report them to the respective developers.
            <br>
            You are also required to disclose all required dependencies while submitting your project including those that are built-in.
            (Your own libraries, APIs etc. do not have to be made during the event)
        </span>
    </li>
    <li>
        <h4>
            Submissions must not contain malicious code or act in bad faith.
        </h4>
        <span>
            For example, crashing the game, making the game unplayable, or harmfully tampering with other submissions are not allowed.
        </span>
    </li>
    <li>
        <h4>
            Submissions must have their source code visible on a public repository. (GitHub, Codeberg, GitLab, etc.)
        </h4>
        <span>
            Please upload your mod's source code to a public git repository, with a verifiable commit history.
            Your code does not need to be published under an open source license, having it visible-source all-rights-reserved is fine.
            <br>
            We will be verifying submitted mod jars against their respective source code repository.
        </span>
    </li>
    <li>
        <h4>
            No generative AI, LLMs or other "create the mod for me" tools
        </h4>
        <span>
            In its current form, there is no ethical consumption of generative AI. <strong class="underline">Therefore we have decided to ban it from this event.</strong><br>
            If you do not agree with this stance, that is okay, there are plenty of other mod jams you can participate in.<br>
            <br>
            Further, Winterjam is an event to celebrate modding and hone your programming skills,
            and we believe people should create their submissions themselves, not have an AI agent / chat bot, or other no-code tool (like ex. MCreator) do it for them.<br>
            <br>
            This rule concerns specifically AI-driven mod generators (creativemode.net, player.games, ...), interactive chatbots, (copilot, claude, codex, ...), multi-line text prediction, and autonomous ("agentic") AI, NOT single-line code completion built into your IDE, that may be powered by machine learning.
            We recognize that we may not be able to reliably detect this, but we ask all our participants ot adhere to these ethics rules.<br>
            <br>
            AI-generated proejct pages, descriptions or assets are also <strong class="underline">not allowed</strong>.
        </span>
    </li>
    <li>
        <h4>
            Past submissions are permitted.
        </h4>
        <span>
            You are allowed to resubmit past projects that have been updated; however, while they are permitted, they won't receive the same promotion or showcasing as new submissions.<br>
            If a new submission conflicts or crashes with a resubmitted old one, the newer one takes priority.
        </span>
    </li>
    <li>
        <h4>
            Submissions must be uploaded to CurseForge or Modrinth before the submission deadline.
        </h4>
        <span>
            They must also pass the respective platforms standard project review.<br>
            Participants are encouraged to upload their projects as soon as reasonably possible as the initial review process can take some time to complete.<br>
            <div class="m-auto mt-2 md:w-4/5">
            <Alert color="blue">
                <span class="font-medium">
                    <InfoCircleSolid class="inline w-6 h-6 mb-1 mr-1" />
                    Only submissions that are on CurseForge will be eligible for the CurseForge goodies pack.
                </span>
            </Alert>
            </div>
        </span>
    </li>
    <li>
        <h4>
            Submissions should be compatible with Minecraft 26.4.x and the NeoForge mod loader.
        </h4>
        <span>
            If you develop mods on another loader, we suggest you use <ExternalLink href="https://github.com/jaredlll08/MultiLoader-Template" class="underline" target="_self">MultiLoader-Template</ExternalLink> to be able to submit your project to be used in the modpack.
            This is not a hard requirement. Other versions and/or loaders are accepted, but to be included in the pack and server, your mod must be compatible with Minecraft 26.4 and NeoForge (specific NeoForge version TBD, will be coordinated on discord)<br>
        </span>
    </li>
</ol>
