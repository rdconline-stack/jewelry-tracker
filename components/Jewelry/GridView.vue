<script
	setup
	lang="ts"
>

const itemsPerPage = defineModel('itemsPerPage', {
	default: 15
})

const items = defineModel<any[]>('items', {
	required: true,
	default: []
})


const loading = defineModel<boolean>('loading', {
	default: false
})

const height = ref(180);
const col = ref(2)

</script>

<template>
	<v-data-iterator
		:items-per-page="itemsPerPage"
		:items
		:loading
	>
		<template #no-data>
			<v-sheet
				:height="$vuetify.display.height - height"
			>
				<UtilEmpty
					:title="$t('noData')"
				/>
			</v-sheet>
		</template>
		<template #loader>
			<v-sheet
				:height="$vuetify.display.height - height"
			>
				<UtilLoading/>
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
									min-height="150"
								>
									<UtilImgView
										:item="item.raw"
										:src="item.raw.avatarUrl"
										#default="{dialog}"
									>
										<v-img
											@click="dialog"
											cover
											:src="useImageUrl(item.raw.avatarUrl, 250, '')"
											:lazy-src="useImageUrl(item.raw.avatarUrl, 120, '')"
										>
											<template v-slot:placeholder>
												<div class="d-flex align-center justify-center fill-height">
													<v-progress-circular
														color="grey-lighten-4"
														indeterminate
													></v-progress-circular>
												</div>
											</template>
										</v-img>
									</UtilImgView>
									
									<!--									<UtilImage-->
									<!--										:item="item.raw"-->
									<!--										:cover="false"-->
									<!--										:width="390"-->
									<!--										:height="190"-->
									<!--										:src="item.raw.avatarUrl"-->
									<!--										:dialog="true"-->
									<!--									/>-->
									<v-card-actions>
										<div
											class="cursor-pointer text-body-2"
										>
											{{ item.raw.code }}
										</div>
										<v-spacer></v-spacer>
										<div class="d-flex flex-row align-center">
											<UtilMaterialView
												variant="tonal"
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
	</v-data-iterator>
</template>

<style scoped>

</style>