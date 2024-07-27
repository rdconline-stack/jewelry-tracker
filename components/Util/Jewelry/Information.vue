<script setup lang="ts">
interface Props {
    item: any;
    width?: number;
    elevation?: number;
    showMaterial?: boolean;
    dialogImage?: boolean;
	hideWeight?: boolean;
	
}
withDefaults(defineProps<Props>(),{
    showMaterial: true,
    dialogImage: false,
	hideWeight: false
})
</script>

<template>
    <v-card
        :width="width || 200"
        :elevation="elevation || 2"
        class="text-body-2 d-flex flex-row align-start ga-2 justify-start pa-1"
    >
        <div>
            <UtilImage
                :width="90"
                :height="73"
                :dialog="dialogImage"
                :src="item.avatarUrl"
            />
        </div>
        <div class="d-flex flex-column align-start ga-1 flex-fill">
            <div class="font-weight-bold text-indigo">{{ item.jewelryCode || item.code }} </div>
            <div v-if="item.grade || item.size">{{ $t('grade') }} &{{$t('size')}}៖<strong>{{ item.grade }}-{{ item.size }}</strong></div>
            <div v-if="!hideWeight">{{ $t('weightInit') }}៖ <b>{{ item?.weightInit }}</b> <b v-if="item.initWeight">{{item.initWeight}}</b></div>
            <div v-if="showMaterial">
                <UtilMaterialView
                    size="small"
                    v-if="item.materialCode"
                    :code="item.materialCode"
                    :level="item.netLevel"
                />
            </div>
        </div>
    </v-card>
</template>

<style scoped>

</style>