<script setup lang="ts">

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
	loading.value = false
	if (res) {
		console.log('Success!🤣', res)
		emit('close', res);
	} else {
		console.warn('false')
	}
}
onMounted(async () => {
	stones.value = (await useStone().list()).value;
	submit.value.isRemaining = props.isRemaining;
	submit.value.entryId = item.id;
})
</script>

<template>
	<v-card width="400">
		<v-card-title
			class="text-body-2 font-weight-bold"
			v-text="(isRemaining ? $t('return') : $t('give')) + ' ' + $t('stone')"
			:class="isRemaining ? `bg-${color.remainStone}`:`bg-${color.addStone}`"
		></v-card-title>
		<v-divider></v-divider>
		<v-card-text class="pa-3">
			<v-select
				:label="$t('type')"
				variant="outlined"
				v-model="submit.stoneTypeId"
				item-title="name"
				item-value="id"
				:items="stones"
			></v-select>
			<div class="d-flex align-center justify-center">
				<UtilViewUpload
					:crop="true"
					:width="200"
					:height="160"
					@uploaded="uploadImage"
				/>
			</div>
			<br>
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
					<template #append-inner>L</template>
				</v-text-field>
			</div>
			<v-textarea
				:label="$t('remark')"
				variant="outlined"
				rows="2"
				hide-details
				v-model="submit.note"
			></v-textarea>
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