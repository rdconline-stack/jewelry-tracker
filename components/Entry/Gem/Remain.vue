<script
	setup
	lang="ts"
>
const prop = defineProps<{
	isRemaining: boolean;
}>();
const emit = defineEmits<{
	(e: 'close'): void;
}>();
const title = ref<'give' | 'remain'>('give');
const icon = ref<'mdi-upload-circle' | 'mdi-download'>('mdi-upload-circle')
const submitData = ref<any>({
	isRemaining: null,
	photoUrl: null,
	shape: null,
	stoneTypeId: null,
	length: null,
	width: null,
	resource: null,
	isWidthEqual: null,
	weightCt: null,
	weightL: null,
	quantity: null,
	description: null,
});
watch(() => prop.isRemaining, () => {
	title.value = 'remain';
	icon.value = 'mdi-download'
});
const shapeMap = useState<any>('shapeMap');
const isWidthEqual = computed(() => {
	if (submitData.value.shape) {
		submitData.value.isWidthEqual = shapeMap.value[submitData.value.shape].isWidthEqual
		return shapeMap.value[submitData.value.shape].isWidthEqual
	}
	return false
})
const submit = () => {
	console.log(submitData.value);
	emit('close')
}
</script>{

}

<template>
	<v-card>
		<v-card-title class="d-flex flex-row align-centers ga-2 text-body-2 font-weight-bold">
			<v-icon :icon/>
			<span v-if="title">{{ $t(title) + $t('stone') }}</span>
		</v-card-title>
		<v-divider class="border-dashed"/>
		<v-card-text class="pa-1 d-flex flex-row">
			<v-sheet
				border
				class="border-dashed px-2"
			>
				<v-responsive
					min-width="300"
					class="pt-2"
				>
					<GemUtilShape v-model:shape="submitData.shape"/>
				</v-responsive>
				<v-responsive
					min-width="300"
					class="py-4"
				>
					<GemUtilStoneType
						:disabled="!submitData.shape"
						v-model:id="submitData.stoneTypeId"
					/>
				</v-responsive>
				<strong class="text-body-2">
					<v-icon icon="mdi-bench"/>
					{{ $t('stoneSize') }}:</strong>
				<GemUtilSize
					:is-equally="isWidthEqual"
					v-model:width="submitData.width"
					v-model:length="submitData.length"
				/>
				<GemUtilConnectionStatus :item="submitData"/>
			</v-sheet>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close')"
			/>
			<v-spacer/>
			<v-btn
				variant="flat"
				:text="$t('submit')"
				@click="submit"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>