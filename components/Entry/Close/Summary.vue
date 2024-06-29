<script setup lang="ts">
interface Props {
	detail?: any;
}

defineProps<Props>();
const submitData = inject<any>('submitData');
const uploadedImage = (event: any) => {
	if (event) {
		submitData.value.photoUrl = event;
	}
}
</script>

<template>
	<div class="d-flex flex-row align-center px-2 ga-5 h-auto" v-if="detail">
		<div>
			<UtilPhotos
				:width="200"
				:height="160"
				:src="detail.photoUrls.split(';')"
			/>
		</div>
		<v-sheet class="d-flex flex-column " width="300">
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
		</v-sheet>
        <EntryWeight
            v-bind="detail"
        />
		<v-sheet width="300">
            <v-textarea
                rows="4"
                density="compact"
                :label="$t('note')"
                variant="outlined"
                hide-details
                v-model="submitData.note.description"
            ></v-textarea>
		</v-sheet>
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