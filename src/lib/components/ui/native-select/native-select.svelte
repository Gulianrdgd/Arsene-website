<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils.js';
	import type { HTMLSelectAttributes } from 'svelte/elements';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';

	type NativeSelectProps = Omit<WithElementRef<HTMLSelectAttributes>, 'size'> & {
		size?: 'sm' | 'default';
	};

	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		size = 'default',
		children,
		...restProps
	}: NativeSelectProps = $props();
</script>

<div
	class={cn(
		'cn-native-select-wrapper group/native-select relative w-fit has-[select:disabled]:opacity-50',
		className
	)}
	data-slot="native-select-wrapper"
	data-size={size}
>
	<select
		bind:value
		bind:this={ref}
		data-slot="native-select"
		data-size={size}
		class="w-full min-w-0 cursor-pointer appearance-none rounded-lg border-[1.5px] border-warm-400 bg-surface py-2.5 pr-9 pl-3 text-[15px] text-ink transition-[border-color] duration-150 ease-[var(--ease-out)] outline-none focus-visible:border-ink disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:border-signal"
		{...restProps}
	>
		{@render children?.()}
	</select>
	<ChevronDownIcon
		class="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-warm-600 select-none"
		aria-hidden
		data-slot="native-select-icon"
	/>
</div>
