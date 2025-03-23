<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	item: any,
	minWidth?: number | string,
	border?: boolean,
	showInit?: boolean,
}>(), {
	showInit: false,
	border: false,
	minWidth: 120
})
</script>

<template>
	<v-card
		:minWidth
		:border
		class="pa-1 d-flex flex-column align-start text-caption"
	>
		<div
			class="d-flex flex-row"
			v-if="showInit"
		>
			<pre>{{ $t('weightInit') }}:</pre>
			<v-sheet
				min-width="60"
				class="text-body-2 text-end"
			>{{ formatNum(item.initWeight) }}
			</v-sheet>
		</div>
		<div
			class="d-flex flex-row align-center"
		>
			<pre>{{ $t('weightLatest') }}:</pre>
			<v-sheet
				min-width="60"
				class="text-body-2 text-end"
			>
				<v-chip
					size="small"
					class="font-weight-bold"
					variant="flat"
					color="primary"
				>{{ formatNum(item.updatedWeight) }}
				</v-chip>
			</v-sheet>
		</div>
	</v-card>
</template>

<style scoped>

</style>