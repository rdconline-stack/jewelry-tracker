<script
	setup
	lang="ts"
>
defineProps<{
	item: any;
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>()
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2 font-weight-bold">{{ item.jewelryCode }}</v-card-title>
		<v-card-text class="pa-1">
			<EntryUtilDetailHistory
				:jewelry-id="item.jewelryId"
				:height="600"
				:show-entry="true"
				#default="{progress}"
			>
			</EntryUtilDetailHistory>
		</v-card-text>
		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer/>
		</v-card-actions>
	</v-card>

</template>

<style scoped>

</style>