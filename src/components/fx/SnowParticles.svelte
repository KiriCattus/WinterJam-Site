<script context="module" lang="ts">
	import type { Engine } from '@tsparticles/engine';
	import { initParticlesEngine } from '@tsparticles/svelte';
	import { loadSlim } from '@tsparticles/slim';

	const particlesInit = (engine: Engine) => loadSlim(engine);
</script>

<script lang="ts">
	import { browser } from '$app/environment';
	import Particles from '@tsparticles/svelte';
	import type { ISourceOptions } from '@tsparticles/engine';

	import classNames from 'classnames';

	if (browser) {
		void initParticlesEngine(particlesInit);
	}

	let className = '';
	export { className as class };

	export let animate = true;

	export let particlesConfig: ISourceOptions = {
		fullScreen: {
			enable: true,
			zIndex: -5
		},
		fpsLimit: 60,
		particles: {
			attract: animate
				? {
						enable: true,
						distance: 500,
						rotate: {
							x: 600,
							y: 1200
						}
				  }
				: undefined,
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

</script>
<Particles class={classNames("inset-0 bg-black bg-opacity-20", className)} options={particlesConfig} />
