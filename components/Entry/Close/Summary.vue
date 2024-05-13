<script setup lang="ts">
interface Props {
	detail?: any;
}

const props = defineProps<Props>();
const submitData = inject<any>('submitData');
const uploadedImage = (event: any) => {
	if (event) {
		submitData.value.photoUrl = event;
	}
}
</script>

<template>
	<div class="d-flex flex-row align-center pa-2 ga-2 h-auto" v-if="detail">
		<div>
			<UtilPhotos
                v-if="detail.photoUrls"
				:width="200"
				:height="160"
				:src="detail.photoUrls.split(';')"
			/>
		</div>
		<div class="d-flex flex-column ">
			<div class="text-body-2 font-weight-bold">
				{{ detail.entryNumber }}
				<LabelCategory
					:id="detail.categoryId"
					size="small"
				/>
			</div>
			<UtilMaterialView
				v-if="detail.materialCode"
				:code="detail.materialCode"
				:level="detail.netLevel"
			/>
			<UtilUser
				:last-name="detail.createdByProfile.firstname"
				:first-name="detail.createdByProfile.lastname"
				:avatar-url="detail.createdByProfile.coverbackground"
			/>
			<UtilDateView
				class="text-caption"
				:date="detail.createdAt"
				format="DD/MM/YYYY hh:mm"
				:show-day="true"
			/>
		</div>
		<div class="d-flex ga-2 flex-column">

			<EntryWeight
				:init="detail.weightInit"
				:spare="detail.weightSpare"
				:added="detail.weightAdded"
				:jeweller="detail.weightJeweller"
				:remaining="detail.weightRemaining"
				:update="detail.weightUpdate"
				:is-balance="true"
			/>
			<v-textarea
				rows="2"
				density="compact"
				:label="$t('note')"
				variant="outlined"
				hide-details
				v-model="submitData.note.description"
			></v-textarea>
		</div>
		<UtilViewUpload
			:width="200"
			:height="160"
			:crop="true"
			@uploaded="uploadedImage"
		/>

	</div>
</template>

<style scoped>

</style>