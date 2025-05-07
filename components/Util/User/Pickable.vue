<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	handleBys?: any[]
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
const countHandleMapById = (id: number) => {
	let found = null
	if (prop.handleBys && prop.handleBys.length > 0) {
		found = prop.handleBys.find((item: any) => item.handleByProfile.id === id);
	}
	return found ? found.count : null;
}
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
							<div
								class="text-caption"
								v-if="countHandleMapById(staff.raw.id)"
							>ចំនួនកាន់៖
								<v-chip
									size="small"
									variant="flat"
									color="primary"
								>{{ countHandleMapById(staff.raw.id) }}
								</v-chip>
							</div>
						</div>
						<div>
							<v-avatar
								v-if="staff.raw.avatarUrl"
								tile
								size="60"
								:image="useImageUrl(staff.raw.avatarUrl, 130, 130)"
							/>
							<v-avatar
								class="border"
								v-else
								tile
								size="60"
								icon="mdi-account"
							/>
						</div>
					</div>
				</v-card>
			</v-sheet>
		</template>
	</v-data-iterator>
</template>

<style scoped>

</style>