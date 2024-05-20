<script setup lang="ts">
const tableRef = ref();
const onSearch = () => {
	tableRef.value.loadItems();
}
onMounted(() => {
	useStaff().groupList();
	useStaff().list();
	useEntryCategory().list();
})
</script>

<template>
	<div class="d-flex flex-row justify-space-between align-center pr-2">
		<EntryFilter @search="onSearch"/>
		<div>
			<v-menu>
				<template v-slot:activator="{props}">
					<v-btn append-icon="mdi-arrow-down" v-bind="props">
						{{ $t('addEntry') }}
					</v-btn>
				</template>
				<template #default>
					<LogicEntryCategory v-slot="{categories}">
						<v-list class="pa-0" density="comfortable">
							<v-list-item
								v-for="type in categories"
								:to="`/entry/add?categoryId=${type.id}`"
								class="text-body-2 "
							>
								<template #prepend>
									{{ type.title }}
								</template>
								<template #append>
									<v-icon
										:color="type.color"
									>{{ type.icon }}
									</v-icon>
								</template>
							</v-list-item>
						</v-list>
					</LogicEntryCategory>
				</template>
			</v-menu>
		</div>
	</div>
	<v-divider></v-divider>
	<EntryTable ref="tableRef"/>
</template>

<style scoped>
</style>