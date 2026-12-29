<template>
    <div class="intro">
        <header class="version-banner" aria-label="새 버전 안내">
            <span class="badge">구 버전</span>
            <p class="banner-text">
                이 게임은 구 버전입니다. 새로운 3D 버전을 이용해 보세요.
            </p>
            <a class="banner-link" :href="NEW_VERSION_URL">
                새 3D 버전으로 이동
                <span aria-hidden="true">→</span>
            </a>
        </header>

        <div class="contents">
            <div class="message">
                <div>3층 R&D에 오신것을 환영합니다.</div>
                <div>자리 뽑기를 할 시간이 되었군요.</div>
                <div>이번엔 어떤 자리에 앉게 될까요?</div>
            </div>

            <div class="round-button" @click="start">
                시작하기
            </div>
        </div>
        <img
            src="/etc/flower.svg"
            alt=""
            style="position: absolute; bottom: 10%; left: 150px;"
        />
        <img src="/etc/lego.svg" alt="" style="position: absolute; top: 8%; left: 350px;" />
        <img src="/etc/lamp.svg" alt="" style="position: absolute; top: 40%; right: 50px;" />
        <img
            src="/etc/keyboard.svg"
            alt=""
            style="position: absolute; bottom: 10%; left: 55%;"
        />
    </div>
</template>
<script setup lang="ts">
import { useSceneStore } from '@/stores/scene';

const NEW_VERSION_URL = 'https://jennifersoft.github.io/pick-your-seat/';

const sceneStore = useSceneStore();
const { nextSceneStep } = sceneStore;

const start = () => {
    nextSceneStep();
};
</script>
<style lang="scss" scoped>
.intro {
    background: #000000;
    width: 100%;
    height: 100%;
    position: relative;

    > img {
        pointer-events: none;
    }

    > .version-banner {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 10;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px 14px;
        padding: 12px 20px;
        background: rgba(20, 20, 22, 0.94);
        border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(8px);
        text-align: center;

        .badge {
            display: inline-flex;
            align-items: center;
            padding: 2px 8px;
            border-radius: 999px;
            background: rgba(255, 212, 102, 0.15);
            border: 1px solid rgba(255, 212, 102, 0.35);
            color: #ffd466;
            font-size: 12px;
            font-weight: 700;
            line-height: 1.4;
            white-space: nowrap;
        }

        .banner-text {
            color: #f4f4f5;
            font-size: 14px;
            font-weight: 500;
            line-height: 1.5;
        }

        .banner-link {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            min-block-size: 32px;
            padding: 5px 14px;
            border: 1px solid transparent;
            border-radius: 999px;
            background: #ffd466;
            color: #141416;
            font-size: 13px;
            font-weight: 700;
            line-height: 1.4;
            text-decoration: none;
            white-space: nowrap;
            transition: background-color 0.15s ease;

            &:hover {
                background: #ffe18c;
            }

            &:focus-visible {
                outline: 2px solid #ffffff;
                outline-offset: 2px;
            }

            @media (pointer: coarse) {
                min-block-size: 40px;
                padding: 8px 16px;
            }
        }
    }

    > .contents {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);

        .message {
            display: flex;
            flex-direction: column;
            align-items: center;
            div {
                font-weight: 500;
                font-size: 18px;
                color: #ffffff;
                width: fit-content;
            }
            margin-bottom: 56px;
        }

        .round-button {
            cursor: pointer;
            margin-top: 12px;
            width: 380px;
            height: 64px;
            border-radius: 48px;
            border: 2px solid #ffffff;
            align-items: center;
            display: flex;
            justify-content: center;
            color: #ffffff;
            font-size: 22px;
            text-align: center;
        }
    }
}
</style>
