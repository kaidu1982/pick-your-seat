<template>
    <div class="background-glass" @click.stop>
        <img :class="{ show: show }" :src="svgPath" @click="closeCardLayer()" />
    </div>
</template>

<script lang="ts" setup>
import type { Card } from '@/components/types';
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useSceneStore } from '@/stores/scene';
import { playSound } from '@/audio';

const sceneStore = useSceneStore();

const { closeCardLayer } = sceneStore;

const sound = new Audio('./sound/card-slide-left.wav');

const props = defineProps<{
    card: Card;
}>();

const show = ref(false);
let showTimer: number;
onMounted(() => {
    showTimer = window.setTimeout(() => {
        show.value = true;
        void playSound(sound);
    }, 100);
});

onUnmounted(() => {
    window.clearTimeout(showTimer);
    sound.pause();
});

const svgPath = computed(() => `./card/${props.card}.svg`);
</script>

<style lang="scss" scoped>
.background-glass {
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    z-index: 19900;
    position: absolute;
    width: 100%;
    height: 100%;
    padding: 40px;
    background: RGBA(0, 0, 0, 0.25);

    img {
        position: fixed;
        transform: translateY(120%);
        transition: transform ease 0.3s;
        z-index: 1000;
        width: fit-content;
        height: fit-content;
        cursor: pointer;
    }

    img.show {
        transform: translateY(0);
    }
}
</style>
