<script
	setup
	lang="ts"
>
const emit = defineEmits<{
	(e: 'close'): void;
}>();
withDefaults(defineProps<{
	title: string,
	icon: string,
	className?: string,
	classHeader?: string,
}>(), {
	title: $t('setTitle'),
	icon: 'focus-field-vertical',
	className: 'pa-1'
})
</script>

<template>
	<v-card>
		<v-card-title
			class="text-body-2 d-flex flex-row align-center ga-2"
			:class="classHeader"
		>
			<v-icon :icon="`mdi-${icon}`"/>
			<h4>{{ title }}!</h4>
			<v-spacer/>
			<slot name="header"></slot>
		</v-card-title>
		<v-divider/>
		<v-card-text :class="className">
			<slot></slot>
		</v-card-text>
		<v-divider/>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close')"
			/>
			<v-spacer/>
			<slot name="submit"></slot>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>