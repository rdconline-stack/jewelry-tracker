<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>()

const dialog = ref(false);
const loading = ref(false);
const removeCast = async () => {
	loading.value = true;
	const res = await useCast().upsertDetail({
		castId: prop.item.castId,
		jewelryId: prop.item.id,
		status: 'deleted',
		isJewelryCancel: true
	});
	if (res) {
		emit('close', res)
	}
	loading.value = false;
	
}
</script>

<template>
	<v-banner
		color="red-accent-4"
		max-width="700"
	>
		<template v-slot:prepend>
			<v-avatar
				color="red-accent-4"
				icon="mdi-close-box"
			></v-avatar>
		</template>
		
		<v-banner-text class="pr-10">
			<strong class="text-body-1 font-weight-bold">ដកគ្រឿងចេញពីពុម្ភ?</strong>
			<div>
				<span>{{ $t('cast') }}: </span>
				<v-chip
					variant="elevated"
					color="indigo"
				>{{ item.castRemark }}
				</v-chip>
			</div>
			<div>
				<span>{{ $t('entryNumber') }}:</span>
				<span>{{ item.castEntryNumber }}</span>
			</div>
		</v-banner-text>
		
		<v-banner-actions>
			<v-btn
				variant="flat"
				:loading
				:disabled="loading"
				@click="removeCast"
			>Submit
			</v-btn>
			<v-spacer class="px-2"/>
			<v-btn @click="emit('close', null)">cancel</v-btn>
		</v-banner-actions>
	</v-banner>
</template>

<style scoped>

</style>