<script
	setup
	lang="ts"
>
import {calculateDuration} from "~/types/util";

defineProps<{
	state: 'createdAt' | 'closableAt' | 'closedAt'
	item: any;
}>();

</script>

<template>
	<v-sheet
		border
		rounded
	>
		<template v-if="state==='createdAt'">
			<div class="text-caption pa-2">
				<UtilDateView
					:show-time-ago="false"
					:date="item.createdAt"
					format="DD/MM/YYYY hh:mm A"
					:show-day="true"
				/>
				<div
					v-if="item.status === 'in_progress' || item.status === 'frozen' || item.status === 'deleted'"
				>
					ពីបង្កើត៖ <b>{{ calculateDuration(new Date(item.createdAt), new Date()).displayDate.value }}</b>
				</div>
			</div>
		</template>
		<template v-if="state === 'closableAt'">
			<div class="text-caption pa-2">
				<div
					v-if="item.status === 'in_progress'"
					class="text-indigo"
				>
					{{ calculateDuration(new Date(item.createdAt), new Date()).displayDate.value }}
				</div>
				<div
					v-if="item.status=== 'closable'"
				>
					<UtilDateView
						:date="item.closableUpdatedAt"
						format="DD/MM/YYYY hh:mm A"
						:show-day="true"
					/>
					<div
						class="text-indigo"
					>
						{{
							calculateDuration(new Date(item.createdAt), new Date(item.closableUpdatedAt)).displayDate.value
						}}
					</div>
				</div>
			</div>
		</template>
		<template v-if="state === 'closedAt'">
			<div class="text-caption pa-2">
				<div
					v-if="item.status === 'in_progress'"
				
				>
					ពីបង្កើត៖<b>{{
						calculateDuration(new Date(item.createdAt), new Date()).displayDate.value
					}}</b>
				</div>
				<div
					v-if="item.status=== 'closable'"
				>
					<div>
						ពីទទួលគ្រប់៖<b>{{
							calculateDuration(new Date(item.closableUpdatedAt), new Date()).displayDate.value
						}}</b>
					</div>
				</div>
			</div>
		</template>
	</v-sheet>

</template>

<style scoped>

</style>