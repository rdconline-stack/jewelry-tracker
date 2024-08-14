<script setup lang="ts">


const handleError = () => clearError({redirect: '/'})
</script>

<template>
	<div class="h-screen d-flex flex-row align-center justify-center">
		<v-empty-state
			image="/avatar_ring.jpg"
			size="250"
			text-width="250"
			@click:action="handleError"
		>
			<template v-slot:media>
				<v-img class="mb-8"></v-img>
			</template>
			
			<template v-slot:title>
				<div class="text-h6 text-high-emphasis">Page not found</div>
			</template>
			
			<template #actions="{props}">
				<v-btn
					v-bind="props"
				       variant="tonal" class="font-weight-bold"
				       append-icon="mdi-home"
				>{{ $t('backHome') }}
				</v-btn>
			</template>
		</v-empty-state>
	</div>
</template>
