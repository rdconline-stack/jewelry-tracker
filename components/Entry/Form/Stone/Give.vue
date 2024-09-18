<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(event: 'close', res: any | null): void
}>();

const loading = ref(false);

const submitData = ref<any>({})

const onSubmit = async () => {
	loading.value = true;
	useUtil().testJson(submitData.value);
	loading.value = false;
}
</script>

<template>
	<v-card width="500">
		<v-card-title class="text-body-2 d-flex flex-row align-center ga-2 bg-indigo-lighten-4">
			<v-icon icon="mdi-arrow-up-circle"></v-icon>
			{{ $t('give') + $t('stone') }}!
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-2">{{ item }}</v-card-text>
		<v-divider/>
		<v-card-actions>
			<UtilBtnClose @close="emit('close', null)"/>
			<v-spacer/>
			<UtilBtnSubmit
				@submit="onSubmit"
				:loading
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>