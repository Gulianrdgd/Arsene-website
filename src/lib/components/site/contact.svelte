<script lang="ts">
	import Eyebrow from '$lib/components/brand/eyebrow.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { ArrowUpRight } from '@lucide/svelte';

	const socials = [
		{
			label: 'LinkedIn',
			caption: 'julian-van-der-horst',
			href: 'https://www.linkedin.com/in/julian-van-der-horst-80498120/'
		},
		{
			label: 'GitHub',
			caption: 'Gulianrdgd',
			href: 'https://github.com/Gulianrdgd'
		}
	];
</script>

<section id="contact" class="contact">
	<div class="contact-inner">
		<div class="contact-head" data-reveal="rise">
			<div class="contact-rule-row">
				<Eyebrow num="02" tone="ink">Contact</Eyebrow>
				<span class="contact-rule" aria-hidden="true"></span>
				<p class="contact-bracket">[ Bericht &gt; Afspraak &gt; Aan de slag ]</p>
			</div>
			<h2 class="contact-title">Laten we praten.</h2>
		</div>

		<div class="contact-band">
			<p class="contact-intro" data-reveal="rise">
				Ik ben altijd in voor een goed gesprek, geheel vrijblijvend. Of je nu een idee hebt, een
				probleem wilt bespreken of gewoon wilt kennismaken, stuur me een berichtje en we plannen een
				afspraak.
			</p>

			<div class="contact-mail" data-reveal="rise" data-reveal-delay="70">
				<span class="contact-mail-label">E-mail</span>
				<a class="contact-mail-link" href="mailto:info@arsene.nl">
					<span>info@arsene.nl</span>
					<span class="contact-mail-underline underline-wipe" aria-hidden="true"></span>
				</a>
				<Button
					size="lg"
					arrow
					href="mailto:info@arsene.nl?subject=Kennismaking"
					class="contact-primary">Plan een kennismaking</Button
				>
			</div>

			<ul class="contact-socials" data-reveal="rise" data-reveal-delay="140">
				{#each socials as s (s.label)}
					<li>
						<a class="contact-bar" href={s.href} target="_blank" rel="noopener noreferrer">
							<span class="contact-bar-label">
								<span>{s.label}</span>
								<span class="contact-bar-caption">{s.caption}</span>
							</span>
							<ArrowUpRight class="contact-bar-arrow" size={18} aria-hidden="true" />
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.contact {
		background: var(--color-slab-bright);
		color: var(--color-text);
		padding: var(--space-section) var(--space-gutter);
	}
	.contact-inner {
		max-width: var(--content-max);
		margin: 0 auto;
	}

	.contact-rule-row {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.contact-rule {
		display: none;
	}
	.contact-bracket {
		font-family: var(--font-secondary);
		font-size: var(--text-label);
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-text);
	}

	.contact-title {
		margin-top: var(--space-stack);
		max-width: 5em;
		font-family: var(--font-primary);
		font-size: var(--text-h2);
		font-weight: 700;
		line-height: 0.95;
		letter-spacing: -0.045em;
		color: var(--color-text);
	}

	.contact-band {
		margin-top: calc(var(--space-stack) * 2);
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas:
			'intro'
			'mail'
			'socials';
		gap: var(--space-stack);
	}

	.contact-intro {
		grid-area: intro;
		max-width: 40ch;
		font-family: var(--font-primary);
		font-size: var(--text-body);
		line-height: 1.6;
		color: var(--color-text);
	}

	.contact-mail {
		grid-area: mail;
		display: flex;
		flex-direction: column;
		padding-top: 20px;
		border-top: 1px solid var(--color-text);
	}
	.contact-mail-label {
		font-family: var(--font-secondary);
		font-size: var(--text-label);
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}
	.contact-mail-link {
		position: relative;
		align-self: flex-start;
		max-width: 100%;
		margin-top: 12px;
		padding-bottom: 14px;
		font-family: var(--font-secondary);
		font-size: var(--text-display-mono);
		font-weight: 500;
		line-height: 1.1;
		letter-spacing: -0.02em;
		color: var(--color-text);
		text-decoration: none;
		overflow-wrap: anywhere;
	}
	.contact-mail-underline {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 4px;
		background: var(--color-text);
		transform-origin: left center;
	}
	.contact-mail-underline:global(.underline-wipe) {
		scale: 1 0.5;
		transition:
			transform 600ms var(--ease-out) 420ms,
			scale 160ms var(--ease-out);
	}
	@media (hover: hover) and (pointer: fine) {
		.contact-mail-link:hover .contact-mail-underline {
			scale: 1 1;
		}
	}
	.contact-mail-link:focus-visible {
		outline: 3px solid var(--color-focus-ring);
		outline-offset: 4px;
		border-radius: var(--radius-1);
	}

	.contact-mail :global(.contact-primary) {
		margin-top: var(--space-stack);
		width: 100%;
		min-height: 56px;
		justify-content: space-between;
		background: var(--color-text);
		border-color: var(--color-text);
		color: var(--color-canvas);
	}
	.contact-mail :global(.contact-primary:hover) {
		background: var(--teal-deep);
		border-color: var(--teal-deep);
	}

	.contact-socials {
		grid-area: socials;
		display: flex;
		flex-direction: column;
		gap: 12px;
		list-style: none;
		padding: 0;
	}
	.contact-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		min-height: 56px;
		padding: 0 18px;
		border: 1.5px solid var(--color-control-border);
		border-radius: var(--radius-2);
		font-family: var(--font-primary);
		font-size: var(--text-body);
		font-weight: 600;
		letter-spacing: -0.01em;
		color: var(--color-text);
		text-decoration: none;
		transition:
			background-color 200ms var(--ease-out),
			color 200ms var(--ease-out);
	}
	.contact-bar-label {
		display: flex;
		align-items: center;
		gap: 10px;
		min-width: 0;
	}
	.contact-bar-caption {
		font-family: var(--font-secondary);
		font-size: var(--text-small);
		font-weight: 400;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.contact-bar :global(.contact-bar-arrow) {
		flex-shrink: 0;
		transition: transform 160ms var(--ease-out);
	}
	@media (hover: hover) and (pointer: fine) {
		.contact-bar:hover {
			background: var(--color-text);
			color: var(--color-canvas);
		}
		.contact-bar:hover :global(.contact-bar-arrow) {
			transform: translate(2px, -2px);
		}
	}
	.contact-bar:focus-visible {
		outline: 3px solid var(--color-focus-ring);
		outline-offset: 3px;
	}
	.contact-bar:active {
		transform: translateY(1px);
	}

	@media (min-width: 768px) {
		.contact-band {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			grid-template-rows: auto 1fr;
			grid-template-areas:
				'intro mail'
				'socials mail';
			column-gap: var(--space-gutter);
		}
	}

	@media (min-width: 1024px) {
		.contact-rule-row {
			flex-direction: row;
			align-items: center;
			gap: 20px;
		}
		.contact-rule {
			display: block;
			flex: 1;
			height: 1px;
			background: color-mix(in srgb, var(--color-text) 25%, transparent);
		}
		.contact-band {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.contact-bar,
		.contact-bar :global(.contact-bar-arrow),
		.contact-mail-underline:global(.underline-wipe) {
			transition: none;
		}
	}
</style>
