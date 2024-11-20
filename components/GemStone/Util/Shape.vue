<script
	setup
	lang="ts"
>
const shapes = useState<any[]>('stoneShape');
const emit = defineEmits<{
	(e: 'selected', shapeId: any): void
}>()
</script>

<template>
	<v-card
		max-width="900"
		class="pa-2"
	>
		<v-row
			dense
		>
			<v-col
				cols="3"
				v-for="shape in shapes"
			>
				<v-card
					border
					@click="emit('selected', shape)"
				>
					<v-row
						dense
					>
						<v-col
							cols="4"
							class="pa-1"
						>
							<UtilImage
								:border="false"
								border
								:src="shape.avatarUrl"
								cover
							/>
						</v-col>
						<v-col
							cols="8"
						>
							<span class="text-uppercase font-weight-thin">{{ shape.shapeName }}</span>
						</v-col>
					</v-row>
				</v-card>
			
			</v-col>
		</v-row>
	</v-card>
</template>

<style scoped>

</style>