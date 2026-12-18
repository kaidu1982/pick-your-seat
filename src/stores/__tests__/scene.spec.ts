import { createPinia } from 'pinia';
import { afterEach, expect, it, vi } from 'vitest';
import { EVENT_CARD, MemberStep, NAMES, SceneStep } from '@/components/types';
import { useSceneStore } from '../scene';

afterEach(() => {
    vi.restoreAllMocks();
});

it('빈자리 중 마지막 자리를 뽑으면 중앙 좌석 카드가 나오고 확인 후 다음 멤버를 받는다', () => {
    const scene = useSceneStore(createPinia());
    vi.spyOn(Math, 'random').mockReturnValue(0.99);

    scene.selectPlayerNameOrNull('aiden');
    scene.updatePlayerStep(MemberStep.Finding);
    scene.randomChoiceIndex();
    scene.seatDown();
    expect(scene.seats[12]).toBe('aiden');
    expect(scene.cardOrNull).toBe(EVENT_CARD.CENTER);
    expect(scene.playerStep).toBe(MemberStep.Found);

    scene.closeCardLayer();
    expect(scene.cardOrNull).toBeNull();
    scene.confirmAndNext();
    expect(scene.currentPlayerNameOrNull).toBeNull();
    expect(scene.playerStep).toBe(MemberStep.Ready);
    scene.randomChoiceIndex();
    expect(scene.goingSeatIndex).toBe(11);
});

it('13명에게 서로 다른 자리를 배정하고 게임을 다시 시작하면 모든 좌석이 비워진다', () => {
    const scene = useSceneStore(createPinia());
    scene.nextSceneStep();
    expect(scene.sceneStep).toBe(SceneStep.Office);
    expect(scene.seats).toHaveLength(13);

    for (const name of NAMES) {
        expect(scene.seatsFull).toBe(false);
        scene.selectPlayerNameOrNull(name);
        scene.updatePlayerStep(MemberStep.Finding);
        scene.randomChoiceIndex();
        expect(scene.seats[scene.goingSeatIndex]).toBeNull();
        scene.seatDown();
        expect(scene.cardOrNull).not.toBeNull();
        scene.closeCardLayer();
        scene.confirmAndNext();
    }

    expect(scene.seatsFull).toBe(true);
    expect([...scene.seats].sort()).toEqual(NAMES);
    scene.reset();
    expect(scene.sceneStep).toBe(SceneStep.Intro);
    expect(scene.goingSeatIndex).toBe(-1);
    expect(scene.currentPlayerNameOrNull).toBeNull();
    expect(scene.seatsFull).toBe(false);
    expect(scene.seats).toEqual(Array(13).fill(null));
});
