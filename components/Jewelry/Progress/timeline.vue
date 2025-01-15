<template >
	<v-container class="pa-2">
		<v-card
			class="mx-auto"
			max-width="700"
			elevation="0"
			border
		>
			<v-timeline
				side="end"
				align="start"
			>
				<template v-for="item in (timelines || [])">
					<v-timeline-item
						size="small"
						fill-dot
						:dot-color="iconMap[item.value]?.color || 'primary'"
						:icon="iconMap[item.value]?.icon || 'mdi-hexagram'"
					>
						<div class="d-flex flex-column">
							<div class="d-flex flex-row">
								<v-card
									class="text-caption font-weight-bold text-center align-center d-flex flex-column justify-center"
									border
									elevation="0"
									height="65"
									width="130"
								>
									<DateTime
										:item="item"
										state="createdAt"
									/>
								</v-card >
								&nbsp;
								<v-sheet
									class="flex-fill flex-grow-0 "
									:width="mobile ? 130 : 'auto'"
								>
									<strong class="text-body-2">{{ item.description }}</strong >
									<div class="text-caption">{{ item.taskNumber }}</div >
								</v-sheet >
							</div >
							<v-sheet height="5"></v-sheet >
							<div
								class="d-flex flex-row align-center"
								v-if="item.photos?.length > 0"
							>
								<template v-for="image in item.photos">
									<v-card
										width="70"
										height="70"
										elevation="0"
										border
									>
										<UtilImage
											:src="image"
											size="70"
											aspect-ratio="1"
										></UtilImage >
									</v-card >
									&nbsp;
								</template >
								<v-btn
									icon="mdi-unfold-more-vertical"
									variant="text"
									@click="onPreviewImage(item.photos)"
								></v-btn >
							</div >
						</div >
					</v-timeline-item >
				</template >
			</v-timeline >
			
			<div >
				<v-dialog
					v-model="dialog"
					width="auto"
					:fullscreen="mobile"
				>
					<v-card
						density="compact"
						:width="mobile ? $vuetify.display.width: 800"
					>
						<template v-if="mobile">
							<v-card-title >
								<v-spacer ></v-spacer >
								<v-btn
									variant="text"
									icon="mdi-window-close"
									@click="dialog=false"
								></v-btn >
							</v-card-title >
						</template >
						<v-divider ></v-divider >
						<v-carousel >
							<template v-for="preview in previewImages">
								<v-carousel-item
									:src="preview"
								
								></v-carousel-item >
							</template >
						</v-carousel >
					</v-card >
				</v-dialog >
			</div >
		</v-card >
	</v-container >
</template >

<script
	setup
	lang="ts"
>

import {useDisplay} from "vuetify";
import DateTime from "~/components/Entry/Util/DateTime.vue";

defineProps(['timelines']);
const {mobile} = useDisplay();
console.log(mobile.value)

const dialog = ref(false);
const iconMap = useIcon();
const previewImages: Ref<any[]> = ref([])
const onPreviewImage = (items: any[]) => {
	dialog.value = true;
	previewImages.value = items.map(it => useImageUrl(it, 0, 0));
}
</script >

<style scoped>

</style >
