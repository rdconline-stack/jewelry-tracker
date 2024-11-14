<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();

const emit = defineEmits<{
	(e: 'selected'): void
}>()

</script>

<template>
	<v-hover #default="{props, isHovering}">
		<v-card
			
			width="257"
			v-bind="props"
			:elevation="isHovering ? 5 : 0"
			@click="emit('selected')"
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
				<UtilMaterialView
					:code="item.materialCode"
					:level="item.netLevel"
				/>
				<v-spacer/>
				<v-chip
					class="text-body-2 font-weight-bold"
					:text="$t(item.status)"
					:append-icon="
					item.status == 'send' ? 'mdi-send-clock-outline' :
				                item.status == 'pending' ? 'mdi-clock-alert-outline' :
				                 ''
				"
					:color="
					item.status == 'send' ? 'warning' :
				                item.status == 'pending' ? 'error' :
				                 ''
				"
				/>
			</v-card-actions>
		
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>