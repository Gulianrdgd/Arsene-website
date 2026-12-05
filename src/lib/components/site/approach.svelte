<script lang="ts">
	import Eyebrow from '$lib/components/brand/eyebrow.svelte';

	const steps = [
		{
			n: '01',
			t: 'Systemen die samenwerken',
			b: 'Je oude websites en systemen gaan eindelijk met elkaar praten. Een beetje slimme software zorgt voor een stuk minder handwerk.'
		},
		{
			n: '02',
			t: 'AI waar het loont',
			b: 'Ik denk mee over nieuwe AI-mogelijkheden en maak je bedrijf AI-ready. Echt werk besparen en niet meegaan met de hype.'
		},
		{
			n: '03',
			t: 'Jij blijft de baas',
			b: 'Ik verkoop je niet een systeem waar je aan vast zit. We zorgen voor een duurzame en wendbare oplossing.'
		}
	];
</script>

<section id="help" class="help surface-dark">
	<div class="help-inner">
		<header class="help-head" data-reveal="rise">
			<Eyebrow num="01" tone="dark">Zo help ik</Eyebrow>
			<h2 class="help-title">Van vastzitten naar vooruit.</h2>
		</header>

		<ol class="help-panels">
			{#each steps as s, i (s.n)}
				<li class="panel" data-reveal="rise" data-reveal-delay={i * 80}>
					<span class="panel-index" aria-hidden="true">{s.n}</span>
					<h3 class="panel-title">{s.t}</h3>
					<p class="panel-body">{s.b}</p>
					<span class="panel-dash" aria-hidden="true"></span>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.help {
		background: var(--color-canvas);
		color: var(--color-text);
		padding: var(--space-section) var(--space-gutter);
	}
	.help-inner {
		max-width: var(--content-max);
		margin: 0 auto;
	}

	.help-title {
		max-width: 6.5em;
		margin-top: var(--space-stack);
		font-family: var(--font-primary);
		font-size: var(--text-h2);
		font-weight: 700;
		line-height: 0.95;
		letter-spacing: -0.045em;
		color: var(--color-text);
	}
	.help-panels {
		margin-top: calc(var(--space-stack) * 2);
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 16px;
		list-style: none;
		padding: 0;
	}

	.panel {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: 260px;
		padding: 28px;
		background: var(--color-surface);
		border: 1px solid color-mix(in srgb, var(--color-text) 18%, transparent);
		border-radius: var(--radius-2);
		transition: border-color 200ms var(--ease-out);
	}
	@media (hover: hover) and (pointer: fine) {
		.panel:hover {
			border-color: var(--color-accent);
		}
	}
	.panel-index {
		position: absolute;
		top: 28px;
		right: 28px;
		font-family: var(--font-secondary);
		font-size: var(--text-label);
		font-weight: 500;
		letter-spacing: 0.14em;
		color: var(--color-accent-text);
	}
	.panel-title {
		padding-right: 3rem;
		font-family: var(--font-primary);
		font-size: var(--text-h3);
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.02em;
		color: var(--color-text);
	}
	.panel-body {
		margin-top: 12px;
		font-family: var(--font-primary);
		font-size: var(--text-body);
		line-height: 1.6;
		color: var(--color-text-muted);
	}
	.panel-dash {
		margin-top: auto;
		padding-top: 28px;
		width: 40px;
		border-bottom: 2px solid var(--color-accent);
	}

	@media (min-width: 768px) {
		.help-panels {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: var(--space-gutter);
		}
		.help-panels .panel:last-child {
			grid-column: 1 / -1;
		}
	}
	@media (min-width: 1024px) {
		.help-panels {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 20px;
		}
		.help-panels .panel:last-child {
			grid-column: auto;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.panel {
			transition: none;
		}
	}
</style>
