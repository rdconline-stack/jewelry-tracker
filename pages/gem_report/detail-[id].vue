<script
	setup
	lang="ts"
>
import {useToNumber} from "@vueuse/core";
import type {CountedItem, GemItem} from "~/types/gem";
import type {Header} from "~/types/type";

const {back} = useRouter();
const id = computed(() => useToNumber(<string>useRoute().params.id)).value;
const title = ref<string>('Title here');
const loading = ref({
	detail: false
});
const gems = ref<GemItem[]>([]);
const submitCountedData = ref<{
	photoUrls: string | null;
	details: CountedItem[];
}>({
	photoUrls: null,
	details: []
})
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
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
	},
	{
		title: $t('photo'),
		key: 'photoUrl'
	},
])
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
		<v-sheet
			class="flex-fill ma-1"
			border
		>
			<v-data-table-virtual
				:headers
				:items="submitCountedData.details"
			
			>
				<template #item.index="{index}">
					{{ index + 1 }}.
				</template>
			</v-data-table-virtual>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>