<script setup lang="ts">
interface Props {
    staffs: number[],
    variant?: 'tonal' | 'elevated'
}

const props = defineProps<Props>();
const staffMap = useState<any>('staffMap');
watchEffect(() => {
    console.log(staffMap.value);
})
</script>

<template>
    <v-card
        label
        elevation="5"
        :variant="variant"
    >
        <div v-if="staffs && staffs.length > 0" class="d-flex flex-row align-center ma-1 ga-2">
            <div v-if="staffs.length > 1">
                <v-menu>
                    <template #activator="{props}">
                        <v-btn
                            variant="text"
                            size="small"
                            icon="mdi-arrow-down"
                            v-bind="props"
                        ></v-btn>
                    </template>
                    <template #default>
                        <v-list class="pa-0">
                            <template v-for="(staff, index) in staffs">
                                <v-divider v-if="index >=1"></v-divider>
                                <div class="d-flex flex-row align-center ma-1 ga-2">
                                    <v-avatar size="50">
                                        <UtilImage
                                            size="50"
                                            :src="staffMap[staff]?.avatarUrl || ''"
                                        >
                                        </UtilImage>
                                    </v-avatar>
                                    <v-sheet width="180" class="text-end text-caption font-weight-bold">
                                        {{ staffMap[staff]?.name || $t('undefined') }}
                                        <strong>{{
                                                `${staffMap[staff]?.nickname ? '(' + staffMap[staff].nickname + ')' : ''}`
                                            }}</strong>
                                        <div class="text-caption">
                                            <v-chip
                                                size="x-small"
                                                variant="tonal"
                                            >{{ staffMap[staff]?.flag }}
                                            </v-chip>
                                            {{
                                                `${staffMap[staff]?.groupCode ? '(' + staffMap[staff].groupCode + ')' : ''}`
                                            }}
                                        </div>
                                    </v-sheet>
                                </div>
                            </template>
                        </v-list>
                    </template>
                </v-menu>
            </div>
            <v-avatar size="38">
                <UtilImage
                    size="38"
                    :src="staffMap[staffs[0]]?.avatarUrl || ''"
                >
                </UtilImage>
            </v-avatar>
            
            <v-sheet width="140" class="text-end text-caption font-weight-bold">
                {{ staffMap[staffs[0]]?.name || $t('undefined') }}
                <strong>{{
                        `${staffMap[staffs[0]]?.nickname ? '(' + staffMap[staffs[0]].nickname + ')' : ''}`
                    }}</strong>
                <div class="text-caption">
                    <v-chip
                        size="x-small"
                        variant="tonal"
                    >{{ staffMap[staffs[0]]?.flag }}
                    </v-chip>
                    {{ `${staffMap[staffs[0]]?.groupCode ? '(' + staffMap[staffs[0]].groupCode + ')' : ''}` }}
                </div>
            </v-sheet>
          
        </div>
    </v-card>
</template>

<style scoped>

</style>