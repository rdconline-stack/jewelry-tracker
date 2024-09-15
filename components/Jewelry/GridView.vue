<script
	setup
	lang="ts"
>
defineProps<{
	filter: any
}>()

const itemPerPage = ref(30)
const height = ref(175);
const col = ref(2)
const componentRef = ref();

const refresh = () => {
	componentRef.value.onFilter()
}
defineExpose({
	refresh
})
</script>

<template>
	<div>
		<UtilTableServer
			ref="componentRef"
			:item-per-page="itemPerPage"
			:filter
			url="/api/jewelry_list"
			#default="{loading, items, pagination, handlerPagination, movePage, currentPage}"
		>
			<v-data-iterator
				v-model:items-per-page="itemPerPage"
				:items="items"
				:loading="loading"
				class="border"
			>
				<template #header>
					<slot name="filter"/>
				</template>
				<template #no-data>
					<v-sheet
						:height="$vuetify.display.height - height"
						class="border-t"
					>
						<UtilEmpty
							:title="$t('noData')"
						/>
					</v-sheet>
				</template>
				<template #loader>
					<v-sheet
						:height="$vuetify.display.height - height"
						class="border-t"
					>
						<v-row
							dense
							class="pa-2"
						>
							<v-col
								v-for="(_, k) in [0, 1, 2,3,4,5]"
								:key="k"
								:cols="col"
							>
								<v-skeleton-loader
									min-height="200"
									class="border"
									type="article"
								></v-skeleton-loader>
							</v-col>
						</v-row>
					</v-sheet>
				</template>
				<template #default="{items}">
					<v-sheet
						:height="$vuetify.display.height - height"
						class="overflow-y-auto"
					>
						<v-row
							dense
							class="pa-1 ma-0"
						>
							<v-col
								class="pa-1"
								v-for="item in items"
								:cols="col"
							>
								<v-hover>
									<template #default="{isHovering , props}">
										<v-card
											v-bind="props"
											:elevation="isHovering ? 3 : 0"
											border
											min-height="200"
										>
											<UtilImage
												cover
												:width="300"
												:height="190"
												:src="item.raw.avatarUrl"
												:dialog="true"
											/>
											<v-card-actions>
												<div
													class="cursor-pointer text-body-2"
												>
													{{ item.raw.code }}
												</div>
												<v-spacer></v-spacer>
												<div class="d-flex flex-row align-center">
													<UtilMaterialView
														size="small"
														:code="item.raw.materialCode"
														:level="item.raw.netLevel"
													/>
													<v-btn
														v-if="item.raw.gems"
														text="gem"
													></v-btn>
												</div>
											</v-card-actions>
										</v-card>
									</template>
								</v-hover>
							</v-col>
						</v-row>
					</v-sheet>
				</template>
				<template v-slot:footer>
					<v-divider></v-divider>
					<div class="d-flex text-body-2 align-center justify-end pa-2 ga-2 py-1">
						<v-spacer></v-spacer>
						<div>{{ $t('itemsPerPageText') }}: {{ pagination?.limit }}</div>
						<v-sheet width="95">
							<v-select
								v-model="itemPerPage"
								variant="outlined"
								density="compact"
								hide-details
								:items="[10,20,30,50,100]"
								@update:model-value="handlerPagination({limit: $event})"
							/>
						</v-sheet>
						<v-btn
							:disabled="currentPage ===  1"
							density="comfortable"
							icon="mdi-arrow-left"
							variant="tonal"
							rounded
							@click="movePage(false)"
						></v-btn>
						
						<div class="mx-2 text-caption">
							{{ $t('pageNumber') }} {{ pagination?.page }} - {{ pagination?.totalPage }} of
							{{ pagination?.totalRecord }}
						</div>
						
						<v-btn
							:disabled="pagination?.page === pagination?.totalPage"
							density="comfortable"
							icon="mdi-arrow-right"
							variant="tonal"
							rounded
							@click="movePage(true)"
						></v-btn>
					</div>
				</template>
			</v-data-iterator>
		</UtilTableServer>
	</div>
</template>

<style scoped>

</style>