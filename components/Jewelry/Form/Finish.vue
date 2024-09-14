<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close'): void
}>();
const loading = ref(false);
const onSubmit = () => {
	loading.value = true;
}
</script>

<template>
	<v-card>
		<v-card-title class="text-body-2">{{ item.code }}</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">
			{{ item }}
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close')"/>
			<v-spacer/>
			<UtilBtnSubmit
				:loading
				@submit="onSubmit"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>