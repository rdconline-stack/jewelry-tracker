<script setup lang="ts">
import type {TimelineInvoice} from '~/types/pos';

const records = ref<TimelineInvoice[]>([
	{
		status: 'pending',
		detail: {},
		createdAt: new Date('2024-08-04').toString(),
		createdBy: 1,
		createdByProfile: {
			firstname: 'ឈន',
			lastname: 'សារុន',
			coverbackground: 'https://i.pinimg.com/564x/3f/4d/ef/3f4def60ca7b7f8f72d9bf3a50a7b253.jpg'
		}
	},
	{
		status: 'send',
		detail: {},
		createdAt: new Date('2024-08-05').toString(),
		createdBy: 1,
		createdByProfile: {
			firstname: 'ឈន',
			lastname: 'សារុន',
			coverbackground: 'https://i.pinimg.com/564x/3f/4d/ef/3f4def60ca7b7f8f72d9bf3a50a7b253.jpg'
		}
	},
	{
		status: 'paid',
		detail: null,
		createdAt: new Date('2024-08-06').toString(),
		createdBy: 2,
		createdByProfile: {
			firstname: 'លឹម',
			lastname: 'ឈុនលី',
			coverbackground: 'https://i.pinimg.com/564x/2a/72/0e/2a720ef4c9a2329f60f7a01d646eea6c.jpg'
		}
	},
	{
		status: 'rejected',
		detail: null,
		createdAt: new Date('2024-08-011').toString(),
		createdBy: 2,
		createdByProfile: {
			firstname: 'លឹម',
			lastname: 'ឈុនលី',
			coverbackground: 'https://i.pinimg.com/564x/2a/72/0e/2a720ef4c9a2329f60f7a01d646eea6c.jpg'
		}
	}
]);
const statusMap = useState<any>('invoiceStatusMap')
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
					</div>
					<v-sheet min-width="220" border></v-sheet>
				</div>
			</v-timeline-item>
		
		
		</v-timeline>
	</div>
</template>

<style scoped>

</style>