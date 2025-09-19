<script
	setup
	lang="ts"
>

import {useMenu} from "#imports";

const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res: any): void;
}>();
const form = ref<any>(null);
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
	isExistLength: false,
})
const loading = ref(false);
const res = ref<any>(null);

const updateStone = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		loading.value = true;
		try {
			if (!payload.value.isExistLength) await useStone().createLength({id: null, length: payload.value.length});
			const data = await useStone().updateStockInfo(payload.value);
			if (data) res.value = payload.value.code;
		} catch (e) {
			console.log(e)
		} finally {
			loading.value = false;
		}
	}
}


onMounted(() => {
	res.value = null;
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
				min-width="450"
				max-width="450"
				class="pl-1"
			>
				<InventoryStoneForm
					:readonly="!useMenu().checkKey('menu_stone:update_information_stock')"
					v-model:form="form"
					v-model="payload"
				/>
				<div
					class="pt-2"
					v-if="useMenu().checkKey('menu_stone:update_information_stock')"
				>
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