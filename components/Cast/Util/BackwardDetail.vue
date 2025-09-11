<script
	setup
	lang="ts"
>

const prop = withDefaults(defineProps<{
	id: number;
	jewelryId: number;
	icon?: string;
	title?: string;
	note?: string;
	type?: 'warning' | 'error' | 'success'
}>(), {})
const loading = ref(false)
const emit = defineEmits<{
	(e: 'cancel', res?: any): void;
}>()
const submit = async () => {
	loading.value = true;
	if (prop.id) {
		const res = await useCast().backwardDetail(prop.id)
		if (res) emit('cancel', res)
	}
	loading.value = false
}
</script>

<template>
	<UtilDialogCard
		:icon
		:title
		color="error"
		@close="emit('cancel')"
	>
		<JewelryRecord :jewelry-id="jewelryId"/>
		<template #submit>
			<v-spacer/>
			<div>
				<v-alert
					variant="tonal"
					density="compact"
					class="text-body-2"
					:type="type"
				>{{ note }}
				</v-alert>
			</div>
			<v-btn
				:disabled="loading"
				:loading="loading"
				:text="$t('confirm')"
				variant="elevated"
				color="indigo"
				@click="!loading ?submit(): undefined"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>