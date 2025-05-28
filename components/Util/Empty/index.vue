<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	image?: string;
	title?: string;
	text?: string;
	size?: number;
	width?: number;
	opacity?: number;
	color?: 'primary' | 'error' | 'success' | 'warning';
	height?: number
}>(), {
	size: 200,
	width: 250,
	height: 250,
	title: '',
	text: '',
	color: 'primary',
	opacity: 100
});
</script>

<template>
	<v-empty-state
		class="primary bg-transparent cursor-help ma-0 pa-0 pb-3 indigo"
		:height
		:color
		:size="size"
		:text-width="width"
	>
		<template #media>
			<v-img
				height="100"
				:src="image || '/no-data-search.jpg'"
			/>
		</template>
		<template v-slot:title>
			<div
				:class="`opacity-${opacity} text-${color}`"
				class="text-h6 text-high-emphasis"
			>{{ title }}
			</div>
		</template>
		
		<template v-slot:text>
			<div
				class="text-body-1 "
				:class="`opacity-${opacity} text-${color}`"
			>{{ text }}
			</div>
		</template>
	</v-empty-state>
</template>

<style scoped>

</style>