<template>
    <div class="member-action">
        <div class="header">{{ name }}</div>
        <template v-if="playerStep === MemberStep.Finding">
            <div class="container">
                <div class="messages">
                    <div>자리를 찾고 있습니다.</div>
                    <div>어디에 앉게 될까요?</div>
                </div>
                <RadarIcon />
                <template v-if="currentPlayerNameOrNull">
                    <PlayerCharacter
                        :width="130"
                        :height="240"
                        :name="currentPlayerNameOrNull"
                        :action="MEMBER_ACTION.HI1"
                        v-show="hi1Toggle"
                    />
                    <PlayerCharacter
                        :width="130"
                        :height="240"
                        :name="currentPlayerNameOrNull"
                        :action="MEMBER_ACTION.HI2"
                        v-show="!hi1Toggle"
                    />
                </template>
                
            </div>
        </template>
        <template v-else-if="playerStep === MemberStep.Found">
            <div class="container">
                <div class="messages">
                    <div>자리를 찾기가 완료 되었습니다.</div>
                    <div>위치를 확인하세요.</div>
                </div>
                <ConfirmIcon @click="confirmAndNext" :style="{ cursor: 'pointer' }" />
                <PlayerCharacter
                    v-if="currentPlayerNameOrNull"
                    :width="130"
                    :height="240"
                    :name="currentPlayerNameOrNull"
                    :action="MEMBER_ACTION.HI2"
                />
            </div>
        </template>
    </div>
</template>
<script setup lang="ts">
import PlayerCharacter from '@/components/PlayerCharacter.vue';
import ConfirmIcon from '@/components/icon/ConfirmIcon.vue';
import RadarIcon from '@/components/icon/RadarIcon.vue';
import { MEMBER_ACTION, MemberStep } from '@/components/types';
import { useSceneStore } from '@/stores/scene';
import { storeToRefs } from 'pinia';
import { computed, onMounted, onUnmounted, ref } from 'vue';

const sceneStore = useSceneStore();
const { confirmAndNext } = sceneStore;
const { currentPlayerNameOrNull, playerStep } = storeToRefs(sceneStore);

const hi1Toggle = ref(true);
let waveTimer: number;

onMounted(() => {
    waveTimer = window.setInterval(() => {
        hi1Toggle.value = !hi1Toggle.value;
    }, 300);
});

onUnmounted(() => {
    window.clearInterval(waveTimer);
});

const name = computed(() => {
    const playerName = currentPlayerNameOrNull.value;
    if (playerName) {
        return (
            playerName.charAt(0).toUpperCase() + playerName.slice(1)
        );
    }
    return '';
});

</script>

<style scoped>
.member-action {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 400px;
    height: 672px;
    background: #000000;

    border-radius: 20px;
    .header {
        border-radius: 20px 20px 0 0;
        background: #000000;
        width: 100%;
        margin-top: 64px;
        height: 36px;
        display: inline-flex;
        color: #ffffff;
        font-size: 24px;
        line-height: 36px;
        align-items: center;
        justify-content: center;
    }

    .container {
        margin: 10px auto auto auto;
        height: 490px;
        display: flex;
        flex-direction: column;
        align-items: center;
        .messages {
            margin-bottom: 24px;
            text-align: center;
            font-size: 18px;
            color: #ffffff;
        }
        .character {
            margin-top: 80px;
        }
    }
    
    
}
</style>
