<script setup lang="ts">
interface Props {
	entry?: any;
	complement?: any;
	parentItem?: any;
}

const props = defineProps<Props>();
const emit = defineEmits(['updated', 'close']);
const submitData = ref({
	photoUrls: null,
	description: null,
	loading: false,
	succeeded: false
})
const submitMergeToEntry = async () => {
	submitData.value.loading = true;
	const res = await useEntry().upsertComplement({
		entryId: <number>props.entry.id,
		jewelryId: <number>props.parentItem.jewelryId,
		childJewelryCode: props.complement.code,
		photoUrls: submitData.value.photoUrls,
		description: submitData.value.description
	});
	submitData.value.loading = false;
	if (res) {
		submitData.value.succeeded = true;
		emit('updated');
	}
}
</script>

<template>
	<v-card
		min-width="800"
	>
		<v-card-title class="text-body-1 d-flex align-center ga-2 font-weight-bold">
			<v-icon>mdi-merge</v-icon>
			<span>{{ $t('merge') }} ?</span>
		</v-card-title>
		<v-divider></v-divider>
		<v-row class="pa-2" align="center" align-content="center">
			<v-col>
				<v-card min-width="300" elevation="0" border>
					<v-card-title
						class="font-weight-bold text-body-2 text-center bg-warning d-flex justify-space-between">
						<span>{{ $t('jewelry') + $t('add') }}</span>
						<v-icon
							icon="mdi-alert-octagram"
						/>
					</v-card-title>
					<v-divider></v-divider>
					<div class="d-flex flex-row pa-2">
						<div class="d-flex flex-column flex-fill">
							<strong class="text-subtitle-1 text-warning">{{ (complement || {}).code }}</strong>
							<div class="text-body-2">&nbsp;{{ $t('weight') + $t('add') }}: <strong class="text-warning">{{
									(complement || {}).initWeight
								}}</strong></div>
						</div>
						<UtilImage
							:src="(complement || {}).avatarUrl"
							:width="100"
							:height="100"
							:dialog="true"
						/>
					</div>
				</v-card>
			</v-col>
			<v-col class="px-5 text-body-2 text-indigo" align="center">
				<div>{{ $t('progress') }} {{ $t('merge') }}</div>
				<div>=============></div>
			</v-col>
			<v-col>
				<v-card elevation="5" min-width="350">
					<v-card-title class="bg-indigo d-flex justify-space-between align-center text-body-2">
						{{ $t('jewelryAfterUpdate') }}
						<v-icon icon="mdi-check-decagram"/>
					</v-card-title>
					<div class="d-flex flex-row pa-2">
						<div class="d-flex flex-column ga-1 flex-fill">
							<div class="text-subtitle-1 font-weight-bold text-indigo">{{
									(parentItem || {}).jewelryCode
								}}
							</div>
							<div class="text-body-2 d-flex align-center">
								{{ $t('weightUpdate') }}: {{ (parentItem || {}).weightInit }}&nbsp; + &nbsp; <span
								class="text-warning font-weight-bold">{{ ((entry?.weightComplement || 0) + complement?.initWeight) }}</span>&nbsp;
								=>
								<span class="font-weight-bold text-indigo"> &nbsp;{{
										(parentItem || {}).weightInit + (complement || {}).initWeight
									}}</span>
							</div>
							<div class="text-body-2"><span>{{ $t('entryUpdate') }}: </span>
								<span>{{ entry?.weightInit }}</span> + <span
									class="font-weight-bold text-warning">{{ complement?.initWeight }}</span>
								<strong> => {{ entry?.weightInit + complement?.initWeight }}</strong>
							</div>
						</div>
						<UtilImage
							:src="(parentItem || {}).avatarUrl"
							:width="100"
							:height="100"
							:dialog="true"
						/>
					</div>
				</v-card>
			</v-col>
		</v-row>
		<v-divider/>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close')"
			/>
			<v-spacer></v-spacer>
			<v-dialog
				width="auto"

			>
				<template #activator="{props}">
					<v-btn
						:text="$t('next')"
						v-bind="props"
					/>
				</template>
				<template #default="{isActive}">
					<v-card width="350">
						<v-card-text class="pa-4 d-flex flex-column ga-4">
							<div class="text-body-2">{{$t('photo')}}(Optional)</div>
							<UtilViewUpload
								:width="320"
								:height="200"
								:crop="true"
								@uploaded="photoUrl => {
									submitData.photoUrls = photoUrl
								}"
							/>
							<v-textarea
								:label="$t('description')"
								rows="2"
								variant="outlined"
								hide-details
								v-model.lazy="submitData.description"
							/>
						</v-card-text>
						<v-divider />
						<v-card-actions>
							<v-btn
								class="py-5"
								block
								variant="flat"
								:disabled="submitData.loading"
								:loading="submitData.loading"
								:text="$t('merge')"
								@click.exact="submitMergeToEntry"
								v-if="!submitData.succeeded"
							></v-btn>
							<v-btn v-else variant="text" block @click="isActive.value = false">{{ $t('close') }}</v-btn>
						</v-card-actions>
					</v-card>
				</template>

			</v-dialog>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>