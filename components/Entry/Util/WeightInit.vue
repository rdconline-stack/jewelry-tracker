<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>()
</script>

<template>
	<div class="d-flex flex-column ga-0 text-body-2 align-end">
		<div>{{ $t('init') }}៖ <b class="text-indigo-accent-4">{{ formatNum(item.weightInit) }}</b></div>
		<div class="text-caption">{{ $t('spare') }}៖ <span>{{ formatNum(item.weightSpare) }}</span></div>
		<v-divider
			class="w-66 my-1"
			thickness="1"
			color="black"
		/>
		<div>{{ $t('jeweller') }}៖
			<v-chip
				size="small"
				color="orange"
				class="font-weight-bold"
			>{{ formatNum(item.weightJeweller) }}
			</v-chip>
		</div>
	
	</div>
</template>

<style scoped>

</style>