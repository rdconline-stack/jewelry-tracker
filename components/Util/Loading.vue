<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	text?: string,
	color?: 'success' | 'warning' | 'info' | 'primary';
	height?: string | number;
	width?: string | number;
}>(), {
	color: 'primary',
	text: $t('loadingData'),
	height: '200',
	width: 'auto',
})
</script>

<template>
	<v-sheet
		:width
		:height
		class="d-flex flex-column justify-center align-center ga-5 py-10 bg-transparent text-body-2"
	>
		<v-progress-circular
			:color
			size="60"
			width="5"
			indeterminate
		>
			<template #default>
				<v-icon icon="mdi-ring"/>
			</template>
		</v-progress-circular>
		<span :class="`text-${color}`">{{ text }}</span>
	</v-sheet>
</template>

<style scoped>

</style>