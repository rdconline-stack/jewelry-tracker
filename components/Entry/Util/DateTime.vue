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
]

</script>

<template>
	<v-sheet
		border
		rounded
		class="cursor-pointer"
		@click="dialog=true"
	>
		<template v-if="state === 'createdAt'">
			<div class="text-caption pa-2">
				<UtilDateView
					format="DD/MM/YYYY hh:mm A"
					:show-time-ago="false"
					:date="item.createdAt"
					:show-day="true"
				/>
				<div
					v-if="currentStatus=== 'in_progress'"
				>
					ពីបង្កើត៖<b>{{ calculateDuration(new Date(item.createdAt), new Date()).displayDate.value }}</b>
				</div>
				<div
					v-if="currentStatus === 'frozen' || currentStatus === 'deleted'"
				>
					ពីចុងក្រោយ៖<b>{{
						calculateDuration(new Date(item.progressUpdatedAt), new Date()).displayDate.value
					}}</b>
				</div>
			</div>
		</template>
		<template v-if="state === 'closableAt'">
			<div class="text-caption pa-2">
				<div
					v-if="currentStatus === 'in_progress'"
				>
					ពីបង្កើត៖<b>{{ calculateDuration(new Date(item.createdAt), new Date()).displayDate.value }}</b>
				</div>
				<div
					v-if="currentStatus === 'closable'"
				>
					<UtilDateView
						format="DD/MM/YYYY hh:mm A"
						:show-time-ago="false"
						:date="item.closableUpdatedAt"
						:show-day="true"
					/>
					<div>
						បង្កើត>គ្រប់៖<b>{{
							calculateDuration(new Date(item.createdAt), new Date(item.closableUpdatedAt)).displayDate.value
						}}</b>
					</div>
				</div>
				<div
					v-if="currentStatus === 'closed'"
				>
					<UtilDateView
						format="DD/MM/YYYY hh:mm A"
						:show-time-ago="false"
						:date="item.closedUpdatedAt"
						:show-day="true"
					/>
					<div>
						គ្រប់>ពិនិត្យរួច៖<b>{{
							calculateDuration(new Date(item.closableUpdatedAt), new Date(item.progressUpdatedAt)).displayDate.value
						}}</b>
					</div>
				</div>
				<div
					v-if="currentStatus === 'frozen' || currentStatus === 'deleted'"
				>
					ពីចុងក្រោយ៖<b>{{
						calculateDuration(new Date(item.progressUpdatedAt), new Date()).displayDate.value
					}}</b>
				</div>
			</div>
		</template>
		<template v-if="state === 'closedAt'">
			<div class="text-caption pa-2">
				<UtilDateView
					v-if="currentStatus === 'closed'"
					format="DD/MM/YYYY hh:mm A"
					:show-time-ago="false"
					:date="item.closableUpdatedAt"
					:show-day="true"
				/>
				<div
					v-if="currentStatus === 'in_progress'"
				
				>
					ពីបង្កើត៖<b>{{
						calculateDuration(new Date(item.createdAt), new Date()).displayDate.value
					}}</b>
				</div>
				<div
					v-if="currentStatus === 'closable'"
				>
					<div>
						គ្រប់>បច្ចុប្បន្ន៖ <b>{{
							calculateDuration(new Date(item.closableUpdatedAt), new Date()).displayDate.value
						}}</b>
					</div>
				</div>
				<div
					v-if="currentStatus === 'closed'"
				>
					<div>
						គ្រប់>ពិនិត្យ៖ <b>{{
							calculateDuration(new Date(item.closableUpdatedAt), new Date(item.progressUpdatedAt)).displayDate.value
						}}</b>
					</div>
				</div>
				
				<div
					v-if="currentStatus === 'frozen' || currentStatus === 'deleted'"
				>
					ពីចុងក្រោយ៖<b>{{
						calculateDuration(new Date(item.progressUpdatedAt), new Date()).displayDate.value
					}}</b>
				</div>
			</div>
		</template>
	</v-sheet>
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
							</strong>
							<div>
								<strong>{{ progresses[0].title }}</strong>
							</div>
						</div>
					</v-timeline-item>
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
							</strong>
							<div>
								<strong>{{ progresses[1].title }}</strong>
							</div>
						</div>
					</v-timeline-item>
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
							</strong>
							<div>
								<strong>{{ progresses[2].title }}</strong>
							</div>
						</div>
					</v-timeline-item>
				</v-timeline>
			</v-card-text>
			<v-divider class="border-dashed"/>
			<v-card-actions>
				<v-btn
					:text="$t('close')"
					@click="dialog=false"
				/>
				<v-spacer/>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>