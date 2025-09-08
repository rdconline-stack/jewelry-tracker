<script
	setup
	lang="ts"
>
const prop = defineProps<{ obj: any }>();
const searchKey = ref();
const sortKey = ref(false);
const total = ref<number>(0);
const arrayObject = computed(() => {
	let arrayFilter: any[] = []
	Object.entries(prop.obj).forEach(([key, value], index) => {
		arrayFilter.push({
			index: index,
			key: key,
			value
		});
	})
	total.value = Object.entries(prop.obj).length
	if (searchKey.value) {
		arrayFilter = arrayFilter.filter((item: any) => item.key.toLowerCase().includes(searchKey.value.toLowerCase()));
	}
	if (sortKey.value == true) {
		arrayFilter = arrayFilter.sort((a, b) => a.key.toLowerCase().localeCompare(b.key.toLowerCase()));
		
	}
	return arrayFilter;
})
</script>

<template>
	<dev-only>
		<v-dialog width="auto">
			<template #activator="{ props}">
				<v-btn
					v-bind="props"
					color="grey"
					variant="tonal"
					icon="mdi-code-json"
					size="small"
				></v-btn>
			</template>
			<template #default="{isActive}">
				<UtilDialogCard
					title="showJson(dev-only)"
					icon="code-json"
					@close="isActive.value=false"
				>
					<div class="d-flex flex-row ga-3">
						<v-text-field
							hide-details
							placeholder="Finding key here!"
							v-model="searchKey"
						></v-text-field>
						<v-btn
							color="accent"
							@click="sortKey=!sortKey"
							variant="text"
							icon="mdi-sort-alphabetical-variant"
						/>
					</div>
					<v-list
						class="overflow-y-auto ma-0 text-body-2"
						width="600"
						height="500"
						lines="one"
						density="compact"
					>
						<template v-if="arrayObject.length > 0">
							<v-list-item
								v-for="(item, index) in arrayObject"
								:key="index"
							>
								<v-row
									dense
									no-gutters
									justify="space-between"
								>
									<v-col cols="1">{{ index + 1 }}</v-col>
									<v-col class="text-primary">{{ item.key }} :<b class="text-accent"> ({{
											typeof item.value
										}})</b></v-col>
									<v-col
										align="end"
										class="text-caption"
									>{{ item.value }}
									</v-col>
								</v-row>
							</v-list-item>
						</template>
						<template v-else>
							<v-list-item class="text-center text-error text-medium-emphasis">
								Not found or empty
							</v-list-item>
						</template>
					</v-list>
					<v-divider></v-divider>
					<div class="pa-2"><strong>Total: {{ total }}</strong>
						<span
							class="ml-auto text-accent"
							v-if="searchKey"
						> ,Found search: {{
								arrayObject.length
							}}</span></div>
				</UtilDialogCard>
			</template>
		</v-dialog>
	</dev-only>
</template>

<style scoped>

</style>