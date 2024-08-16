<script
	setup
	lang="ts"
>
import type {GemItem, GemTableData} from "~/types/gem";

const prop = defineProps<{
	item: GemTableData
}>();
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>();
const gems: GemItem[] = await useGem().detailByJewelryId(prop.item.jewelryId);
const shapeMap = useState<any>('shapeMap');
const isEdit = ref(false);
const submitData = ref<{
	jewelryId: number;
	photoUrl: string;
	gems: GemItem[];
}>({
	jewelryId: prop.item.jewelryId,
	photoUrl: prop.item.avatarUrl,
	gems: gems,
});
const uploaded = (resUrl: string) => {
	submitData.value.photoUrl = resUrl;
}
const remove = (index: number) => {
	submitData.value.gems.splice(index, 1);
}
const add = (item: any) => {
	submitData.value.gems.push({...item})
}
const edit = () => {
	console.log('edited', submitData.value)
}
</script>

<template>
	<v-card
		class="text-body-2"
		border
		elevation="0"
	>
		<v-card-title class="text-body-2 d-flex flex-row align-center py-1">
			<strong>{{ item.jewelryCode }}</strong>
			<v-spacer></v-spacer>
			<v-btn
				variant="text"
				size="small"
				:color="!isEdit ? 'warning' : 'indigo'"
				:icon="isEdit ? 'mdi-sticker-check-outline' : 'mdi-square-edit-outline'"
				@click="isEdit = !isEdit"
			></v-btn>
		</v-card-title>
		<v-divider/>
		<v-row
			dense
			class="my-2"
		>
			<v-col align="center">
				<div>{{ $t('total') + $t('weight') + $t('stone') }}:
					<v-chip class="font-weight-bold ">{{ item.weight }} l</v-chip>
				</div>
			</v-col>
			
			<v-col align="center">
				<div>{{ $t('total') + $t('quantity') + $t('stone') }}:
					<v-chip class="font-weight-bold text-indigo">{{ item.quantity }} P</v-chip>
				</div>
			</v-col>
		</v-row>
		<v-divider/>
		<v-card-text class="pa-0">
			<div class="d-flex flex-row">
				<UtilUploadPhoto
					:src="item.avatarUrl"
					:width="400"
					:height="300"
					@uploaded="uploaded"
				>
					<template #default="{pick, loading}">
						<v-btn
							:loading
							v-if="isEdit"
							height="50"
							block
							@click="pick"
							append-icon="mdi-upload-circle-outline"
						>Upload
						</v-btn>
					</template>
				</UtilUploadPhoto>
				<v-data-iterator
					:items="submitData.gems"
					v-model:items-per-page="submitData.gems.length"
				>
					<template #default="{items}">
						<v-list
							min-width="500"
							class="pa-0 overflow-y-auto"
						>
							<v-list-item
								v-for="(gem, index) in items"
								class="border-b"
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
											v-if="gem.raw.shape"
											:border="false"
											:width="40"
											:height="40"
											:src="shapeMap[gem.raw.shape].avatarUrl"
										/>
										<v-sheet
											rounded
											border
											class="text-center pa-2"
											min-width="90"
										>
											<b class="text-indigo-accent-4">
												{{
													useUtil().numberFormatToFixed(gem.raw.length)
												}}
											</b>
											<span class="px-1">X</span>{{ gem.raw.width }}mm
										</v-sheet>
										<v-divider
											class="mx-2"
											vertical
										/>
										<v-sheet
											width="130"
											class="text-right"
										>{{ gem.raw.weightCT }} ct
										</v-sheet>
										<v-sheet
											width="60"
											class="text-end font-weight-bold text-indigo"
										>X
											{{ gem.raw.quantity }} p
										</v-sheet>
										<v-btn
											color="error"
											size="small"
											variant="text"
											v-if="isEdit"
											icon="mdi-close-circle-outline"
											@click="remove(index)"
										></v-btn>
									</div>
								</template>
							</v-list-item>
						
						</v-list>
					</template>
					<template #header>
						<v-list min-width="500">
							<v-list-item v-if="isEdit">
								<GemFormGem
									#default="{active}"
									@add="add"
								>
									<v-btn
										class="font-weight-bold"
										height="50"
										variant="tonal"
										block
										append-icon="$plus"
										:text="$t('add')"
										@click="active"
									></v-btn>
								</GemFormGem>
							</v-list-item>
						</v-list>
					</template>
				</v-data-iterator>
			</div>
		
		</v-card-text>
		<v-divider/>
		
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			/>
			<v-spacer/>
			<v-btn
				variant="elevated"
				color="warning"
				v-if="isEdit"
				:text="$t('edit')"
				@click="edit"
			></v-btn>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>