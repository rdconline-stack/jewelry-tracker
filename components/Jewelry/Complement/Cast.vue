<script
	setup
	lang="ts"
>
import {statuesWax} from "~/types/utilities-filter";

defineProps<{
	item: any
}>();
const color = ref('')
const progress = (status: string): number => {
	if (status == 'wax') {
		color.value = 'orange'
		return 1 / 3 * 100
	}
	if (status == 'cast') {
		color.value = 'indigo'
		return 2 / 3 * 100
	}
	if (status == 'cut') {
		color.value = 'success'
		return 3 / 3 * 100
	}
	if (status == 'broken') {
		color.value = 'error'
		return 3 / 3 * 100
	}
	return 0
}
const statusMap = ref<any>({})
statuesWax.map((item: any) => {
	statusMap.value[item.value] = item;
})
</script>

<template>
	<v-card
		width="300"
		border
		class="d-flex flex-row ga-1 align-center pa-1"
	>
		<div>
			<UtilPhotos
				:height="70"
				:src="item.castPhotoUrls"
			/>
		</div>
		<div class="d-flex flex-column align-start flex-fill">
			<div>{{ statusMap[item.castStatus].title }}</div>
		</div>
		<JewelryComplementProgress
			:color
			:value="progress(item.castStatus)"
		>
			<template #default>
				<v-icon :icon="statusMap[item.castStatus].icon"></v-icon>
			</template>
		</JewelryComplementProgress>
	</v-card>
</template>

<style scoped>

</style>