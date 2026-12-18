<template>
    <div class="area">
        <div class="office">
            <SeatsNLoads ref="seatPlan" />
            <MemberWrapper />
        </div>
        <CardLayer v-if="cardOrNull !== null" :card="cardOrNull" />
        <FinishModal
            v-else-if="seatsFull && currentPlayerNameOrNull === null"
            @save-image="seatPlan?.saveImage()"
        />
    </div>
</template>
<script setup lang="ts">
import { onUnmounted, useTemplateRef, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { playSound } from '@/audio';
import { MemberStep } from '@/components/types';
import { useSceneStore } from '@/stores/scene';
import MemberWrapper from '@/components/MemberWrapper.vue';
import SeatsNLoads from '@/components/SeatsNLoads.vue';
import CardLayer from '@/components/CardLayer.vue';
import FinishModal from '@/components/FinishModal.vue';

const seatPlan = useTemplateRef('seatPlan');
const { cardOrNull, seatsFull, currentPlayerNameOrNull, playerStep } = storeToRefs(useSceneStore());

const music = new Audio('./sound/playing-in-color.mp3');
watch(playerStep, (step) => {
    if (step === MemberStep.Finding) {
        music.currentTime = 0;
        void playSound(music);
    } else {
        music.pause();
    }
});
onUnmounted(() => music.pause());
</script>
<style lang="scss" scoped>
.area {
    width: 100vw;
    height: 100vh;
    background: #e8cb8b;
    .office {
        overflow: auto;
        background: #e8cb8b;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: fit-content;
        padding: 25px;
        display: flex;
        flex-direction: row;
    }
}
</style>
