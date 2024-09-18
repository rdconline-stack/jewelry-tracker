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
		<v-card-title class="text-body-2 d-flex flex-row align-center ga-2 bg-red-lighten-5">
			<v-icon icon="mdi-arrow-down-circle"></v-icon>
			{{ $t('return') + $t('stone') }}! <b>{{ item.jewelryCode }}</b>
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