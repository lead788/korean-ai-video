# korean-ai-video — AI 영상 생성(텍스트·이미지 투 비디오) (AI video generation from text and images)

[![npm](https://img.shields.io/npm/v/korean-ai-video.svg)](https://www.npmjs.com/package/korean-ai-video) [![license](https://img.shields.io/npm/l/korean-ai-video.svg)](LICENSE)

**글과 이미지로 AI 영상을 만드는 Node.js 라이브러리(Seedance·Veo·Kling).** Generate AI videos from text prompts and images with Seedance, Veo and Kling models.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

> Seedance, Veo, Kling 은 각 소유자의 상표입니다. 이 패키지는 해당 서비스와 제휴·후원 관계가 없는 에이픽의 독립 라이브러리입니다.

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video) · [개발가이드](https://apick.app/dev_guide/seedancejobs?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-ai-video
```

```js
const { createSeedanceVideo } = require('korean-ai-video');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await createSeedanceVideo({ prompt: 'sample-prompt' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await createSeedanceVideo({ prompt: 'sample-prompt' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**Seedance 영상 생성 접수** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/seedance/jobs/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"sample-prompt"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/seedance/jobs \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"sample-prompt"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [Seedance 영상 생성 접수 개발가이드](https://apick.app/dev_guide/seedancejobs?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-ai-video` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-ai-video').createSeedanceVideo({'prompt':'sample-prompt'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { createSeedanceVideo } = require('korean-ai-video');

const result = await createSeedanceVideo({ prompt: 'sample-prompt' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `createSeedanceVideo()` | Seedance 영상 생성 접수 | 생성 전 견적 확인, 실제 사용량 기준 |
| `getSeedanceVideo()` | Seedance 영상 작업 상태 조회 | 개발가이드 참고 |
| `createVeoVideo()` | Veo 영상 생성 접수 | 생성 전 견적 확인, 실제 사용량 기준 |
| `getVeoVideo()` | Veo 영상 작업 상태 조회 | 개발가이드 참고 |
| `createKlingVideo()` | Kling 영상 생성 접수 | 생성 전 견적 확인, 실제 사용량 기준 |
| `getKlingVideo()` | Kling 영상 작업 상태 조회 | 개발가이드 참고 |
| `downloadVideo()` | 완성된 MP4 영상 내려받기(모델 이름과 job_id 지정) | 추가 요금 없음 |
| `waitForSeedanceVideo(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForVeoVideo(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForKlingVideo(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `createSeedanceVideo(input, options?)` — Seedance 영상 생성 접수

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `prompt` | string | 조건부 | 영상 설명, 최대 2,000자. `reference` 모드에서 참조 파일을 1개 이상 첨부하면 생략할 수 있습니다. |
| `version` | string | 선택 | 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. |
| `mode` | string | 선택 | `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 소재). |
| `tier` | string | 선택 | `standard`·`pro`·`fast`·`mini`. 버전·모드별 허용 등급은 위 표 참고. |
| `duration` | integer | 선택 | 영상 길이(초). 기본 버전은 4~30, 기본 5. |
| `aspect_ratio` | string | 선택 | `16:9`(기본)·`4:3`·`1:1`·`3:4`·`9:16`·`21:9`·`adaptive`. `image` 모드에서는 지정해도 입력 이미지 비율(`adaptive`)로 만듭니다. |
| `resolution` | string | 선택 | `480p`·`720p`(기본)·`1080p`. 해상도가 높을수록 초당 포인트가 큽니다. |
| `audio` | boolean | 선택 | 오디오 생성 여부. 기본 `true`. 생성된 오디오가 정책 검수에서 거부되면 작업이 실패하고 환불됩니다. |
| `negative_prompt` | string | 선택 | 제외할 요소, 최대 1,000자. 지원 버전에서만 씁니다. |
| `seed` | integer | 선택 | 0~2147483647. 지원 버전에서만 씁니다. |
| `cfg_scale` | number | 선택 | 프롬프트 반영 강도 0~1. 지원 버전에서만 씁니다. |
| `idempotency_key` | string | 선택 | 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. |
| `image` | file | 조건부 | `image` 모드 필수. 첫 프레임 이미지 1장. |
| `last_image` | file | 선택 | `image` 모드에서 마지막 프레임 이미지 1장. |
| `reference_image` | file | 조건부 | `reference` 모드에서 주체·스타일을 참조할 이미지. 기본 버전 0~30장. |
| `reference_video` | file | 조건부 | `reference` 모드에서 동작을 참조할 영상. 기본 버전 0~10개. MP4·MOV·WebM. |
| `reference_audio` | file | 조건부 | `reference` 모드에서 음악·목소리·효과음을 참조할 오디오. 기본 버전 0~10개. MP3·WAV. |

### `getSeedanceVideo(input, options?)` — Seedance 영상 작업 상태 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |

### `createVeoVideo(input, options?)` — Veo 영상 생성 접수

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `prompt` | string | 필수 | 영상 설명, 최대 2,000자. |
| `version` | string | 선택 | 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. |
| `mode` | string | 선택 | `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 이미지로 주체 지정). |
| `tier` | string | 선택 | `standard`(기본)·`fast`·`lite`. `lite`는 `text`·`image` 모드만, `reference` 모드는 `standard`만 지원합니다. |
| `duration` | integer | 선택 | `4`·`6`·`8`(기본) 중 하나. `reference` 모드와 `1080p`·`4k` 해상도는 `8`만 허용합니다. |
| `aspect_ratio` | string | 선택 | `16:9`(기본)·`9:16`. `reference` 모드에서는 지정해도 그대로입니다. |
| `resolution` | string | 선택 | `720p`(기본)·`1080p`·`4k`. `1080p`·`4k`는 `duration=8`이 필요합니다. |
| `audio` | boolean | 선택 | 오디오 생성 여부. 허용 값은 버전별 표의 '오디오'를 따릅니다. |
| `negative_prompt` | string | 선택 | 제외할 요소, 최대 1,000자. |
| `seed` | integer | 선택 | 같은 입력으로 비슷한 결과를 다시 만들 때 쓰는 값, 0~2147483647. |
| `idempotency_key` | string | 선택 | 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. |
| `image` | file | 조건부 | `image` 모드 필수. 첫 프레임 이미지 1장. |
| `last_image` | file | 선택 | `image` 모드에서 마지막 프레임 이미지 1장. |
| `reference_image` | file | 조건부 | `reference` 모드 필수. 주체를 참조할 이미지 1~3장. |

### `getVeoVideo(input, options?)` — Veo 영상 작업 상태 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |

### `createKlingVideo(input, options?)` — Kling 영상 생성 접수

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `prompt` | string | 필수 | 영상 설명, 최대 2,000자. |
| `version` | string | 선택 | 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. |
| `mode` | string | 선택 | `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 이미지·영상으로 주체 지정). |
| `tier` | string | 선택 | 기본 버전은 `std`(기본)·`pro`. 다른 버전은 `turbo`·`4k`·`master`·`standard` 등 위 표의 등급을 씁니다. |
| `duration` | integer | 선택 | 영상 길이(초). 기본 버전은 3~15, 기본 5. 다른 버전은 위 표의 5초·10초 또는 3~15초 범위를 따릅니다. |
| `aspect_ratio` | string | 선택 | `16:9`(기본)·`9:16`·`1:1`. |
| `resolution` | string | 선택 | `image` 모드 전용. `std`는 `720P`(기본)·`1080P-SR`·`1440P-SR`, `pro`는 `1080P`(기본)·`1440P-SR`. 다른 모드에서 보내면 `APICK_VIDEO_OPTION_NOT_SUPPORTED`입니다. |
| `audio` | boolean | 선택 | 오디오 생성 여부. 허용 값은 버전별 표의 '오디오'를 따릅니다. |
| `negative_prompt` | string | 선택 | 제외할 요소, 최대 1,000자. |
| `cfg_scale` | number | 선택 | 프롬프트 반영 강도 0~1, 기본 0.5. 높을수록 프롬프트를 더 엄격히 따릅니다. |
| `idempotency_key` | string | 선택 | 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. |
| `image` | file | 조건부 | `image` 모드 필수. 첫 프레임 이미지 1장. |
| `last_image` | file | 선택 | `image` 모드에서 마지막 프레임 이미지 1장. |
| `reference_image` | file | 조건부 | `reference` 모드 필수. 주체를 참조할 이미지 1~6장. |
| `reference_video` | file | 선택 | `reference` 모드에서 동작을 참조할 영상 0~4개. MP4·MOV·WebM, 50MB 이하. |

### `getKlingVideo(input, options?)` — Kling 영상 작업 상태 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |

### `downloadVideo(input, options?)` — 완성된 MP4 영상 내려받기(모델 이름과 job_id 지정)

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 필수 | 모델 이름: seedance, veo, kling 중 하나 |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |

응답 예시:

```json
// video/mp4 파일 본문(Buffer)을 돌려줍니다.
```

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 접수형 작업 기다리기 — `waitForSeedanceVideo`

```js
const { createSeedanceVideo, waitForSeedanceVideo } = require('korean-ai-video');
const accepted = await createSeedanceVideo({ prompt: 'sample-prompt' });
const result = await waitForSeedanceVideo(accepted.data.job_id);
```

## 접수형 작업 기다리기 — `waitForVeoVideo`

```js
const { createVeoVideo, waitForVeoVideo } = require('korean-ai-video');
const accepted = await createVeoVideo({ prompt: 'sample-prompt', image: 'sample-image' });
const result = await waitForVeoVideo(accepted.data.job_id);
```

## 접수형 작업 기다리기 — `waitForKlingVideo`

```js
const { createKlingVideo, waitForKlingVideo } = require('korean-ai-video');
const accepted = await createKlingVideo({ prompt: 'sample-prompt', image: 'sample-image' });
const result = await waitForKlingVideo(accepted.data.job_id);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

모델별 접수 함수로 영상 생성을 접수하면 job_id 를 받습니다. 모델별 wait 함수가 완성될 때까지 기다린 뒤 결과를 돌려주고, `downloadVideo` 로 MP4 를 받습니다.

**어떤 모델을 쓸 수 있나요?**

Seedance, Veo, Kling 세 가지 모델을 같은 방식으로 호출합니다. 모델마다 지원하는 길이·해상도·입력 이미지가 다르므로 개발가이드의 입력 표를 확인하세요.

**요금은 어떻게 정해지나요?**

접수 전에 견적을 확인할 수 있고, 실제 사용량 기준으로 차감됩니다. 생성에 실패하면 환불됩니다. 자세한 내용은 개발가이드를 참고하세요.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-ai-narration | [npm](https://www.npmjs.com/package/korean-ai-narration) | [GitHub](https://github.com/lead788/korean-ai-narration) |
| korean-image-moderation | [npm](https://www.npmjs.com/package/korean-image-moderation) | [GitHub](https://github.com/lead788/korean-image-moderation) |

## 링크

- [개발가이드](https://apick.app/dev_guide/seedancejobs?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-video)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
