<script setup lang="ts">
import IntroScene from '@/scene/IntroScene.vue';
import OfficeScene from '@/scene/OfficeScene.vue';
import { useSceneStore } from '@/stores/scene';
import { storeToRefs } from 'pinia';
import { SceneStep } from '@/components/types';

const { sceneStep } = storeToRefs(useSceneStore());
</script>

<template>
    <div id="main">
        <IntroScene v-if="SceneStep.Intro === sceneStep" />
        <OfficeScene v-else-if="SceneStep.Office === sceneStep" />
    </div>
</template>

<style scoped>
#main {
    width: 100vw;
    height: 100vh;
}
</style>
