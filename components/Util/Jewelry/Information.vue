<script
	setup
	lang="ts"
>
interface Props {
	item: any;
	width?: number | string;
	elevation?: number | string;
	showMaterial?: boolean;
	dialogImage?: boolean;
	hideWeight?: boolean;
	imageWidth?: number;
	imageHeight?: number;
	customImage?: boolean;
	showCategory?: boolean;
	showWeightType?: 'init' | 'update' | 'both',
	replaceAvatarUrl?: string;
}

const props = withDefaults(defineProps<Props>(), {
	showMaterial: true,
	dialogImage: false,
	hideWeight: false,
	width: 200,
	elevation: 2,
	imageWidth: 90,
	imageHeight: 73,
	customImage: false,
	showCategory: false,
	showWeightType: 'init'
});
const showReference = defineModel<boolean>('showReference', {
	default: false
});
const emit = defineEmits<{
	(e: 'selected'): void
}>();

const gradeMap = useState<any>('jewelryGradeMap', () => {
	return {}
});
const avatarUrl = computed(() => props.replaceAvatarUrl ? props.replaceAvatarUrl : props.item.avatarUrl);
</script>

<template>
	<v-card
		:width="width"
		:elevation="elevation"
		class="text-body-2 d-flex flex-row align-start ga-2 justify-start pa-1"
	>
		<div>
			<UtilImage
				v-if="!customImage"
				:width="imageWidth"
				:height="imageHeight"
				:dialog="dialogImage"
				:src="avatarUrl"
			/>
			<UtilPhotos
				v-else
				:width="imageWidth"
				:height="imageHeight"
				:dialog="dialogImage"
				:src="item.samplePhotos"
			/>
		</div>
		<div class="d-flex flex-column align-start ga-1 flex-fill">

			<div class="d-flex flex-row justify-space-between ga-1">
				<div
					@click="emit('selected')"
					class="font-weight-bold text-indigo cursor-pointer"
					v-if="!showReference"
				>{{ item.jewelryCode || item.code }}
				</div>
				<div
					class="font-weight-bold text-orange"
					v-if="showReference"
				>{{ item.referenceCode || 'គ្មានពត៏មាន' }}
				</div>
				<v-spacer/>
				<v-icon
					v-if="item.parentCode"
					v-tooltip:top="'គ្រឿងខ្វះ'"
					icon="mdi-progress-star"
					color="orange-darken-1"
				/>
			</div>
			<div
				class="text-caption d-flex flex-row align-center"
			>
				<template v-if="item.grade">
					<pre>{{ $t('grade') }}:</pre>
					<v-chip
						density="comfortable"
						size="small"
						:color="gradeMap[item.grade]?.color"
						class="font-weight-bold"
					>{{ item.grade }}
					</v-chip>
				</template>
				<template v-if="item.size">
					<pre>,{{ $t('size') }}៖</pre>
					<div>
						{{ item.size }}
					</div>
				</template>
				<div v-if="showMaterial">
					<UtilMaterialView
						size="small"
						v-if="item.materialCode"
						:code="item.materialCode"
						:level="item.netLevel"
					/>
				</div>
			</div>
			<div
				v-if="!hideWeight"
				class="d-flex flex-row align-center"
			>
				<template v-if="showWeightType == 'init' || showWeightType == 'both'">
					<pre class="text-caption">{{ $t('weightInit') }}:</pre>

					<b>{{ item?.weightInit }}</b> <b v-if="item.initWeight">{{
						formatNum(item.initWeight)
					}}</b>
				</template>
				<template v-if="showWeightType == 'update' || showWeightType == 'both'">
					<pre
						class="text-caption"
						v-if="item.updatedWeight"
					>,{{ $t('weightLatest') }}:</pre>

					<b v-if="item.updatedWeight">{{
							formatNum(item.updatedWeight)
						}}</b>
				</template>
			</div>
			<LogicJewelryCategory
				v-if="item.jewelryCategoryId && showCategory"
				:id="item.jewelryCategoryId"
				#="{description}"
			>
				<div class="text-caption text-primary">{{ description }}</div>
			</LogicJewelryCategory>
		</div>
	</v-card>
</template>

<style scoped>

</style>