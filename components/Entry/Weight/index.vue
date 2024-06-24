<script setup lang="ts">
interface Props {
    init?: number;
    complement?: number;
    spare?: number;
    jeweller?: number;
    update?: number;
    added?: number;
    remaining?: number;
    isBalance?: boolean;
    hideBalance?: boolean;
	width?: number;
}

withDefaults(defineProps<Props>(), {
    hideBalance: false,
	width: 260
});
</script>

<template>
    <v-card :width="width" height="70" elevation="3" class="text-body-2">
        <v-row align="center" class="ma-0 pa-0" dense>
            <v-col>
                <div>{{ $t('init') }}៖ <b>{{ init }}</b> <b v-if="complement">(<span v-if="complement > 0">+</span> {{complement}})</b></div>
                <div>{{ $t('spare') }}៖ <span class="text-error">{{ spare }}</span></div>
                <div>{{ $t('jeweller') }}៖ {{ jeweller }}</div>
            </v-col>
            <v-col class="d-flex flex-column text-left">
                <div v-if="added != null">{{ $t('add') }}៖ <span>{{ added.toFixed(1) }}</span></div>
                <div v-if="remaining != null">{{ $t('remain') }}៖ <span>{{ remaining.toFixed(1) }}</span></div>
                <div v-if="!hideBalance">{{ $t('update') }}៖ <b v-if="update">{{ update.toFixed(1)  }}</b> <b v-else>?</b></div>
                <div v-if="isBalance && update">{{ $t('balance') }}៖
                    <b
                        :class="update-init < 0 ? 'text-error' : 'text-indigo'"
                    >{{ update - jeweller }}</b>
                </div>
            </v-col>
        </v-row>
    </v-card>
</template>

<style scoped>

</style>