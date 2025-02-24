<script
	setup
	lang="ts"
>
interface Props {
	item: any;
	width?: number;
	elevation?: number;
	showMaterial?: boolean;
	dialogImage?: boolean;
	hideWeight?: boolean;
	imageWidth?: number;
	imageHeight?: number;
	customImage?: boolean;
}

withDefaults(defineProps<Props>(), {
	showMaterial: true,
	dialogImage: false,
	hideWeight: false,
	width: 200,
	elevation: 2,
	imageWidth: 90,
	imageHeight: 73,
	customImage: false,
})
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
				:src="item.avatarUrl "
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
				<div class="font-weight-bold text-indigo">{{ item.jewelryCode || item.code }}</div>
				<v-spacer/>
				<v-icon
					v-if="item.parentCode"
					v-tooltip:top="'គ្រឿងខ្វះ'"
					icon="mdi-progress-star"
					color="orange-darken-1"
				/>
			</div>
			<div
				v-if="item.grade || item.size"
				class="text-caption"
			>{{ $t('grade') }} &{{ $t('size') }}៖<strong>{{ item.grade }}-{{
					item.size
				}}</strong></div>
			<div v-if="!hideWeight">{{ $t('weightInit') }}៖ <b>{{ item?.weightInit }}</b> <b v-if="item.initWeight">{{
					item.initWeight
				}}</b>
			</div>
			<div v-if="showMaterial">
				<UtilMaterialView
					size="small"
					v-if="item.materialCode"
					:code="item.materialCode"
					:level="item.netLevel"
				/>
			</div>
		</div>
	</v-card>
</template>

<style scoped>

</style>