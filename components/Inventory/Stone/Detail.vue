<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res: any): void;
}>();
const form = ref(null);
const payload = ref<any>({
	id: null,
	avatarUrl: null,
	shapeId: null,
	typeId: null,
	code: null,
	color: null,
	colorCode: null,
	description: null,
	priceAsQuantity: null,
	priceAsWeight: null,
	length: null,
	width: null,
	depth: null,
})
const loading = ref(false);
const res = ref<any | null>(null);
const updateStone = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		loading.value = true;
		try {
			const data = await useStone().updateStockInfo(payload.value);
			if (data) res.value.code = payload.value.code;
		} catch (e) {
			console.log(e)
		} finally {
			loading.value = false;
		}
	}
}

onMounted(() => {
	Object.keys(payload.value).forEach((key) => {
		payload.value[key] = prop.item[key];
	})
})

</script>

<template>
	<v-card>
		<v-toolbar>
			<template #prepend>
				<v-btn
					rounded
					text="close"
					prepend-icon="mdi-close"
					variant="tonal"
					class="font-weight-bold"
					@click="emit('close', res)"
				/>
				<span class="px-2">{{ $t('information') }}</span>
			</template>
		</v-toolbar>
		<div class="d-flex flex-row">
			<v-sheet
				min-width="400"
				max-width="400"
				class="pl-1"
			>
				<InventoryStoneForm
					v-model:form="form"
					v-model="payload"
				/>
				<div>
					<v-btn
						:loading
						height="50"
						block
						@click="updateStone"
					>update
					</v-btn>
				</div>
			</v-sheet>
			<div class="flex-fill pa-1">
				<InventoryStoneUtilTransaction :id="item.id"/>
			</div>
		</div>
	</v-card>
</template>

<style scoped>

</style>