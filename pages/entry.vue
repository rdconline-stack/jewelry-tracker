<script
	setup
	lang="ts"
>

const menus = [
	{
		title: $t('entry'),
		icon: 'mdi-note-multiple-outline',
		color: 'success',
		value: 'TABLE',
		path: '/entry/list'
	},
	{
		title: $t('entryDetail'),
		icon: 'mdi-inbox-full',
		color: 'amber-darken-4',
		value: 'DETAIL',
		path: '/entry/detail'
	}
];

const viewState = ref<'TABLE' | 'DETAIL'>('TABLE');

const {data: categories, status} = await useLazyAsyncData('entry-category', () => useEntryCategory().list(true, {
	entry_count: 'in_progress',
}));
const categoryIndex = ref(0)
const entryCatId = computed(() => {
	if (categoryIndex.value > 0) {
		return (categories.value || [])[categoryIndex.value - 1].id;
	} else {
		return null;
	}
})

const entryNumber = ref()
const eventEntry = (event: any) => {
	entryNumber.value = event;
	if (entryNumber.value) {
		viewState.value = 'DETAIL'
	}
}
const eventDetail = (event: any) => {
	entryNumber.value = event;
	if (entryNumber.value) {
		viewState.value = 'TABLE'
	}
}

callOnce(async () => {
	await useStaff().list()
})
</script>

<template>
	<v-card
		class="d-flex justify-space-between align-center pr-2 bg-indigo-lighten-5"
	>
		<v-sheet
			class="bg-transparent pa-2"
			max-width="300"
		>
			<v-btn-toggle
				border
				mandatory
				v-model="viewState"
				@update:model-value="entryNumber=null"
			>
				<v-btn
					v-for="m in menus"
					:append-icon="m.icon"
					:text="m.title"
					:color="m.color"
					:value="m.value"
				/>
			</v-btn-toggle>
		</v-sheet>
		<!--<editor-fold desc="entry category">-->
		<v-sheet
			max-width="1500"
			class="mx-auto d-flex justify-center bg-indigo-lighten-5 overflow-x-auto"
		>
			<div v-if="status== 'pending'">
				loading data
			</div>
			<div v-if="status == 'success'">
				<v-slide-group
					show-arrows
					mandatory
					center-active
					v-model="categoryIndex"
				
				>
					<v-slide-group-item
						v-slot="{ isSelected, toggle }"
					>
						<v-btn
							class="ma-2 font-weight-bold"
							rounded
							:value="null"
							:color="isSelected ? 'primary' : ''"
							@click="toggle"
						>
							{{ $t('all') }}
						</v-btn>
					</v-slide-group-item>
					<v-slide-group-item
						v-for="ec in categories"
						v-slot="{ isSelected, toggle }"
						selected-class="bg-success"
					>
						<v-btn
							class="my-2"
							rounded
							:color="isSelected ? 'primary': ''"
							:value="ec.id"
							variant="elevated"
							@click="toggle"
						>
							<v-icon
								:color="ec.color"
								:icon="ec.icon"
							/>
							<v-badge
								color="error"
								floating
								inline
								:model-value="!!(ec.entryCount)"
								:content="ec.entryCount"
							>
								<span>{{ ec.title }}</span>
							</v-badge>
						</v-btn>
					</v-slide-group-item>
				</v-slide-group>
			</div>
		</v-sheet>
		<!--</editor-fold>-->
		<v-menu>
			<template v-slot:activator="{props}">
				<v-btn
					color="primary"
					append-icon="mdi-account-arrow-right-outline"
					v-bind="props"
					variant="flat"
				>
					{{ $t('addEntry') }}
				</v-btn>
			</template>
			<template #default>
				<LogicEntryCategory v-slot="{categories}">
					<v-list
						class="pa-0"
						density="default"
					>
						<v-list-item
							v-for="type in categories"
							:to="`/entry_add?category_id=${type.id}`"
							class="text-body-2 font-weight-bold border-b"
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
						<v-divider class="border-dashed my-3"></v-divider>
						<v-list-item
							class="text-body-2 font-weight-bold border-t bg-deep-orange-accent-1"
							to="/entry-add-fast"
						>
							<template #prepend>
								{{ $t('fastEntry') }}
							</template>
							<template #append>
								<v-icon
									color="pink"
								>mdi-flash
								</v-icon>
							</template>
						</v-list-item>
					</v-list>
				</LogicEntryCategory>
			</template>
		</v-menu>
	</v-card>
	<v-divider class="border-dashed"/>
	<div>
		<template
			v-if="viewState== 'TABLE'"
		>
			<EntryTable
				v-model:ec-id="entryCatId"
				v-model:entry-number="entryNumber"
				@switch="eventEntry"
			/>
		</template>
		<template
			v-if="viewState == 'DETAIL'"
		>
			<EntryDetail
				v-model:ec-id="entryCatId"
				v-model:entry-number="entryNumber"
				@switch="eventDetail"
			/>
		</template>
	</div>
</template>

<style scoped>
</style>