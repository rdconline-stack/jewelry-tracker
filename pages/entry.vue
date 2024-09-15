<script
	setup
	lang="ts"
>

const categoryIdFilter = ref(null)
const toggleSlide = ref(0);

const menus = [
	{
		title: $t('entry'),
		value: 'entry-list',
		icon: 'mdi-note-multiple-outline',
		color: 'success',
	},
	{
		title: $t('entryDetail'),
		value: 'entry-detail',
		icon: 'mdi-inbox-full',
		color: 'amber-darken-4',
	}
];
const routeLink = ref<'entry-list' | 'entry-detail'>(useRoute().name)

const filterCategory = (event: any, categories: any) => {
	if (event > 0) {
		categoryIdFilter.value = (categories || [])[event - 1].id;
		useRouter().push({
			query: {
				categoryId: categoryIdFilter.value
			}
		})
	} else {
		categoryIdFilter.value = null;
		useRouter().push({
			query: {
				categoryId: categoryIdFilter.value
			}
		})
	}
}

const updateRoute = (event: any) => {
	navigateTo({
		name: `${event}`
	});
}

useAsyncData('staffs', () => useStaff().list());
onMounted(() => {
	useStaff().positionList();
	useEntryCategory().list();
	useMaterial().list();
	useStone().listShape();
	useStone().list();
	useStone().listSizeChart();
})
const route = useRoute()
watch(
	() => route.name,
	name => {
		routeLink.value = name;
	}
)
</script >

<template >
	<v-card
		elevation="0"
		class="d-flex justify-space-between align-center pr-2 bg-indigo-lighten-5"
	>
		<v-sheet
			class="bg-transparent pa-2"
			max-width="300"
		>
			<v-btn-toggle
				border
				mandatory
				hide-details
				color="success"
				v-model="routeLink"
				@update:model-value="updateRoute"
			>
				<v-btn
					v-for="(m, i) in menus"
					:append-icon="m.icon"
					:key="`m${i}`"
					:value="m.value"
					:text="m.title"
					:color="m.color"
				/>
			</v-btn-toggle >
		</v-sheet >
		<!--<editor-fold desc="entry category">-->
		<v-sheet
			max-width="1500"
			class="mx-auto d-flex justify-center bg-indigo-lighten-5"
		>
			<LogicEntryCategory v-slot="{categories}">
				<v-slide-group
					show-arrows
					mandatory
					v-model="toggleSlide"
					@update:model-value="filterCategory($event, categories)"
				>
					<v-slide-group-item
						v-slot="{ isSelected, toggle }"
						selected-class="bg-success"
					>
						<v-btn
							class="ma-2"
							rounded
							@click="toggle"
							:color="isSelected ? 'primary' : ''"
						>
							{{ $t('all') }}
						</v-btn >
					</v-slide-group-item >
					<v-slide-group-item
						v-for="ec in categories"
						:key="`ec${ec.id}`"
						v-slot="{ isSelected, toggle }"
						selected-class="bg-success"
					>
						<v-btn
							class="ma-2"
							rounded
							@click="toggle"
							:value="ec.id"
							:color="isSelected ? 'primary' : ''"
						>
							<v-icon :color="ec.color">{{ ec.icon }}</v-icon >
							{{ ec.title }}
						</v-btn >
					</v-slide-group-item >
				</v-slide-group >
			</LogicEntryCategory >
		</v-sheet >
		<!--</editor-fold>-->
		<v-menu >
			<template v-slot:activator="{props}">
				<v-btn
					color="primary"
					append-icon="mdi-account-arrow-right-outline"
					v-bind="props"
					variant="flat"
				>
					{{ $t('addEntry') }}
				</v-btn >
			</template >
			<template #default>
				<LogicEntryCategory v-slot="{categories}">
					<v-list
						class="pa-0"
						density="default"
					>
						<v-list-item
							v-for="type in categories"
							:to="`/entry-add?categoryId=${type.id}`"
							class="text-body-2 font-weight-bold border-b"
						>
							<template #prepend>
								{{ type.title }}
							</template >
							<template #append>
								<v-icon
									:color="type.color"
								>{{ type.icon }}
								</v-icon >
							</template >
						</v-list-item >
						<v-divider class="border-dashed my-3"></v-divider >
						<v-list-item
							class="text-body-2 font-weight-bold border-t bg-deep-orange-accent-1"
							to="/entry-add-fast"
						>
							<template #prepend>
								{{ $t('fastEntry') }}
							</template >
							<template #append>
								<v-icon
									color="pink"
								>mdi-flash
								</v-icon >
							</template >
						</v-list-item >
					</v-list >
				</LogicEntryCategory >
			</template >
		</v-menu >
	</v-card >
	<v-divider class="border-dashed"/>
	<NuxtPage keepalive/>

</template >

<style scoped>
</style >