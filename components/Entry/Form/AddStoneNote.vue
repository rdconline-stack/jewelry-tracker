<script setup lang="ts">
import type {StoneItem} from "~/components/Entry/Accessory/StoneItem.vue";

interface Props {
	isRemaining: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits(['close']);
const item = inject<any>('item');
const color = inject<any>('colors');
const loading = ref(false);
const stones = ref<any[]>([]);
const submit = ref<any>(
	{
		entryId: null,
		stoneTypeId: null,
		photoUrl: null,
		length: null,
		weight: null,
		note: null,
		isRemaining: false
	}
);
const stoneItem = ref<StoneItem>();
const sizeNumberRule = [
	(v: number) => !v || v >= 0 || `${$t('needBiggerThan')} 0`,
	(v: number) => v < 20 || `${$t('cannotBiggerThan')} 20`
];
const validateForm = computed(() => {
	if (submit.value.stoneTypeId === null) {
		return true;
	}

	if (submit.value.weight === null || submit.value.weight == 0) {
		return true
	}
});
const validateInput = computed(() => {
	if (submit.value.stoneTypeId === null) {
		return true;
	}
})
const uploadImage = (event: any) => {
	submit.value.image = event;
}
const onSubmit = async () => {
	loading.value = true;
	const res = await useEntry().upsertStone(submit.value);
	emit('close', res);
	loading.value = false
}
onMounted(async () => {
	stones.value = (await useStone().list()).value;
	submit.value.isRemaining = props.isRemaining;
	submit.value.entryId = item.id;
})
</script>

<template>
	<v-card min-width="320">
		<v-card-title
			class="text-body-2 font-weight-bold"
			v-text="(isRemaining ? $t('return') : $t('give')) + ' ' + $t('stone')"
			:class="isRemaining ? `bg-${color.remainStone}`:`bg-${color.addStone}`"
		></v-card-title>
		<v-divider></v-divider>
		<v-card-text
			class="pa-3 ga-3 d-flex flex-row"
		>
			<v-sheet width="320">
				<template v-if="isRemaining">
					<v-select
						:label="$t('type')"
						variant="outlined"
						v-model="submit.stoneTypeId"
						item-title="name"
						item-value="id"
						:items="stones"
					></v-select>
					<div class="d-flex flex-row align-center ga-2 mb-2">
						<v-text-field
							:label="$t('size')"
							variant="outlined"
							type="number"
							:readonly="validateInput"
							:rules="sizeNumberRule"
							hide-spin-buttons
							v-model="submit.length"
							class="font-weight-bold"
						>
							<template #append-inner>mm</template>
						</v-text-field>
						<v-text-field
							:label="$t('weight')"
							variant="outlined"
							type="number"
							hide-spin-buttons
							v-model="submit.weight"
							:disabled="validateInput"
							class="font-weight-bold"
						>
							<template #append-inner>tl</template>
						</v-text-field>
					</div>
				</template>
				<div class="d-flex align-center justify-center">
					<UtilViewUpload
						:crop="true"
						:width="200"
						:height="160"
						@uploaded="uploadImage"
					/>
				</div>
				<br>
				<v-textarea
					:label="$t('remark')"
					variant="outlined"
					rows="2"
					hide-details
					v-model="submit.note"
				></v-textarea>
			</v-sheet>
			<v-card
				v-if="!isRemaining"
				width="500"
				border
				elevation="0"
			>
				<EntryAccessoryStoneItem #="{items, add , remove}">
					<v-card-title class="pa-0">
						<LogicStoneWeightCalculate
							#="{active}"
							@calculated="args => {
								add(args)
							}"
						>
							<v-btn @click="active" block height="40">{{$t('pick') + $t('stone')}}</v-btn>
						</LogicStoneWeightCalculate>
					</v-card-title>
					<v-list class="pa-0">
						<v-list-item
							v-for="(item, index) in items"
							:key="item"
						>
							{{ index + 1 }}.{{ item }}
							<v-btn @click="remove(index)">remove</v-btn>
						</v-list-item>
					</v-list>
				</EntryAccessoryStoneItem>
			</v-card>
		</v-card-text>
		<v-divider></v-divider>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				variant="text"
				color="error"
				@click="emit('close', null)"
			></v-btn>
			<v-spacer></v-spacer>
			<v-btn
				variant="flat"
				color="indigo"
				:text="$t('submit')"
				:loading="loading"
				:disabled="validateForm"
				@click="onSubmit"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>