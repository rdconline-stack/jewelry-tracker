<script
	setup
	lang="ts"
>
defineProps<{
	jewelryCode: string;
	avatarUrl?: string;
	title: string;
	isAdd: boolean;
	icon: string;
}>();
const emit = defineEmits<{
	(e: 'close'): void,
}>()
</script >

<template >
	<v-banner
		:color="isAdd ? 'info': 'error'"
		:icon
		lines="one"
	>
		<template v-slot:text>
			{{ title }} <b >{{ jewelryCode }}</b >?
		</template >
		<template #prepend>
			<UtilImage
				v-if="avatarUrl"
				:src="avatarUrl"
			/>
		</template >
		<template v-slot:actions>
			<slot name="edit"></slot >
			<v-sheet width="10"/>
			<v-btn
				variant="text"
				@click="emit('close')"
			>
				{{ $t('cancel') }}
			</v-btn >
		</template >
	</v-banner >
</template >

<style scoped>

</style >