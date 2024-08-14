<script setup lang="ts">
const prop= defineProps<{
	id: number;
}>()
const records = await usePOS().recordById({id: prop.id})
const statusMap = useState<any>('invoiceStatusMap');
</script>

<template>
	<div>
		<v-timeline align="center" side="end">
			<v-timeline-item
				v-for="record in records"
				fill-dot
				dot-color="white"
				:icon-color="statusMap[record.status].color"
				:icon="statusMap[record.status].icon"
			>
				<template #opposite>
					<v-chip class="text-uppercase font-weight-bold">{{ record.status }}</v-chip>
				</template>
				<div class="d-flex flex-row">
					<div class="pe-2">
						<UtilDateView
							v-if="record.createdAt"
							:date="record.createdAt"
							format="DD/MM/YYYY hh:mm A"
							:show-day="true"
						/>
						<UtilUserCreatedByProfile :item="record.createdByProfile" />
					</div>
					<v-sheet class="text-body-2 d-flex px-2 flex-column" min-width="280"  v-if="record.detail">
						<div v-if="record.detail.schedulePay" class="d-flex flex-row justify-space-between">
							<div>{{$t('setSchedulePayment')}}:</div>
							<UtilDateView
								:date="record.detail.schedulePay"
								format="DD/MM/YYYY"
							/>
						</div>
						<UtilNoteView
							v-if="record.detail.description"
							:note="record.detail.description"
							:width="260"
						/>
						
					</v-sheet>
				</div>
			</v-timeline-item>
		
		
		</v-timeline>
	</div>
</template>

<style scoped>

</style>