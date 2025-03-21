<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item?: any | null
	title: string;
	icon: string;
}>();
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>()

const form = ref();
const submitData = ref({
	id: null,
	code: null,
	title: null,
	description: null,
	isStrictStonePhoto: false,
	isStrictAssemblyPhoto: false,
});

const loading = ref(false);
const onSubmit = async () => {
	loading.value = true;
	const res = await useJewelry().upsertCategory(submitData.value)
	if (res) {
		emit('close', res)
	}
	loading.value = false;
};
onMounted(() => {
	if (prop.item) {
		submitData.value.id = prop.item.id;
		submitData.value.code = prop.item.code;
		submitData.value.title = prop.item.title;
		submitData.value.description = prop.item.description;
		submitData.value.isStrictAssemblyPhoto = prop.item.isStrictAssemblyPhoto;
		submitData.value.isStrictStonePhoto = prop.item.isStrictStonePhoto;
	}
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close', null)"
	>
		<template #default>
			<v-form v-model="form">
				<div class="pa-2 d-flex flex-column ga-4">
					<v-text-field
						width="280"
						:label="$t('code')"
						:rules="[(v:any) => !!v || 'Required fields']"
						v-model="submitData.code"
					
					></v-text-field>
					<v-text-field
						width="280"
						:label="$t('title')"
						v-model="submitData.title"
						:rules="[(v:any) => !!v || 'Required fields']"
					></v-text-field>
					<v-textarea
						v-model="submitData.description"
						rows="2"
						:label="$t('description')"
						hide-details
					/>
					<v-row
						dense
						no-gutters
						align="center"
						justify="space-between"
						class="text-body-2"
					>
						<v-col>
							<span>{{ $t('strictAssemblyPhoto') + '📏' }}:</span>
						</v-col>
						<v-col cols="2">
							<v-checkbox
								v-model="submitData.isStrictAssemblyPhoto"
								hide-details
							/>
						</v-col>
					</v-row>
					<v-row
						dense
						no-gutters
						align="center"
						justify="space-between"
						class="text-body-2"
					>
						<v-col>
							<span>{{ $t('strictStonePhoto') + '💎' }}:</span>
						</v-col>
						<v-col cols="2">
							<v-checkbox
								hide-details
								v-model="submitData.isStrictStonePhoto"
							/>
						</v-col>
					</v-row>
				</div>
			</v-form>
		</template>
		<template #submit>
			<v-btn
				:disabled="loading || !form"
				:text="item ? 'update' :'save'"
				color="primary"
				variant="elevated"
				:loading
				@click="onSubmit"
			></v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>