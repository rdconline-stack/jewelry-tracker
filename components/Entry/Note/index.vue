<script setup lang="ts">
defineProps<{
	item: any
}>();
const emit = defineEmits(['close'])
</script>

<template>
	<v-card
		width="1100"
	>
		<v-card-title class="text-body-2">
			{{ $t('Remark') + ' ' + $t('Entry') }} <b>{{ item.entryNumber }}</b>
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-0">
			<EntryCloseTransaction
				:id="item.id"
			/>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				variant="tonal"
				:text="$t('close')"
				color="error"
				@click="emit('close', null)"
			></v-btn>
			<v-spacer></v-spacer>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>