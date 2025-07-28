<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";

const prop = defineProps<{
	event: any
}>();
const emit = defineEmits<{
	(e: 'selected'): void
}>();
const {getMonth} = useDate()

</script>

<template>
	<v-hover #default="{isHovering, props}">
		<v-card
			@click="emit('selected')"
			v-bind="props"
			min-width="200"
			:elevation="isHovering? 5 : 0"
			class="d-flex flex-column  ga-2 align-center justify-center pa-2 text-body-2 ma-2 cursor-pointer"
		>
			<v-list
				density="compact"
				lines="one"
				class="pa-0"
			>
				<v-list-item>
					<template #prepend>
						<v-chip
							variant="text"
							label
							class="mr-2"
						>
							<v-icon
								start
							>mdi-clock-time-one-outline
							</v-icon>
							<span>{{ $t('pending') }}</span>
						</v-chip>
					</template>
					<template #append>
						:
						<v-sheet
							min-width="40"
							class="text-end"
						>{{ formatNum(event.pending) }}
						</v-sheet>
					</template>
				</v-list-item>
				<v-list-item>
					<template #prepend>
						<v-chip
							variant="text"
							label
							class="mr-2"
						>
							<v-icon
								start
							>mdi-draw
							</v-icon>
							<span>{{ $t('designing') }}</span>
						</v-chip>
					</template>
					<template #append>
						:
						<v-sheet
							min-width="40"
							class="text-end"
						>{{ formatNum(event.progress) }}
						</v-sheet>
					</template>
				</v-list-item>
				<v-list-item>
					<template #prepend>
						<v-chip
							color="success"
							label
							class="mr-2 font-weight-bold"
						>
							<v-icon
								start
							>mdi-check-underline-circle-outline
							</v-icon>
							<span>{{ $t('designed') }}</span>
						</v-chip>
					</template>
					<template #append>
						:
						<v-sheet
							min-width="40"
							class="text-end font-weight-bold"
						>{{ formatNum(event.completed) }}
						</v-sheet>
					</template>
				</v-list-item>
			</v-list>
			<v-progress-linear
				:location="null"
				bg-color="#2196F3"
				buffer-color="#7986CB"
				color="#E91E63"
				buffer-opacity="1"
				:buffer-value="event.progress + event.pending"
				height="30"
				min="0"
				:max="event.designs.length"
				:model-value="event.pending"
				rounded
			>
				<template #default>
					<div class="text-white">{{ event.designs.length }}</div>
				</template>
			</v-progress-linear>
		</v-card>
	</v-hover>
</template>

<style scoped>

</style>