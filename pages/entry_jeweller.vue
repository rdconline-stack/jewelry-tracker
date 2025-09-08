<script
	setup
	lang="ts"
>

const filter = ref({
	status: 'in_progress',
})

const itemsPerPage = ref(15);
const currentPage = ref(1);

const items = ref<any[]>([])
const pagination = ref<any>();

const loading = ref(false)
const fetchData = async () => {
	loading.value = true
	try {
		const {records, pagination: p} = await useEntry().detailList({
			...filter.value,
			limit: itemsPerPage.value,
			page: currentPage.value
		});
		if (records) {
			items.value = records
			items.value = items.value.map((item) => ({
				index: item.index,
				id: item.id,
				status: item.status,
				jewellerIds: item.jewellerIds
			}))
		}
		if (p) pagination.value = p;
	} catch (e) {
		console.error(e)
	} finally {
		loading.value = false
	}
}

const jw = [
	{type: 'subheader', title: 'Clear'},
	{
		prependAvatar: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
		title: 'Brunch this weekend?',
		subtitle: `<span class="text-primary">Ali Connors</span> &mdash; I'll be in your neighborhood doing errands this weekend. Do you want to hang out?`,
	},
	{type: 'divider', inset: true},
	{
		prependAvatar: 'https://cdn.vuetifyjs.com/images/lists/2.jpg',
		title: 'Summer BBQ',
		subtitle: `<span class="text-primary">to Alex, Scott, Jennifer</span> &mdash; Wish I could come, but I'm out of town this weekend.`,
	},
	{type: 'divider', inset: true},
	{
		prependAvatar: 'https://cdn.vuetifyjs.com/images/lists/3.jpg',
		title: 'Oui oui',
		subtitle: '<span class="text-primary">Sandra Adams</span> &mdash; Do you have Paris recommendations? Have you ever been?',
	},
	{type: 'divider', inset: true},
	{
		prependAvatar: 'https://cdn.vuetifyjs.com/images/lists/4.jpg',
		title: 'Birthday gift',
		subtitle: '<span class="text-primary">Trevor Hansen</span> &mdash; Have any ideas about what we should get Heidi for her birthday?',
	},
	{type: 'divider', inset: true},
	{
		prependAvatar: 'https://cdn.vuetifyjs.com/images/lists/5.jpg',
		title: 'Recipe to try',
		subtitle: '<span class="text-primary">Britta Holt</span> &mdash; We should eat this: Grate, Squash, Corn, and tomatillo Tacos.',
	},
]
onMounted(() => {
	fetchData()
})
</script>

<template>
	<div class="d-flex flex-row ga-1 pa-2">
		<v-sheet
			rounded
			elevation="2"
			min-width="300"
			max-width="350"
		>
			<v-list
				:items="jw"
				lines="three"
				item-props
			>
				<template v-slot:subtitle="{ subtitle }">
					<div v-html="subtitle"></div>
				</template>
			</v-list>
		</v-sheet>
		<v-data-table-virtual
			fixed-header
			:height="$vuetify.display.height - 109"
			:items
			:loading
		>
			<template #loading>
			</template>
			<template #bottom>
				<v-divider/>
				<div class="d-flex flex-row pr-1">
					<v-spacer/>
					<UtilTablePagination
						v-model:items-per-page="itemsPerPage"
						v-model:current-page="currentPage"
						:loading
						:pagination
						@updated="fetchData"
					/>
				</div>
			</template>
		</v-data-table-virtual>
	</div>
</template>

<style scoped>

</style>