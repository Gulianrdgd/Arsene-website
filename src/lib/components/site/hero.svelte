<script lang="ts">
	import portrait from '$lib/assets/julian-hero.png';
	import { Button } from '$lib/components/ui/button/index.js';

	const services = ['Websites', 'Systeemintegratie', 'AI-advies'];
</script>

<section id="top" class="hero">
	<div class="hero-grid">
		<div class="hero-head">
			<h1 class="hero-title load-rise" style="--i: 0">
				<span class="line">Digitale</span>
				<span class="line">infrastructuur</span>
				<span class="line">die <span class="marker load-wipe">écht werkt</span></span>
			</h1>
		</div>

		<ul class="hero-services load-rise" style="--i: 2" aria-label="Diensten">
			{#each services as service (service)}
				<li>{service}</li>
			{/each}
		</ul>

		<div class="hero-copy">
			<p class="hero-intro load-rise" style="--i: 2">
				Alles gaat digitaal en steeds makkelijker, maar jij zit vast aan oude websites en systemen
				die niet samenwerken. Ik ben Julian van der Horst en ik bedenk slimme oplossingen en denk met je mee over
				waar AI in jouw bedrijf écht iets oplost.
			</p>
			<div class="hero-actions load-rise" style="--i: 3">
				<Button size="lg" arrow href="#contact">Neem contact op</Button>
				<Button size="lg" variant="outline" href="#help">Zo help ik</Button>
			</div>
		</div>

		<p class="hero-meta load-rise" style="--i: 3">
			<span>Direct mailen</span>
			<span class="hero-meta-rule" aria-hidden="true"></span>
			<a href="mailto:info@arsene.nl">[ info@arsene.nl ]</a>
		</p>

		<div class="hero-portrait load-media">
			<enhanced:img
				src={portrait}
				alt="Julian van der Horst, arsene"
				width="1261"
				height="1400"
				sizes="(min-width: 1024px) 480px, 360px"
				draggable="false"
			/>
		</div>
	</div>
</section>

<style>
	.hero {
		background: var(--color-canvas);
		color: var(--color-text);
		padding: calc(var(--space-section) * 0.6) var(--space-gutter) 0;
	}

	.hero-grid {
		max-width: var(--content-max);
		margin: 0 auto;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas:
			'head'
			'copy'
			'meta'
			'services'
			'portrait';
		row-gap: var(--space-stack);
	}

	.hero-head {
		grid-area: head;
	}

	.hero-title {
		font-family: var(--font-primary);
		font-size: var(--text-h1);
		font-weight: 700;
		line-height: 0.95;
		letter-spacing: -0.045em;
		color: var(--color-text);
	}
	.hero-title .line {
		display: block;
		white-space: nowrap;
	}

	.hero-services {
		grid-area: services;
		display: flex;
		flex-wrap: wrap;
		gap: 0 0.5rem;
		font-family: var(--font-secondary);
		font-size: var(--text-label);
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}
	.hero-services li + li::before {
		content: '/';
		margin-right: 0.5rem;
	}

	.hero-copy {
		grid-area: copy;
	}
	.hero-intro {
		max-width: 46ch;
		font-family: var(--font-primary);
		font-size: var(--text-body);
		line-height: 1.6;
		color: var(--color-text-muted);
	}
	.hero-actions {
		margin-top: var(--space-stack);
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.hero-actions :global(a) {
		justify-content: space-between;
		min-height: 48px;
	}

	.hero-meta {
		grid-area: meta;
		display: flex;
		align-items: center;
		gap: 14px;
		font-family: var(--font-secondary);
		font-size: var(--text-label);
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}
	.hero-meta > span:first-child {
		white-space: nowrap;
	}
	.hero-meta-rule {
		flex: 1 1 24px;
		max-width: 72px;
		min-width: 24px;
		height: 1px;
		background: var(--color-divider);
	}
	.hero-meta a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--color-text);
		text-transform: none;
		letter-spacing: 0.04em;
		font-size: var(--text-small);
		white-space: nowrap;
		text-decoration: none;
		text-underline-offset: 4px;
		transition: color 200ms var(--ease-out);
	}
	.hero-meta a:hover {
		text-decoration: underline;
	}
	.hero-meta a:focus-visible {
		outline: 3px solid var(--color-focus-ring);
		outline-offset: 4px;
		border-radius: var(--radius-1);
	}

	.hero-portrait {
		grid-area: portrait;
		justify-self: center;
		align-self: end;
		width: 100%;
		max-width: 360px;
		margin-top: var(--space-stack);
	}
	.hero-portrait :global(img) {
		display: block;
		width: 100%;
		height: auto;
		user-select: none;
	}

	/* Medium: headline full width, 6/6 lower band, portrait right. */
	@media (min-width: 768px) {
		.hero-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
			grid-template-rows: auto auto auto 1fr;
			grid-template-areas:
				'head head'
				'copy portrait'
				'meta portrait'
				'services portrait';
			column-gap: var(--space-gutter);
		}
		.hero-actions {
			flex-direction: row;
			flex-wrap: wrap;
		}
		.hero-actions :global(a) {
			justify-content: center;
		}
		.hero-services {
			align-self: start;
		}
		.hero-portrait {
			justify-self: end;
			margin-top: 0;
		}
	}

	/* Expanded: anchor map. Headline band ~78%, service list top-right,
	   7/5 lower band, portrait up to 480px standing on the teal slab. */
	@media (min-width: 1024px) {
		.hero-grid {
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
			grid-template-rows: auto auto 1fr;
			grid-template-areas:
				'head services'
				'copy portrait'
				'meta portrait';
		}
		.hero-head {
			grid-column: 1 / -1;
			grid-row: 1;
			max-width: 78%;
		}
		.hero-services {
			grid-area: services;
			grid-row: 1;
			justify-self: end;
			align-self: start;
			flex-direction: column;
			align-items: flex-end;
			gap: 6px;
			margin-top: calc(var(--text-h1) * 0.95 + 0.5rem);
			padding-top: 14px;
			position: relative;
		}
		.hero-services::before {
			content: '';
			position: absolute;
			top: 0;
			right: 0;
			width: 24px;
			height: 1px;
			background: var(--color-text-muted);
		}
		.hero-services li + li::before {
			content: none;
		}
		.hero-copy {
			padding-top: var(--space-stack);
		}
		.hero-meta {
			align-self: start;
			margin-top: 1rem;
		}
		.hero-meta-rule {
			flex-basis: 120px;
			max-width: 120px;
		}
		.hero-portrait {
			max-width: 480px;
			margin-top: var(--space-stack);
		}
	}
</style>
