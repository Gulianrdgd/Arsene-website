<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import logo from '$lib/assets/logo.png';

	const links = [{ label: 'Zo help ik', href: '#help' }];
</script>

<header
	class="sticky top-0 z-20 flex items-center justify-between border-b border-warm-400/60 bg-paper/80 px-(--space-gutter) py-2.5 backdrop-blur-md backdrop-saturate-150"
>
	<a
		href="#top"
		class="inline-flex min-h-11 items-center transition-opacity hover:opacity-70"
		aria-label="arsene — naar boven"
	>
		<img src={logo} alt="arsene" class="h-5 w-auto select-none" />
	</a>
	<nav class="flex items-center gap-7">
		{#each links as link (link.href)}
			<a
				href={link.href}
				class="inline-flex min-h-11 items-center font-mono text-[11px] tracking-[0.14em] text-warm-800 uppercase no-underline transition-opacity not-sm:hidden hover:opacity-70"
			>
				{link.label}
			</a>
		{/each}
		<Button size="sm" arrow href="#contact" class="min-h-11">Neem contact op</Button>
	</nav>
</header>
