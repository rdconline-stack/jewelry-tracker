<script setup lang="ts">
import {netLevels} from "~/types/util";

interface Props {
	type: 'EDIT' | 'ADD';
	userId?: number;
	materialId?: number;
}

type SubmitData = {
	id: number | null;
	userId: number | null;
	categoryId: string | null;
	title: string | null;
	materialCode: string | null;
	netLevel: number | null
	initialQuantity: number | null
}
const prop = defineProps<Props>();
const submitData = ref<SubmitData>({
	id: null,
	userId: null,
	categoryId: null,
	title: null,
	materialCode: null,
	netLevel: null,
	initialQuantity: null
});
if (prop.type === 'EDIT') {
	const lists = await useMaterial().listInventoryMaterial(true, {});
	const map: any = {};
	lists.value.forEach(item => {
		map[item.id] = item;
	})
	if (prop.materialId) {
		submitData.value.id = map[prop.materialId].id;
		submitData.value.materialCode = map[prop.materialId].materialCode;
		submitData.value.categoryId = map[prop.materialId].categoryId;
		submitData.value.title = map[prop.materialId].title;
		submitData.value.netLevel = map[prop.materialId].netLevel;
	}
} else if (prop.type === 'ADD') {
	if (prop.userId) {
		submitData.value.id = null;
		submitData.value.userId = prop.userId;
		submitData.value.initialQuantity = 0;
	}
}
const emit = defineEmits(['close']);
const loading = ref(false);
const materialCodeList = await useMaterial().list();
const categoryMaterialList = await useMaterial().listCategory(true);

const onSubmit = async () => {
	loading.value = true;
	const res = await useMaterial().upsertHolderStock(submitData);
	if (res) {
		emit('close', res);
	}
	loading.value = false
}

</script>

<template>
	<v-card>
		<v-card-title
			class="text-body-2 pa-4 d-flex ga-2 align-center font-weight-bold"
			:class="type === 'ADD' ? 'text-indigo' : ''"
		>
			<template v-if="type === 'ADD'">
				<v-icon>mdi-view-grid-plus-outline</v-icon>
				{{ $t('add') + $t('stock') }}
			</template>
			<template v-else-if="type === 'EDIT'">
				<v-icon>mdi-archive-edit-outline</v-icon>
				{{ $t('edit') + $t('stock') }}
			</template>
		</v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-3">
			<v-select
				variant="outlined"
				:label="$t('type')"
				chips
				class="font-weight-bold"
				:items="categoryMaterialList"
				item-value="id"
				v-model="submitData.categoryId"
			></v-select>
			<v-text-field
				variant="outlined"
				:label="$t('title')"
				v-model="submitData.title"
				placeholder="ex: លស់ប្រភេទ..."
			></v-text-field>
			<div class="d-flex flex-row ga-2">
				<v-sheet width="180">
					<v-select
						variant="outlined"
						clearable
						:label="$t('material')"
						item-value="code"
						:items="materialCodeList"
						v-model="submitData.materialCode"
					
					></v-select>
				</v-sheet>
				<v-sheet class="flex-fill">
					<v-select
						variant="outlined"
						:label="$t('netLevel')"
						suffix="%"
						:items="netLevels"
						:disabled="!submitData.materialCode"
						v-model.number="submitData.netLevel"
					>
					</v-select>
				</v-sheet>
			</div>
			<v-text-field
				variant="outlined"
				:disabled="type=== 'EDIT'"
				:label="$t('quantity') + $t('stock')"
				v-model.number="submitData.initialQuantity"
				type="number"
				hide-details
			></v-text-field>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				@click="emit('close', null)"
				variant="tonal"
				:text="$t('close')"
			></v-btn>
			<v-spacer></v-spacer>
			<v-btn
				@click="onSubmit"
				:loading="loading"
				variant="elevated"
				elevation="5"
				color="success"
				:text="type === 'ADD' ? $t('submit') : $t('edit')"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>