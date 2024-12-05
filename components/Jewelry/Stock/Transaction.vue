<script
	setup
	lang="ts"
>
import ImgGrid from "~/components/Util/ImgGrid.vue";

const prop = defineProps<{
	jewelry: any,
}>();

const movementPending = defineModel('pending', {default: []});

const statues = ref([
	{
		title: $t('export'),
		icon: 'mdi-arrow-top-right-bold-outline',
		color: 'grey',
		value: 'pending',
	},
	{
		title: $t('import'),
		icon: 'mdi-arrow-bottom-left-bold-outline',
		color: 'success',
		value: 'accepted',
	},
	{
		title: $t('deleted'),
		icon: 'mdi-delete-variant',
		color: 'error',
		value: 'deleted',
	}
]);
const statusMap = computed(() => {
	let map: any = {}
	statues.value.forEach(st => {
		map[st.value] = st
	})
	return map
})


const jewelryId = computed(() => {
	if (prop.jewelry) {
		return prop.jewelry.jewelryId
	}
	return null
})

const {data, status} = await useLazyAsyncData('transaction-stock', () => useInventory().movementStock({
	jewelryId: jewelryId.value
}), {
	watch: [jewelryId]
});
const reverseData = computed(() => {
	if (data.value) {
		movementPending.value = data.value.records.filter((item: any) => item.status == 'pending')
		return data.value.records.reverse()
	}
	return []
})
</script>

<template>
	
	<div
		v-if="status == 'pending'"
		class="text-center pt-5"
	>
		Loading data!
	</div>
	<div
		
		class="text-center pt-5 text-body-2"
		v-if="status== 'success' && data.records.length == 0"
	>
		<div>{{ $t('noTransaction') }}!</div>
		<v-icon icon="mdi-timeline-remove-outline"></v-icon>
	</div>
	<v-timeline
		v-if="status == 'success' && data"
		density="comfortable"
		class="bg-indigo-lighten-5 pl-4"
		align="start"
		side="end"
		truncate-line="end"
	>
		<template v-for="item in reverseData">
			<v-timeline-item
				dot-color="white"
				:icon="statusMap['pending'].icon"
				icon-color="indigo"
			>
				<template #opposite>
					<v-sheet
						class="bg-transparent"
						width="100"
					>
						<v-chip
							size="small"
							class="text-uppercase text-indigo font-weight-bold"
							:text="$t('export')"
						/>
					</v-sheet>
					
					<div
						class="text-body-2 pa-2"
						v-if="item.weight"
					>{{ $t('weight') }}: <b>{{ item.weight }}</b>
					</div>
					<v-sheet
						class="bg-transparent"
						width="120"
					>
						<v-icon color="orange">mdi-chevron-right-circle</v-icon>
						<v-chip
							label
							v-if="item.metadata"
							size="small"
							color="orange"
							
							:text="item.metadata.targetTransfer.fullName"
						/>
					</v-sheet>
				</template>
				<div class="d-flex">
					<strong class="me-4">
						<UtilDateView
							:date="item.createdAt"
							format="DD/MM/YYYY hh:mm A"
						/>
					</strong>
					<div>
						<UtilUserCreatedByProfile :item="item.createdByProfile"/>
					</div>
				</div>
				<div class="py-1">
					<ImgGrid
						:photo-urls="item.photoUrls"
						:height-contain="75"
						:width-contain="320"
						:width-img="75"
						:height-img="70"
					/>
				</div>
			</v-timeline-item>
			
			<v-timeline-item
				v-if="item.status=='accepted'"
				:dot-color="statusMap[item.status].color"
				:icon="statusMap[item.status].icon"
				fill-dot
				rounded
			>
				<template #opposite>
					<v-sheet
						class="bg-transparent"
						width="100"
					>
						<v-chip
							size="small"
							class="text-uppercase text-indigo font-weight-bold"
							:class="`text-${statusMap[item.status].color}`"
							:text="statusMap[item.status].title"
						/>
					</v-sheet>
					<v-chip>
						Hell
					</v-chip>
				</template>
				<div class="d-flex pb-2">
					<strong class="me-4">
						<UtilDateView
							:date="item.acceptedAt"
							format="DD/MM/YYYY hh:mm A"
						/>
					</strong>
					<div>
						<UtilUserCreatedByProfile
							v-if="item.updatedByProfile"
							:item="item.updatedByProfile"
						/>
					</div>
				</div>
			</v-timeline-item>
			<v-timeline-item
				v-if="item.status=='deleted'"
				:dot-color="statusMap[item.status].color"
				:icon="statusMap[item.status].icon"
				fill-dot
				rounded
			>
				<template #opposite>
					<v-sheet
						class="bg-transparent"
						width="100"
					>
						<v-chip
							size="small"
							class="text-uppercase text-indigo font-weight-bold"
							:class="`text-${statusMap[item.status].color}`"
							:text="statusMap[item.status].title"
						/>
					</v-sheet>
				</template>
				<div class="d-flex pb-2">
					<strong class="me-4">
						<UtilDateView
							:date="item.deletedAt"
							format="DD/MM/YYYY hh:mm A"
						/>
					</strong>
					<div>
						<UtilUserCreatedByProfile
							v-if="item.updatedByProfile"
							:item="item.updatedByProfile"
						/>
					</div>
				</div>
			</v-timeline-item>
		</template>
	
	</v-timeline>
</template>

<style scoped>

</style>