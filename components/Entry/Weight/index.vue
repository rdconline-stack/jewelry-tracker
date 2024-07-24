<script setup lang="ts">
import {colorWarn} from "~/types/util";

interface Props {
    weightInit?: number;
    weightComplement?: number;
    weightSpare?: number;
    weightJeweller?: number;
    weightUpdate?: number;
    weightAdded?: number;
    weightRemaining?: number;
    weightLoss?: number;
    weightLossNet?: number;
    weightLossEstimate?: number;
    isBalance?: boolean;
    hideBalance?: boolean;
	width?: number;
}

const props = withDefaults(defineProps<Props>(), {
    hideBalance: false,
	width: 350
});
const color = computed(() => {
    const net = props.weightLoss / props.weightInit * 100;
    return props.weightUpdate ? colorWarn(net): 'info'
});
const colorEstimate = computed(() => {
    const net = props.weightLossEstimate / props.weightInit * 100;
    return props.weightUpdate ? colorWarn(net): 'info'
});
</script>

<template>
    <v-card :width="width" min-height="70" elevation="3" class="text-body-2">
        <v-row align="center" class="ma-0 pa-0" dense>
            <v-col>
                <div>💍{{ $t('init') }}៖ <b>{{ weightInit }}</b> <b v-if="weightComplement">(<span v-if="weightComplement > 0">+</span> {{weightComplement}})</b></div>
                <div>💍{{ $t('spare') }}៖ <span class="text-error">{{ weightSpare }}</span></div>
                <div>👷{{ $t('jeweller') }}៖ {{ weightJeweller }}</div>
            </v-col>
            <v-col class="d-flex flex-column text-left">
                <div v-if="weightAdded != null">✢ {{ $t('add') }}៖ <span>{{ weightAdded.toFixed(1) }}</span></div>
                <div v-if="weightRemaining != null">🔸{{ $t('remnant') }}៖ <span>{{ weightRemaining.toFixed(1) }}</span></div>
                <div v-if="!hideBalance">💍{{ $t('update') }}៖ <b v-if="weightUpdate">{{ weightUpdate.toFixed(1)  }}</b> <b v-else>?</b></div>
                <div v-if="isBalance && weightUpdate">{{ $t('balance') }}៖
                    <b
                        :class="weightLoss > 0 ? 'text-error' : 'text-indigo'"
                    >{{ weightLoss }}</b>
                </div>
            </v-col>
        </v-row>
        <v-divider></v-divider>
        <div>
            <v-alert
                border="start"
                :border-color="color"
                :color="color"
                density="compact"
                variant="tonal"
            >
                <div
                    class="d-flex justify-space-between"
                >
                    <span>{{weightUpdate ? (weightLoss ?? 0) >= 0 ? $t('loss') : $t('over') : ''}} {{weightLossEstimate ? $t('estimate') : ''}}</span>
                    <b v-if="weightUpdate && !weightLossEstimate">
                        {{Math.abs(weightLoss ?? 0).toFixed(1)}}
                        &nbsp;≈&nbsp;{{ useUtil().percentage(weightLossNet, 2, true) }}
                    </b>
                    <b
                        v-else-if="weightUpdate && weightLossEstimate"
                        :class="weightLossEstimate > 0 ? 'text-error' : 'text-indigo'"
                    >
                        {{Math.abs(weightLossEstimate ?? 0).toFixed(1)}}
                        &nbsp;≈&nbsp;{{ useUtil().percentage(useUtil().getNet(weightLossEstimate, weightInit)) }}
                    </b>
                </div>
            </v-alert>
        </div>
    </v-card>
</template>

<style scoped>

</style>