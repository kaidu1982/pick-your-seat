# pick-your-seat

> [!NOTE]
> 이 저장소는 구 버전입니다. 새로운 3D 버전은 [https://jennifersoft.github.io/pick-your-seat/](https://jennifersoft.github.io/pick-your-seat/)에서 퍼블리싱되고 있습니다.

제니퍼소프트 3층 R&D의 13명에게 중복 없이 자리를 배정하는 [자리 뽑기 게임](https://kaidu1982.github.io/pick-your-seat/)입니다. 추첨이 끝나면 좌석표를 PNG로 저장할 수 있습니다.

## 로컬 실행

Node.js 26과 npm 11을 사용합니다. nvm을 사용한다면 프로젝트 루트에서 `nvm install`로 `.nvmrc`에 지정된 버전을 선택합니다.

```sh
npm ci
npm run dev
```

Vite가 출력한 주소에서 `/pick-your-seat/` 경로를 엽니다.

## 검증과 배포

처음 실행하거나 Playwright 버전을 올렸을 때 Chromium을 설치합니다.

```sh
npx playwright install --only-shell chromium
npm run check
```

`npm run check`는 ESLint, 타입 검사, Vitest 단위 테스트, 배포용 빌드, Chromium 테스트를 순서대로 실행합니다. 브라우저 테스트는 13명의 좌석 배정, 카드 확인, PNG 저장, 재시작을 검증합니다.

- 단위 테스트만 실행하려면 `npm test`를 사용합니다.
- 배포 결과를 미리 보려면 `npm run build` 후 `npm run preview`를 실행합니다.
- GitHub Actions는 `main` 대상 PR에서 검증을 실행합니다. `main`에 푸시하거나 해당 브랜치에서 워크플로를 수동으로 실행하면 검증을 통과한 `dist/`를 GitHub Pages에 배포합니다.

## 사용된 음악

- [자리 이동 시 배경음악](https://pixabay.com/ko/music/search/%ec%96%b4%eb%a6%b0%ec%9d%b4%eb%93%a4/)
- [게임 종료](https://freesound.org/people/dersuperanton/sounds/435877/)
- [카드 등장](https://freesound.org/people/el_boss/sounds/571574/)
