<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	minWidth?: string | number
	minHeight?: string | number
}>(), {
	minHeight: 400,
	minWidth: 600
});

const users = useState<any[]>('users');
const usersActive = computed(() => {
	let u: any[] = [];
	if (users.value && users.value.length > 0) {
		u = users.value.filter((v: any) => v.isActive);
	}
	return u
})
const selectedUser = defineModel<any[]>('selectedUser', {
	default: [],
})
</script>

<template>
	<v-data-iterator
		:items="usersActive"
		:items-per-page="usersActive.length"
		select-strategy="single"
		return-object
		v-model="selectedUser"
	>
		<template #default="{items, toggleSelect, isSelected}">
			<v-sheet
				:min-height="minHeight"
				:min-width="minWidth"
				:max-width="minWidth"
				class="d-flex pa-1   flex-row flex-wrap ga-2 overflow-y-auto align-content-start"
			>
				<v-card
					width="190"
					class="pa-2"
					border
					v-for="staff in items"
					:class="isSelected(staff) ? 'bg-indigo-lighten-5' : ''"
					@click="toggleSelect(staff)"
				
				>
					<div class="d-flex flex-row justify-space-between">
						<div class="d-flex flex-column ga-1">
							<h5>{{ staff.raw.fullName }}</h5>
						</div>
						<div>
							<v-avatar
								tile
								size="60"
							>
								<UtilImage
									:cover="false"
									:src="staff.raw.avatarUrl"
									:width="130"
									:height="150"
								/>
							</v-avatar>
						</div>
					</div>
				</v-card>
			</v-sheet>
		</template>
	</v-data-iterator>
</template>

<style scoped>

</style>