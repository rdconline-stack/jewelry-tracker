<script
	setup
	lang="ts"
>
import type {GemItem} from "~/types/gem";

definePageMeta({
	key: 'create-gem',
	keepalive: false
})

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
const refList = ref()
const shapeMap = useState<any>('shapeMap');
const loading = ref(false);
const dialog = ref(false)
const submitData = ref<{
	gems: GemItem[],
	jewelry: any | null
}>({
	gems: [],
	jewelry: null
})
const search = () => {
	refFilter.value.fetchData();
};
const selectedGem = (items: GemItem[]) => {
	submitData.value.gems = items;
};
const onSubmit = () => {
	loading.value = true;
	refList.value.clear();
	setTimeout(() => {
		loading.value = false;
		dialog.value = false
	}, 1200);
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
			@selected="item => {
				submitData.jewelry = item
			}"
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
							@keydown.enter="search"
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
			<GemList
				ref="refList"
				#="{gems, add, remove,total}"
				@selected="selectedGem"
			>
				<!--<editor-fold desc="getTotal">-->
				<v-row
					dense
					no-gutters
				>
					<v-col>
						<v-sheet
							class="bg-indigo-lighten-5 text-center d-flex align-center justify-center"
							height="50"
						>
							ទម្ងន់សរុប៖ <b>&nbsp;{{ total.weight }} ct</b>
						</v-sheet>
					</v-col>
					<v-col>
						<v-sheet
							class="bg-indigo-lighten-4 d-flex justify-center align-center"
							height="50"
						>
							ចំនួនសរុប៖ <b> &nbsp;{{ useUtil().numberFormatToFixed(total.quantity) }} p</b>
						</v-sheet>
					</v-col>
				</v-row>
				<!--</editor-fold>-->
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
								:disabled="!submitData.jewelry"
								height="50"
								block
								variant="tonal"
								class="font-weight-bold"
								append-icon="$plus"
								:text="$t('addGemItem')"
								@click="active"
							>
							</v-btn>
						</GemFormGem>
					</v-list-item>
				</v-list>
				<div class="px-1">
					<v-dialog
						width="auto"
						persistent
						v-model="dialog"
					>
						<template #activator="{props: activeDialog}">
							<v-btn
								v-bind="activeDialog"
								append-icon="$sortAsc"
								:disabled="submitData.gems.length === 0"
								block
								text="submit"
								height="50"
							></v-btn>
						</template>
						<template #default="{isActive}">
							<v-card>
								<v-card-title class="text-body-2 pa-0">
									<v-alert
										variant="text"
										color="primary"
										icon="$warning"
										class=" pa-3"
										border="start"
									>
										បញ្ជាក់បង្កើតខ្នាត់លីសម្រាប់គ្រឿង៖ <b>{{ submitData.jewelry.code }}</b>
									</v-alert>
								</v-card-title>
								<v-divider/>
								<v-card-text class="pa-1">
									<UtilImage
										:border="false"
										:cover="false"
										:width="800"
										:height="500"
										:src="useImageUrl(submitData.jewelry.avatarUrl, '', '')"
									/>
								</v-card-text>
								<v-divider></v-divider>
								<v-card-actions>
									<v-btn
										:text="$t('close')"
										@click="isActive.value=false"
									></v-btn>
									<v-spacer/>
									<v-btn
										:loading
										:disabled="loading"
										:text="$t('submit')"
										variant="elevated"
										color="success"
										append-icon="$success"
										@click="onSubmit"
									/>
								</v-card-actions>
							</v-card>
						</template>
					
					</v-dialog>
				</div>
			</GemList>
		</v-sheet>
	</div>
</template>

<style scoped>

</style>