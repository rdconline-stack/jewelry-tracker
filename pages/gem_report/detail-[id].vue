<script
	setup
	lang="ts"
>
import {useToNumber} from "@vueuse/core";
import type {CountedItem, GemItem} from "~/types/gem";

const {back} = useRouter();
const id = computed(() => useToNumber(<string>useRoute().params.id)).value;
const title = ref<string>('Title here');
const loading = ref({
	detail: false,
	submit: false
});
const gems = ref<GemItem[]>([]);
const submitCountedData = ref<{
	photoUrls: string | null;
	details: CountedItem[];
}>({
	photoUrls: null,
	details: []
});
const total = computed(() => {
	let toCounted: number = 0
	gems.value.forEach(e => {
		toCounted += parseInt(String(e.quantity));
	})
	return toCounted;
})
const totalCounted = computed(() => {
	let weightCt: number = 0;
	let weightL: number = 0;
	let quantity: number = 0;
	submitCountedData.value.details.forEach(e => {
		weightCt += parseFloat(String(e.countedWeightCT))
		weightL += parseFloat(String(e.countedWeightL))
		quantity += parseInt(String(e.countedQuantity))
	})
	return {
		weightCt,
		weightL,
		quantity
	}
});
const dialog = ref(false);
const fetchGemById = async () => {
	loading.value.detail = true;
	const data = await useGem().detailByJewelryId(id.value);
	if (data) {
		gems.value = data;
	}
	loading.value.detail = false;
};
const add = (item: CountedItem) => {
	submitCountedData.value.details.push({...item});
}
const remove = (index: number) => {
	const removeObject = submitCountedData.value.details[index];
	submitCountedData.value.details.splice(index, 1);
	const findObject = gems.value.find(g => g.shape == removeObject.shape && g.length == removeObject.length);
	if (findObject?.currentQuantity && removeObject.countedQuantity) {
		findObject.currentQuantity -= parseInt(String(removeObject.countedQuantity));
	}
};
const submit = () => {
	loading.value.submit = true
	console.log(submitCountedData.value)
	setTimeout(() => {
		loading.value.submit = false
		
	}, 1500)
}
onMounted(async () => {
	await fetchGemById();
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				variant="tonal"
				color="indigo"
				rounded
				class="font-weight-bold"
				prepend-icon="$back"
				:text="$t('back')"
				@click="back"
			></v-btn>
		</template>
		<template #title>
			<div class="text-body-2">{{ title }}</div>
		</template>
	</v-toolbar>
	<div class="pl-1 d-flex flex-row ">
		<GemUtilMeter
			:items="gems"
			:width="800"
			:loading="loading.detail"
			:is-counted="true"
			@update="add"
		></GemUtilMeter>
		<div
			class="flex-fill ma-1"
		>
			<GemUtilDetail
				:items="submitCountedData.details"
				@remove="remove"
			>
				<template #bottom>
					<div class="pa-3 d-flex flex-row align-center justify-space-between">
						<div>{{ $t('total') }}៖</div>
						<v-spacer/>
						<div>
							<b class="text-indigo px-2">{{ formatNumber(totalCounted.weightCt, 'standard', 4) }}</b> ct,
							<b class="text-indigo px-2">{{ formatNumber(totalCounted.weightL, 'standard', 2) }}</b> li,
							<b class="text-warning px-2">{{ formatNumber(totalCounted.quantity, 'standard', 0) }}</b> p
						</div>
					</div>
				</template>
			</GemUtilDetail>
			<v-row
				class="bg-indigo-lighten-5"
				dense
				no-gutters
				justify="center"
			>
				<v-col
					cols="9"
					class="pa-0 ma-0 d-flex flex-row align-center justify-center"
				>
					<span class="px-4 text-body-2">រូបភាពរៀបរួម</span>
					<UtilViewUpload
						:width="130"
						:height="123"
						:crop="true"
						@uploaded="args => {
							submitCountedData.photoUrls=args
						}"
					/>
				</v-col>
				<v-col
					cols="3"
					align-self="center"
					align="center"
				>
					<v-btn
						:disabled="totalCounted.quantity < total || !submitCountedData.photoUrls"
						height="79"
						block
						@click="dialog=true"
					>Submit
					</v-btn>
				</v-col>
			</v-row>
		</div>
	</div>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<v-banner
			color="indigo"
			icon="mdi-alert-circle"
			lines="one"
		>
			<template v-slot:prepend>
				<v-avatar></v-avatar>
			</template>
			
			<v-banner-text class="pa-1">
				បញ្ជាក់រៀបចំត្បូង ?
			</v-banner-text>
			
			<v-banner-actions>
				<v-btn @click="dialog=false"> cancel</v-btn>
				<v-btn
					:loading="loading.submit"
					@click="submit"
					color="success"
					variant="flat"
				>submit
				</v-btn>
			</v-banner-actions>
		</v-banner>
	</v-dialog>
</template>

<style scoped>

</style>