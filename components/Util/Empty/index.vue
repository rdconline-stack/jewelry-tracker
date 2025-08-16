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
	color?: 'primary' | 'error' | 'success' | 'warning' | 'orange-lighten-3';
	height?: number
}>(), {
	image: '/png/empty-default.png',
	size: 100,
	width: 250,
	height: 250,
	title: $t('noData') + '!',
	text: 'សូមត្រួតពិនិត្យមើលទិន្នន័យម្តងទៀត',
	color: 'primary',
	opacity: 100
});
</script>

<template>
	<v-empty-state
		class="primary bg-transparent cursor-help ma-0 pa-0 pb-3 indigo border-0"
		:height
		:color
		:size="size"
		:text-width="width"
	>
		<template #media>
			<v-img
				v-if="image"
				:min-width="size"
				:min-height="size"
				:src="image"
			/>
			<v-icon
				v-if="!image"
				icon="mdi-magnify-remove-outline"
				:size
				:color
			/>
		</template>
		<template v-slot:title>
			<div
				class="text-subtitle-1 font-weight-bold"
				:class="`opacity-${opacity} text-${color}`"
			>{{ title }}
			</div>
		</template>
		
		<template v-slot:text>
			<div
				class="text-caption text-medium-emphasis text-blue-grey"
			>{{ text }}
			</div>
		</template>
	</v-empty-state>
</template>

<style scoped>

</style>