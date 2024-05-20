<script setup lang="ts">
interface Props {
    staffs: number[],
    variant?: 'tonal' | 'elevated'
}

defineProps<Props>();
const staffMap = useState<any>('staffMap');
</script>

<template>
    <v-card
        label
        elevation="5"
        :variant="variant || 'elevated'"
    >
        <LogicStaffList :ids="staffs" v-slot="{staffList}">
            <div class="d-flex flex-row align-center ma-1 ga-2">
                <div v-if="staffList.length > 1">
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
                                <template v-for="(staff, index) in staffList">
                                    <v-divider v-if="index >=1"></v-divider>
                                    <div class="d-flex flex-row align-center ma-1 ga-2">
                                        <v-avatar size="50">
                                            <UtilImage
                                                size="50"
                                                :src="staff?.avatarUrl || ''"
                                            >
                                            </UtilImage>
                                        </v-avatar>
                                        <v-sheet width="180" class="text-end text-caption font-weight-bold">
                                            {{ staff?.name || $t('undefined') }}
                                            <strong>{{
                                                    `${staff?.nickname ? '(' + staff.nickname + ')' : ''}`
                                                }}</strong>
                                            <div class="text-caption">
                                                <v-chip
                                                    size="x-small"
                                                    variant="tonal"
                                                >{{ staff?.flag }}
                                                </v-chip>
                                                {{
                                                    `${staff?.groupCode ? '(' + staff.groupCode + ')' : ''}`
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
                        :src="staffList[0]?.avatarUrl || ''"
                    >
                    </UtilImage>
                </v-avatar>

                <v-sheet width="140" class="text-end text-caption font-weight-bold">
                    {{ staffList[0]?.name || $t('undefined') }}
                    <strong>{{
                            `${staffList[0]?.nickname ? '(' + staffList[0].nickname + ')' : ''}`
                        }}</strong>
                    <div class="text-caption">
                        <v-chip
                            size="x-small"
                            variant="tonal"
                        >{{ staffList[0]?.flag }}
                        </v-chip>
                        {{ `${staffList[0]?.groupCode ? '(' + staffList[0].groupCode + ')' : ''}` }}
                    </div>
                </v-sheet>

            </div>
        </LogicStaffList>
    </v-card>
</template>

<style scoped>

</style>