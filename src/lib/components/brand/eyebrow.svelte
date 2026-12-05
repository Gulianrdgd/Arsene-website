<script lang="ts">
	import { cn } from '$lib/utils.js';

	// Eyebrow — the mono, uppercase section label. Leads with an em-dash and,
	// optionally, a two-digit section number. AA-safe mint (#006B50) on paper,
	// Mint Bright on teal (tone="dark"), ink on the mint slab (tone="ink").
	let {
		num,
		tone = 'light',
		class: className,
		children
	}: {
		num?: string;
		tone?: 'light' | 'dark' | 'ink';
		class?: string;
		children: import('svelte').Snippet;
	} = $props();
</script>

<div
	class={cn(
		'font-mono text-[11px] font-medium tracking-[0.14em] uppercase',
		tone === 'dark'
			? 'text-mint-bright'
			: tone === 'ink'
				? 'text-ink'
				: 'text-(--color-accent-text)',
		className
	)}
>
	— {num ? `${num} · ` : ''}{@render children()}
</div>
