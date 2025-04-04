<script
	setup
	lang="ts"
>
const prop = defineProps<{
	stage: string;
	status: string;
}>();

const emit = defineEmits<{
	(e: 'stage:selected'): void;
}>()
const steps = ref([
	{
		title: 'ចាក់ពុម្ភ',
		value: 'CASTING',
		icon: 'fire-circle',
		color: 'orange',
	},
	{
		title: 'តម្លើង',
		value: 'ASSEMBLY',
		icon: 'wave',
		color: 'indigo',
	},
	{
		title: 'ត្រៀមបញ្ចប់',
		value: 'FINISHING',
		icon: 'timer-sand-complete',
		color: 'indigo-darken-1',
	},
	{
		title: 'ដាំ',
		value: 'SETTING',
		icon: 'diamond-stone',
		color: 'purple',
	},
	{
		title: 'បានបញ្ចប់',
		value: 'FINISHED',
		icon: 'check-decagram',
		color: 'green',
	},
])
const statues = ref([
	{
		title: 'រួចរាល់',
		value: 'COMPLETED',
		color: 'success',
		icon: 'check-circle-outline'
	},
	{
		title: 'ខូច',
		value: 'BROKEN',
		color: 'error',
		icon: 'image-broken-variant'
	},
	{
		title: 'រង់ចាំ',
		value: 'PENDING',
		color: 'warning',
		icon: 'timeline-clock-outline'
	},
	{
		title: 'កាត់ចេញពីពុម្ភ',
		value: 'CUT',
		color: 'purple',
		icon: 'source-branch-check'
	},
	{
		title: 'ផ្គុំចូលគ្រឿងដើមរូច',
		value: 'MERGED',
		color: 'success',
		icon: 'source-branch-check'
	},
	{
		title: 'កំពុងធ្វើ',
		value: 'IN_PROGRESS',
		color: 'warning',
		icon: 'timelapse'
	}
])
const foundStep = computed(() => steps.value.find((item: any) => item.value === prop.stage) || {
	title: 'unknown',
	icon: '',
	color: ''
})
const foundStatus = computed(() => statues.value.find((item: any) => item.value === prop.status) || {
	title: 'unknown',
	icon: '',
	color: ''
})


</script>

<template>
	<v-card
		min-width="210"
		variant="tonal"
		@click="emit('stage:selected')"
	>
		<template #prepend>
			<div class="d-flex flex-column align-start ga-1">
				<b class="pl-1">{{ foundStep.title }}</b>
				<v-chip
					size="small"
					variant="flat"
					class="text-caption"
					:color="foundStatus.color"
					:append-icon="`mdi-${foundStatus.icon}`"
				>{{ foundStatus.title }}
				</v-chip>
			</div>
		</template>
		<template #append>
			<v-icon
				size="30"
				:color="foundStep.color"
				:icon="`mdi-${foundStep.icon}`"
			/>
		</template>
	</v-card>
</template>

<style scoped>

</style>