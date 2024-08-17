<script
	setup
	lang="ts"
>
import type {GemItem} from "~/types/gem";

const {back} = useRouter();
const filter = ref<any>({
	isManufacturing: null,
	materialCode: null,
	netLevel: null,
	customerGroup: null,
	customerId: null,
	categoryId: null,
	search: null,
});
provide('filter', filter);
const refFilter = ref();
const shapeMap = useState<any>('shapeMap');
const submitData = ref<{
	gems: GemItem[]
}>({
	gems: []
})
const search = () => {
	refFilter.value.fetchData();
};
const selectedGem = (items: GemItem[]) => {
	submitData.value.gems = items;
	console.log('submitData', submitData.value)
}
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				rounded
				variant="tonal"
				:text="$t('back')"
				prepend-icon="$back"
				@click="back"
			/>
		</template>
		<template #title>
			<div class="text-body-1 text-indigo font-weight-bold text-center">
				{{ $t('createGem') }}
				<v-icon icon="$gem"/>
			</div>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row">
		<JewelryGridView
			class="flex-fill"
			:height="215"
			:col="3"
			:is-selected="true"
			ref="refFilter"
		>
			<template #filter>
				<div class="d-flex flex-row ga-2 align-center px-2">
					<v-responsive
						max-width="220"
						class="py-2"
					>
						<v-text-field
							:label="$t('search')"
							hide-details
							density="comfortable"
							variant="outlined"
							v-model="filter.search"
						/>
					</v-responsive>
					<v-btn
						icon="$search"
						@click="search"
					></v-btn>
				</div>
				<v-divider/>
			</template>
		</JewelryGridView>
		<v-sheet
			border="start"
			min-width="650"
		>
			<v-row
				dense
				no-gutters
			>
				<v-col>
					<v-sheet
						class="bg-indigo-lighten-5"
						height="50"
					></v-sheet>
				</v-col>
				<v-col>
					<v-sheet
						class="bg-indigo-lighten-2"
						height="50"
					></v-sheet>
				</v-col>
			</v-row>
			<GemList
				#="{gems, add, remove}"
				@selected="selectedGem"
			>
				<v-list
					class="py-0 px-1 overflow-y-auto"
					:height="$vuetify.display.height - 199"
				>
					
					<v-list-item
						v-for="(gem, index) in gems"
						class="border-b py-2"
					>
						<template #default>
							<div class="d-flex flex-row ga-2 align-center justify-space-between">
								<v-sheet
									width="30"
									height="30"
									border
									rounded="circle"
									class="text-center d-flex align-center justify-center font-weight-bold bg-indigo-lighten-5"
								>
									{{ index + 1 }}
								</v-sheet>
								<UtilImage
									v-if="gem.shape"
									:border="false"
									:width="40"
									:height="40"
									:src="shapeMap[gem.shape].avatarUrl"
								/>
								<v-sheet
									rounded
									border
									class="text-center pa-2"
									min-width="90"
								>
									<b class="text-indigo-accent-4">
										{{
											useUtil().numberFormatToFixed(gem.length)
										}}
									</b>
									<span class="px-1">X</span>{{ gem.width }}mm
								</v-sheet>
								<v-divider
									class="mx-2"
									vertical
								/>
								<v-sheet
									width="130"
									class="text-right"
								>{{ gem.weightCT }} ct
								</v-sheet>
								<v-sheet
									width="70"
									class="text-end  text-indigo"
								>X
									{{ gem.quantity }} p
								</v-sheet>
								<v-btn
									color="error"
									size="small"
									variant="text"
									icon="mdi-close-circle-outline"
									@click="remove(index)"
								></v-btn>
							</div>
						</template>
					</v-list-item>
					<v-list-item class="px-0">
						<GemFormGem
							#default="{active}"
							@add="add"
						>
							<v-btn
								height="50"
								block
								variant="tonal"
								class="font-weight-bold"
								append-icon="$plus"
								:text="$t('addGem')"
								@click="active"
							>
							</v-btn>
						</GemFormGem>
					</v-list-item>
				</v-list>
			</GemList>
			<div class="px-1">
				<v-btn
					block
					height="50"
				></v-btn>
			</div>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>