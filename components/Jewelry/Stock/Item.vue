<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();

</script>

<template>
	<v-card
		width="250"
	>
		<v-img
			height="150px"
			:src="item.avatarUrl"
			cover
		></v-img>
		
		<v-card-title class="pa-1 text-body-1 d-flex flex-row">
			<div>{{ item.jewelryCode }}</div>
			<v-spacer></v-spacer>
			<b>{{ item.grade }}</b>
		</v-card-title>
		
		<v-row
			dense
			justify="space-between"
			class="text-body-2 pa-1"
		>
			<v-col>{{ $t('weight') }}: <b class="text-indigo-accent-4">{{ formatNumber(item.currentWeight) }}</b>
			</v-col>
			<v-col align="end">
				{{ item.size }}
			</v-col>
		</v-row>
		<v-divider/>
		<v-card-actions class="py-0">
			<span>{{ $t(item.status) }}</span>
			<v-spacer></v-spacer>
			<v-icon :icon="item.status == 'send' ? 'mdi-send-clock-outline' : item.status == 'received' ? 'mdi-check-circle-outline' : ''"/>
		
		</v-card-actions>
	
	</v-card>
</template>

<style scoped>

</style>