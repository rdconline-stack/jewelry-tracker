<script setup lang="ts">
import type {CastDetail} from "~/types/cast";
import {useArrayFilter, useToNumber} from "@vueuse/core";
import type	{ Header } from "~/types/type";

const route = useRoute();
const router = useRouter();
const id = computed(() => route.query.id);
const serverItems = ref<CastDetail[]>([]);
const headers = ref<Header[]>([
	{
		title: $t('index'),
		key: 'index',
		value: (element: CastDetail)=> `${element.index}.`,
		sortable: false
	},
	{
		title: '',
		key: 'castId'
	},
	{
		title: '',
		key: 'detail',
		value: (element: CastDetail) => element
	}
])
const loading = ref(false)
const getItem = async () => {
	loading.value = true
	const data = await useCast().listDetailById();
	if (data) {
		serverItems.value = data;
	}
	loading.value = false;
}
const filtered = computed(() => {
	if (id.value) {
		return useArrayFilter(
			serverItems.value,
			(element: CastDetail) => element.castId === useToNumber(<string>id.value).value
		).value
	}
	return serverItems.value

})
onMounted(async () => {
	await getItem();
})
</script>

<template>
	<v-data-table-virtual
		:items="filtered"
		:height="$vuetify.display.height - 105"
		:headers="headers"
		:loading="loading"
		fixed-header
	>
		<template #top>
			<div class="pa-2">
				<v-btn
					variant="tonal"
					rounded
					prepend-icon="mdi-arrow-left-circle"
					:text="$t('back')"
					@click="router.back()"
				/>
			</div>
			<v-divider/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>