<script
	setup
	lang="ts"
>
import {calculateDuration} from "~/types/util";

const prop = defineProps<{
	state: 'createdAt' | 'closableAt' | 'closedAt'
	item: any;
}>();
const currentStatus = computed(() => prop.item.status);
const dialog = ref(false);
const progresses = [
	{
		title: 'ចាបផ្តើមបង្កើត',
		date: prop.item.createdAt
	},
	{
		title: 'ទទួលគ្រប់',
		date: prop.item.closableUpdatedAt
	},
	{
		title: 'ពិនិត្យរួច',
		date: prop.item.progressUpdatedAt
	}
];
const viewData = computed(() => {
	if (!prop.item) {
		return {}
	}
	let viewDate;
	let fromText;
	let toText;
	let durationText;
	let startDate;
	let endDate;
	switch (prop.state) {
		case 'closedAt': {
			viewDate = prop.item.progressUpdatedAt;
			if (prop.item.status == 'closed') {
				startDate = new Date(prop.item.closableUpdatedAt);
				endDate = new Date(prop.item.progressUpdatedAt);
				fromText = $t('closableAt');
				toText = `>${$t('entry.closed')}`;
			} else if (prop.item.status == 'closable') {
				startDate = new Date(prop.item.closableUpdatedAt);
				endDate = new Date();
				fromText = $t('closableAt');
				toText = `>${$t('currently')}`;
			} else {
				startDate = new Date(prop.item.createdAt);
				endDate = new Date();
				fromText = $t('fromCreatedAt');
				toText = `>${$t('currently')}`;
			}
			break;
		}
		case 'closableAt': {
			viewDate = prop.item.closableUpdatedAt;
			if (prop.item.status == 'closed' || prop.item.status == 'closable') {
				startDate = new Date(prop.item.createdAt);
				endDate = new Date(prop.item.closableUpdatedAt);
				fromText = $t('createdAt');
				toText = `>${$t('closableAt')}`;
			} else {
				startDate = new Date(prop.item.createdAt);
				endDate = new Date();
				fromText = $t('fromCreatedAt');
				toText = `>${$t('currently')}`;
			}
			break;
		}
		default: {
			viewDate = prop.item.createdAt;
			fromText = $t('fromCreatedAt');
			toText = `>${$t('currently')}`;
			startDate = new Date(prop.item.createdAt);
			endDate = new Date();
		}
	}
	durationText = calculateDuration(startDate, endDate).displayDate.value;
	return {
		viewDate,
		fromText,
		toText,
		durationText,
	}
	
});

</script >

<template >
	<v-sheet
		border
		rounded
		class="cursor-pointer"
		@click="dialog=true"
		v-if="item"
	>
		<div class="text-caption pa-2">
			<UtilDateView
				format="DD/MM/YYYY hh:mm A"
				:show-time-ago="false"
				:date="viewData.viewDate"
				:show-day="true"
			/>
			<div
			>
				{{ viewData.fromText }} {{ viewData.toText }}<b >{{ viewData.durationText }}</b >
			</div >
		</div >
	</v-sheet >
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<v-card
		
		>
			<v-card-text class="pa-2 px-4">
				<v-timeline
					fill-dot
					truncate-line="end"
					align="start"
					side="end"
				>
					<v-timeline-item
						icon="mdi-arrow-down-circle"
						dot-color="pink"
						size="small"
					>
						<div class="d-flex">
							<strong class="me-4">
								<UtilDateView
									:date="progresses[0].date"
									format="DD/MM/YYYY hh:mm A"
								/>
							</strong >
							<div >
								<strong >{{ progresses[0].title }}</strong >
							</div >
						</div >
					</v-timeline-item >
					<v-timeline-item
						icon="mdi-account-arrow-down"
						v-if="currentStatus === 'closable' || currentStatus === 'closed'"
						dot-color="indigo"
						size="small"
					>
						<div class="d-flex">
							<strong class="me-4">
								<UtilDateView
									:date="progresses[1].date"
									format="DD/MM/YYYY hh:mm A"
								/>
							</strong >
							<div >
								<strong >{{ progresses[1].title }}</strong >
							</div >
						</div >
					</v-timeline-item >
					<v-timeline-item
						icon="mdi-check-decagram"
						v-if="currentStatus === 'closed'"
						dot-color="success"
						size="small"
					>
						<div class="d-flex">
							<strong class="me-4">
								<UtilDateView
									:date="progresses[2].date"
									format="DD/MM/YYYY hh:mm A"
								/>
							</strong >
							<div >
								<strong >{{ progresses[2].title }}</strong >
							</div >
						</div >
					</v-timeline-item >
				</v-timeline >
			</v-card-text >
			<v-divider class="border-dashed"/>
			<v-card-actions >
				<v-btn
					:text="$t('close')"
					@click="dialog=false"
				/>
				<v-spacer />
			</v-card-actions >
		</v-card >
	</v-dialog >
</template >

<style scoped>

</style >