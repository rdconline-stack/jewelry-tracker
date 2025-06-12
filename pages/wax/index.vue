<script
	lang="ts"
	setup
>

import type {Icon} from "~/components/Util/User/SelectIcon.vue";

const dialog = ref(false);
const selectedIcon = ref<Icon[]>([])
</script>
<template>
	
	<v-btn @click="dialog=true">icon</v-btn>
	<div>{{ selectedIcon }}</div>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<UtilUserSelectIcon
			strategy="single"
			@close="dialog=false"
			@select="icon => {
				selectedIcon=icon
				dialog =false
			}"
		/>
	</v-dialog>
	<PrintJeweryLabel/>
</template>