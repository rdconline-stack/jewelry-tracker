<script
	setup
	lang="ts"
>
const props = defineProps<{
	submitData: any;
	summary: any
}>();
const emit = defineEmits<{
	(e: 'close', event?: any): void
}>()

const shapeMapById = useState<any>('shapeMapById', () => {
	return {}
});
const stoneTypeMap = useState<any>('stoneMap', () => {
	return {}
});


const title = $t('createInvoice');
const icon = 'invoice-send';
const bookAmount = ref<number>(0);

const loading = ref(false);
const form = ref();
const payload = computed(() => {
	if (!props.submitData) return {};
	const dataForm = ref(props.submitData);
	dataForm.value.details = Array.from(dataForm.value.details).map((item) => ({
		custom: item.custom,
		avatarUrl: item.avatarUrl,
		jewelryCode: item.jewelryCode,
		code: item.code ?? item.jewelryCode,
		materialCode: item.materialCode,
		materialAskRate: item.materialAskRate,
		netLevel: item.netLevel,
		weight: item.weight,
		shellWeight: item.shellWeight,

		laborCost: item.laborCost,
		chromeCost: item.chromeCost,
		settingCost: item.settingCost,

		description: item.description,
		stones: Array.from(item.stones).map((s: any) => ({
			...s,

			typeName: stoneTypeMap.value[s.typeId].name,
			shapeName: shapeMapById.value[s.shapeId].shapeName,
			shapeAvatarUrl: shapeMapById.value[s.shapeId].avatarUrl,
		})),
	}));
	dataForm.value.custom = Array.from(dataForm.value.details).every((item) =>
		item.custom
	)
	dataForm.value.bookingAmount = bookAmount.value;
	return dataForm.value;
})
const submit = async () => {
	loading.value = true;
	const {valid} = await form.value.validate();

	if (valid) {
		const res = await usePOS().createInvoice(payload.value);
		if (res) {
			emit('close', res);
		}
	}
	loading.value = false;
}
</script>

<template>
	<v-form ref="form">
		<UtilDialogCard
			:title
			:icon
			@close="emit('close')"
			class-name="pa-2 d-flex flex-column ga-4"
		>
			<div>
				<v-text-field
					width="280"
					reverse
					readonly
					variant="solo-inverted"
					hide-details
				>
					<template #prepend>
						<v-sheet min-width="130">
							{{ $t('total') }}
						</v-sheet>
					</template>
					<template #default>
						<div class="font-weight-bold text-body-1 text-primary">{{ formatCurrency(summary?.total) }}
						</div>
					</template>
				</v-text-field>
			</div>
			<div>
				<v-text-field
					width="280"
					reverse
					type="number"
					hide-spin-buttons
					suffix="$"
					autofocus
					:rules="[
					v=>	needFillNumber(v),
					v=> cannotSmallerThan(v, 0)
				]"
					@focusin="$event.target.select()"
					v-model="bookAmount"
				>
					<template #prepend>
						<v-sheet min-width="130">
							{{ $t('bookingAmount') }}
						</v-sheet>
					</template>
				</v-text-field>
			</div>
			<div>
				<v-text-field
					width="280"
					reverse
					readonly
					variant="solo-inverted"
					hide-details
				>
					<template #prepend>
						<v-sheet min-width="130">
							{{ $t('remain') }}
						</v-sheet>
					</template>
					<template #default>
						<div class="font-weight-bold text-body-1 text-accent">{{
								formatCurrency(summary?.total - bookAmount) }}
						</div>
					</template>
				</v-text-field>
			</div>
			<template #submit>
				<v-btn
					:loading
					@click="loading ? undefined : submit()"
				>submit
				</v-btn>
			</template>
		</UtilDialogCard>
	</v-form>

</template>

<style scoped>

</style>