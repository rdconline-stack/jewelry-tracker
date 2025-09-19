<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	readonly?: boolean;
}>(), {
	readonly: false,
})
const form = defineModel('form', {
	default: null
});
const payload = defineModel({
	default: {
		id: null,
		avatarUrl: null,
		shapeId: null,
		typeId: null,
		code: null,
		color: null,
		colorCode: null,
		description: null,
		priceAsQuantity: null,
		priceAsWeight: null,
		length: null,
		width: null,
		depth: null,
		isExistLength: true
	}
});


</script>

<template>
	<v-form ref="form">
		<div class="d-flex flex-column ga-2 pa-2">
			<div class="d-flex flex-row align-center justify-space-between">
				<pre>រូបស្តុក</pre>
				<UtilViewUpload
					v-if="!readonly"
					:width="140"
					:height="140"
					:crop="true"
					:init-view="useImageUrl(payload.avatarUrl)"
					:avatar-crop="true"
					@uploaded="args => {
                        payload.avatarUrl = args
                    }"
				/>
				<UtilImgWithHover
					v-else
					:src="payload.avatarUrl"
					:width="140"
					:height="140"
				/>
			</div>
			<div>
				<v-text-field
					:readonly
					:label="$t('code')"
					:rules="[
						v=> !!v || $t('needInput')
					]"
					v-model="payload.code"
				></v-text-field>
			</div>
			<div class="d-flex flex-row ga-1">
				<InventoryStoneUtilTypeSelect
					:readonly
					:hide-details="false"
					:rq="true"
					v-model="payload.typeId"
				/>
				<div>
					<InventoryStoneUtilShapeSelect
						:readonly
						:hide-details="false"
						:rq="true"
						item-value="id"
						v-model="payload.shapeId"
						@update:model-value="()=>{
							payload.width = null
							payload.depth = null
						}"
					/>
				</div>
			</div>
			<div>
				<InventoryStoneUtilColorSelect
					:readonly
					:hide-details="false"
					:rq="true"
					v-model="payload.color"
				/>
			</div>
			<div class="d-flex flex-row ga-2">
				<div>
					<InventoryStoneUtilMainLength
						:readonly
						:hide-details="false"
						:rq="true"
						v-model:found="payload.isExistLength"
						v-model="payload.length"
					/>
				</div>
				<LogicStoneByShapeName
					v-if="payload.shapeId"
					:id="payload.shapeId"
					#="{shape}"
				>
					<div>
						<v-text-field
							:readonly
							:disabled="shape.isWidthEqual"
							width="120"
							label="ទទឹង"
							type="number"
							hide-spin-buttons
							:rules="[
									v => !!v || $t('needInput'),
									v => /^-?\d+(\.\d+)?$/.test(v) || $t('specificSign')
								]"
							v-model="payload.width"
						></v-text-field>
					</div>
					<div>
						<v-text-field
							:readonly
							:disabled="shape.isWidthEqual"
							width="120"
							label="កំពស់"
							type="number"
							hide-spin-buttons
							:rules="[
									v => !!v || $t('needInput'),
									v => /^-?\d+(\.\d+)?$/.test(v) || $t('specificSign')
								]"
							v-model="payload.depth"
						></v-text-field>
					</div>
				</LogicStoneByShapeName>
			</div>
			<div>
				<v-textarea
					:readonly
					:label="$t('description')"
					rows="2"
					hide-details
					v-model="payload.description"
				></v-textarea>
			</div>
		</div>
	</v-form>
</template>

<style scoped>

</style>