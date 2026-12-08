<script lang="ts">
    import classNames from "classnames";

	export let date: Date;
	export let now = Date.now();

    let className: string | undefined = undefined;
    export { className as class };

	$: diff = date.getTime() - now;

	$: days = Math.floor(diff / (1000 * 60 * 60 * 24));

	$: hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

	$: minutes = Math.floor((diff / (1000 * 60)) % 60);

	$: seconds = Math.floor((diff / 1000) % 60);
</script>

<div class={classNames("grid grid-flow-col gap-5 text-center auto-cols-max", className)}>
	<div class="flex flex-col">
		<span class="countdown font-mono text-5xl">
			<span>{`${days}`.padStart(2, '0')}</span>
		</span>
		{days === 1 ? 'day' : 'days'}
	</div>
	<div class="flex flex-col">
		<span class="countdown font-mono text-5xl">
			<span>{`${hours}`.padStart(2, '0')}</span>
		</span>
		{hours === 1 ? 'hour' : 'hours'}
	</div>
	<div class="flex flex-col">
		<span class="countdown font-mono text-5xl">
			<span>{`${minutes}`.padStart(2, '0')}</span>
		</span>
		min
	</div>
	<div class="flex flex-col">
		<span class="countdown font-mono text-5xl">
			<span>{`${seconds}`.padStart(2, '0')}</span>
		</span>
		sec
	</div>
</div>


