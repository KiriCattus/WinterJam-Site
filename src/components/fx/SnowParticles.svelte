<script context="module" lang="ts">
	import { initParticlesEngine } from '@tsparticles/svelte';
	import type { Engine } from '@tsparticles/engine';
	import { loadSlim } from '@tsparticles/slim';

	const initializeParticles = (engine: Engine) => loadSlim(engine);
</script>

<script lang="ts">
	import Particles from '@tsparticles/svelte';
	import type { ISourceOptions } from '@tsparticles/engine';
	import classNames from 'classnames';
	import { onMount } from 'svelte';

	let className = '';
	export { className as class };

	export let animate = true;
	let particlesReady = false;

	export let particlesConfig: ISourceOptions = {
		fullScreen: {
			enable: true,
			zIndex: -5
		},
		fpsLimit: 60,
		particles: {
			links: {
				color: {
					value: '#ffffff'
				},
				distance: 500,
				opacity: 0.4,
				width: 2
			},
			move: animate
				? {
						direction: 'bottom',
						enable: true,
						outModes: {
							bottom: 'out',
							left: 'out',
							right: 'out',
							top: 'out',
							default: 'out'
						}
				  }
				: {},
			number: {
				density: {
					enable: true
				},
				value: 450
			},
			opacity: {
				random: {
					enable: true,
					minimumValue: 0.2
				},
				value: {
					min: 0.05,
					max: 0.6
				},
				animation: {
					speed: 1,
					minimumValue: 0.1
				}
			},
			size: {
				random: {
					enable: true,
					minimumValue: 0.1
				},
				value: {
					min: 1,
					max: 10
				},
				animation: {
					speed: 40,
					minimumValue: 0.1
				}
			}
		}
	};

	onMount(() => {
		void initParticlesEngine(initializeParticles)
			.then(() => {
				particlesReady = true;
			})
			.catch((error: unknown) => {
				console.error('Failed to initialize tsParticles', error);
			});
	});
</script>

{#if particlesReady}
	<Particles
		class={classNames('inset-0 bg-black bg-opacity-20', className)}
		options={particlesConfig}
	/>
{/if}
