<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close'): string
}>()
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2">{{ item.entryNumber }}</v-card-title>
		<v-card-text class="pa-1">
			{{ item }}
		</v-card-text>
		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>