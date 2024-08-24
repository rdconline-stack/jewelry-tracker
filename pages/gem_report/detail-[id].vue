<script
	setup
	lang="ts"
>
import {useToNumber} from "@vueuse/core";
import type {GemItem} from "~/types/gem";


const {back} = useRouter();
const id = computed(() => useToNumber(<string>useRoute().params.id)).value;
const title = ref<string>('Title here');
const loading = ref({
	detail: false
});
const gems = ref<GemItem[]>([]);
const fetchGemById = async () => {
	loading.value.detail = true;
	const data = await useGem().detailByJewelryId(id.value);
	if (data) {
		gems.value = data;
	}
	loading.value.detail = false;
};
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
	<div>
		<GemUtilMeter
			:items="gems"
			:width="800"
			:loading="loading.detail"
			:is-counted="true"
		>
		
		</GemUtilMeter>
	</div>
</template>

<style scoped>

</style>