<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	designers: string[],
	title?: string,
	icon?: string,
	
}>(), {
	title: 'Staff Title',
	icon: 'account-sync'
})

const emit = defineEmits<{
	(e: 'close', code?: string): void
}>()
const staffs = useState<any[]>('staffV2', () => {
	return []
});
const staffItems = computed(() => {
	let items: any[] = []
	items = staffs.value;
	if (items && items.length > 0) {
		items = items.filter(item => prop.designers.includes(item.code))
	}
	return items;
})

</script>

<template>
	<UtilDialogCard
		:title="title"
		:icon="icon"
		@close="emit('close')"
	>
		<v-sheet
			width="700"
			height="600"
			class="d-flex flex-row flex-wrap pa-1 align-content-start overflow-auto ga-1"
		>
			<template
				v-for="staff in staffItems"
			>
				<v-hover #default="{props, isHovering}">
					<v-card
						@click="emit('close',staff.code)"
						v-bind="props"
						width="222"
						height="80"
						border
						class="d-flex flex-row  pa-1 cursor-pointer"
						:color="isHovering ? 'primary':''"
						:variant="isHovering? 'tonal': 'text'"
					>
						<div class="d-flex flex-column flex-fill">
							<div>{{ staff.name }}</div>
							<div class="font-weight-bold text-caption">{{ staff.code }}</div>
						</div>
						<v-avatar
							size="60"
							:image="useImageUrl(staff.avatarUrl,120, 120)"
						/>
					</v-card>
				</v-hover>
			</template>
		</v-sheet>
	</UtilDialogCard>
</template>

<style scoped>

</style>