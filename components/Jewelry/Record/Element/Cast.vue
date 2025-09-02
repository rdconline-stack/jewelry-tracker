<script
	setup
	lang="ts"
>

import {statuesWax} from "~/types/utilities-filter";

const casts = defineModel({default: []});
const castStatues = statuesWax;
const castStatusMap = computed(() => {
	let map: any = {};
	castStatues.forEach(l => {
		map[l.value] = l
	})
	return map
})
</script>

<template>
	<v-timeline-item
		v-for="c in casts"
		fill-dot
		dot-color="white"
	>
		<template #opposite>
			<v-sheet
				min-width="160"
				flat
				class="text-body-2 d-flex flex-column  pa-2"
			>
				<span>#{{ c.entryNumber }}</span>
				<HelpJsonObj :obj="c"/>
			</v-sheet>
		</template>
		<template #icon>
			<v-avatar
				class="text-body-2 font-weight-bold"
				variant="elevated"
				color="primary"
			>{{ c.remark }}
			</v-avatar>
		</template>
		<template #default>
			<v-timeline
				truncate-line="end"
				density="compact"
				size="x-small"
				align="start"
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
						v-if="c.status === 'cut'"
						dot-color="success"
						fill-dot
						:icon="castStatusMap[c.status].icon"
						class="text-body-2"
					>
						<template #default>
							<div class="d-flex flex-row text-body-2">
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
				</template>
			</v-timeline>
		</template>
	</v-timeline-item>
</template>

<style scoped>

</style>