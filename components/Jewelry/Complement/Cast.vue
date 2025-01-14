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
});
const emit = defineEmits<{
	(e: 'clickCast'): void
}>()
</script>

<template>
	<v-card
		width="280"
		border
		class="d-flex flex-row ga-1 align-center pa-1"
		:class="item.castStatus == 'broken' ? 'bg-red-lighten-5':''"
		@click="emit('clickCast')"
	>
		<div>
			<UtilPhotos
				:height="70"
				:src="item.castPhotoUrls"
			/>
		</div>
		<div class="d-flex flex-column align-start flex-fill">
			<strong class="text-indigo">{{ item.castEntryNumber }}</strong>
			<div>{{ $t('castNumber') }}:
				<v-chip
					color="indigo"
					rounded
					size="small"
					class="font-weight-bold"
					variant="tonal"
				>{{ item.castRemark }}
				</v-chip>
			</div>
			<v-chip
				label
				size="small"
				class="font-weight-bold"
				:class="`text-${statusMap[item.castStatus].color}`"
			>{{ statusMap[item.castStatus].title }}
			</v-chip>
		</div>
		<JewelryComplementProgress
			:color
			:value="progress(item.castStatus)"
		>
			<template #default>
				<v-icon
					size="18"
					:icon="statusMap[item.castStatus].icon"
				></v-icon>
			</template>
		</JewelryComplementProgress>
	</v-card>
</template>

<style scoped>

</style>