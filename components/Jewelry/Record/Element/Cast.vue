<script
	setup
	lang="ts"
>

import {statuesWax} from "~/types/utilities-filter";
import {calculateDuration} from "~/types/util";
import {CastActionPrint} from "#components";

const prop = withDefaults(defineProps<{
	validDialog?: boolean
}>(), {
	validDialog: true,
})

const casts = defineModel({default: []});
const castStatues = statuesWax;
const castStatusMap = computed(() => {
	let map: any = {};
	castStatues.forEach(l => {
		map[l.value] = l
	})
	return map
});
const dialog = ref(false);
const component = shallowRef();
const bindData = shallowRef({
	event: {},
	prop: {}
})


const onCast = (c: any) => {
	const validDialog = (c.status == 'cast' || c.status == 'cut' || c.status == 'wax') && prop.validDialog
	component.value = CastActionPrint;
	bindData.value = {
		prop: {
			item: c,
			isPrint: false,
			keyId: 'castId'
		},
		event: {
			close: () => {
				dialog.value = false;
			}
		}
	}
	if (validDialog) dialog.value = true;
}
</script>

<template>
	<v-timeline-item
		v-for="c in casts"
		fill-dot
		dot-color="white"
	>
		<template #opposite>
			<v-hover #default="{props, isHovering}">
				<v-sheet
					v-bind="props"
					min-width="160"
					flat
					class="text-body-2 d-flex flex-column pa-2 "
				>
					<span
						@click="onCast(c)"
						:class="{'font-weight-bold text-primary text-decoration-underline cursor-pointer':isHovering}"
					>#{{ c.entryNumber }}</span>
					<div
						class="text-caption"
					>
						<v-icon icon="mdi-radius"/>
						:
						<b class="text-accent">
							{{
								calculateDuration(new Date(c.createdAt), new Date(c.updatedAt)).displayDate
							}}
						</b>
					</div>
				</v-sheet>
			</v-hover>
		</template>
		<template #icon>
			<v-badge
				color="accent"
				icon="mdi-fire"
			>
				<v-avatar
					class="text-body-2 font-weight-bold"
					variant="elevated"
					color="primary"
				>{{ c.remark }}
				</v-avatar>
			</v-badge>
		</template>
		<template #default>
			<v-timeline
				truncate-line="end"
				density="compact"
				size="x-small"
				align="start"
				:line-thickness="c.status == 'wax' ? 1 : 2"
				:line-color="castStatusMap[c.status].color"
			>
				<template #default>
					<v-timeline-item
						dot-color="white"
						icon="mdi-arrow-bottom-right-thick"
						class="text-body-2"
					>
						<template #default>
							<div class="d-flex flex-row">
								<UtilUserCreatedByProfile
									size="small"
									:item="c.updatedByProfile"
									:date="c.createdAt"
									show-time-ago
								/>
							</div>
						
						</template>
					</v-timeline-item>
					<v-timeline-item
						v-if="c.status === 'wax'"
						fill-dot
						:dot-color="castStatusMap[c.status].color"
						:icon="castStatusMap[c.status].icon"
						class="text-body-2"
					>
						<template #default>
							<div class="d-flex flex-row text-body-2">
								<v-sheet
									rounded
									border
									class="pa-2 d-flex flex-row align-items-center ga-4 align-center"
								>
									<div class="d-flex flex-column">
										<div>តម្លើងជ័រ រង់ចាំចាក់ពុម្ភ</div>
										<div
											class="text-h6 text-primary"
											:class="countsBetweenTwoDate(new Date(c.createdAt), new Date())>=1 ? 'text-error' :''"
										>
											{{ calculateDuration(new Date(c.createdAt), new Date()).displayDate }}
										</div>
									</div>
									<v-avatar
										:color="countsBetweenTwoDate(new Date(c.createdAt), new Date())>=1 ? 'error' :'blue-grey'"
										variant="tonal"
										color="blue-grey"
										icon="mdi-clock"
									>
									</v-avatar>
								</v-sheet>
							</div>
						</template>
					</v-timeline-item>
					<v-timeline-item
						v-if="c.status === 'cut'"
						dot-color="success"
						fill-dot
						:icon="castStatusMap[c.status].icon"
						class="text-body-2"
					>
						<template #default>
							<div class="d-flex flex-row text-body-2 ga-2">
								<UtilUserCreatedByProfile
									size="small"
									:item="c.updatedByProfile"
									:date="c.updatedAt"
									show-time-ago
								/>
								<v-sheet>
									<div class="text-body-2">
										{{ $t('weight') + $t('cut') }}:
										<v-chip
											variant="tonal"
											class="ml-2 font-weight-bold"
											color="purple"
										>{{ formatNum(c.weightResult) }}
										</v-chip>
									</div>
								</v-sheet>
							</div>
						</template>
					</v-timeline-item>
					<v-timeline-item
						v-if="c.status === 'deleted'"
						fill-dot
						:icon="castStatusMap[c.status].icon"
						:dot-color="castStatusMap[c.status].color"
						class="text-body-2"
					>
						<template #default>
							<div class="d-flex flex-row ga-2 text-body-2">
								<UtilUserCreatedByProfile
									size="small"
									:item="c.updatedByProfile"
									:date="c.updatedAt"
									show-time-ago
								/>
							</div>
						</template>
					</v-timeline-item>
					<v-timeline-item
						v-if="c.status === 'cast'"
						fill-dot
						dot-color="transparent"
						class="text-body-2"
					>
						<template #icon>
							<v-badge
								floating
								offset-x="12"
								:content="castStatusMap[c.status].title"
							>
								<v-avatar
									variant="elevated"
									:color="castStatusMap[c.status].color"
									:icon="castStatusMap[c.status].icon"
								></v-avatar>
							</v-badge>
						</template>
						<template #default>
							<div class="d-flex flex-row ga-2 text-body-2">
								<UtilUserCreatedByProfile
									size="small"
									:item="c.updatedByProfile"
									:date="c.updatedAt"
									show-time-ago
								/>
							</div>
						</template>
					</v-timeline-item>
					<v-timeline-item
						v-if="c.status === 'broken'"
						fill-dot
						dot-color="transparent"
						class="text-body-2"
					>
						<template #icon>
							<v-badge
								floating
								offset-x="12"
								:content="castStatusMap[c.status].title"
							>
								<v-avatar
									variant="elevated"
									:color="castStatusMap[c.status].color"
									:icon="castStatusMap[c.status].icon"
								></v-avatar>
							</v-badge>
						</template>
						<template #default>
							<div class="d-flex flex-row ga-2 text-body-2">
								<UtilUserCreatedByProfile
									size="small"
									:item="c.updatedByProfile"
									:date="c.updatedAt"
									show-time-ago
								/>
								<div
									v-if="c.photoUrls"
									class="d-flex flex-row ga-1"
								>
									<template v-for="url in c.photoUrls.split(';').filter(url => url.length > 0)">
										<UtilImgWithHover
											v-if="url"
											location="bottom center"
											width="50"
											height="50"
											:src="url"
											init-size="120"
										/>
									</template>
								</div>
							</div>
						</template>
					</v-timeline-item>
				</template>
			</v-timeline>
		</template>
	</v-timeline-item>
	<v-dialog
		width="auto"
		v-model="dialog"
	>
		<component
			:is="component"
			v-bind="bindData.prop"
			v-on="bindData.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>