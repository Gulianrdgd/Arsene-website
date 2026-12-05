<script lang="ts">
	import logoDark from '$lib/assets/logo-dark.png';
</script>

<footer class="bg-teal-deep px-(--space-gutter) py-8">
	<div class="mx-auto flex max-w-275 flex-col items-center justify-between gap-4 sm:flex-row">
		<img src={logoDark} alt="arsene" class="h-6 w-auto select-none" />
		<div
			class="text-center font-mono text-[12px] tracking-[0.06em] text-[rgba(217,232,228,0.55)] sm:text-left"
		>
			<span class="block whitespace-nowrap sm:inline">Julian van der Horst</span>
			<span class="hidden px-1.5 text-mint-bright sm:inline">·</span>
			<a
				href="mailto:info@arsene.nl"
				class="inline-flex min-h-11 items-center text-[rgba(217,232,228,0.82)] no-underline transition-opacity hover:opacity-70"
			>
				info@arsene.nl
			</a>
			<span class="whitespace-nowrap"
				><span class="px-1.5 text-mint-bright">·</span> Nijmegen, NL</span
			>
			<span class="block whitespace-nowrap sm:inline"
				><span class="hidden px-1.5 text-mint-bright sm:inline">·</span> KVK 42087289</span
			>
		</div>
	</div>
</footer>
