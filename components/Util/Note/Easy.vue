<script
	setup
	lang="ts"
>

const prop = defineProps<{
	required?: boolean
}>()
const notes = defineModel('notes', {
	default: []
})
const triggerValue = ref()
const modelValue = defineModel({
	default: null
});
const update = () => {
	const t = triggerValue.value[0];
	if (t == 'other') {
		modelValue.value = null;
	} else
		modelValue.value = t;
}


</script>

<template>
	<v-list
		rounded
		border
		density="compact"
		class="ma-0 pa-0"
		lines="one"
		select-strategy="single-independent"
		v-model:selected="triggerValue"
		@update:selected="update"
	>
		<v-list-subheader class="border-b text-center d-flex justify-center ga-2">
			{{ $t('reason') }}
			<v-chip
				label
				size="small"
				v-if=" required && !modelValue"
				class="text-error font-weight-light"
			>({{ $t('needInput') }})
			</v-chip>
		</v-list-subheader>
		<v-list-item
			v-for="(n,i) in notes"
			class="border-b"
			:value="n"
		>
			<template #prepend>
				<span class="text-body-2">{{ n }}</span>
			</template>
			<template #append="{isActive}">
				<v-checkbox
					readonly
					density="compact"
					hide-details
					:model-value="isActive"
				></v-checkbox>
			</template>
		</v-list-item>
		<v-list-item
			value="other"
		>
			<template #prepend>
				<span class="text-body-2">ផ្សេងៗ</span>
			</template>
			<template #append="{isActive}">
				<v-checkbox
					readonly
					density="compact"
					hide-details
					:model-value="isActive"
				></v-checkbox>
			</template>
		</v-list-item>
	</v-list>
	<v-textarea
		v-if="triggerValue == 'other'"
		rows="2"
		v-model="modelValue"
		:rules="[
			v=> !!v ||  $t('needInput')
		]"
	></v-textarea>
</template>

<style scoped>

</style>