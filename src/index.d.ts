export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CreateSeedanceVideoInput {
	/** 영상 설명, 최대 2,000자. `reference` 모드에서 참조 파일을 1개 이상 첨부하면 생략할 수 있습니다. */
	prompt?: string;
	/** 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. */
	version?: string;
	/** `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 소재). */
	mode?: string;
	/** `standard`·`pro`·`fast`·`mini`. 버전·모드별 허용 등급은 위 표 참고. */
	tier?: string;
	/** 영상 길이(초). 기본 버전은 4~30, 기본 5. */
	duration?: number;
	/** `16:9`(기본)·`4:3`·`1:1`·`3:4`·`9:16`·`21:9`·`adaptive`. `image` 모드에서는 지정해도 입력 이미지 비율(`adaptive`)로 만듭니다. */
	aspect_ratio?: string;
	/** `480p`·`720p`(기본)·`1080p`. 해상도가 높을수록 초당 포인트가 큽니다. */
	resolution?: string;
	/** 오디오 생성 여부. 기본 `true`. 생성된 오디오가 정책 검수에서 거부되면 작업이 실패하고 환불됩니다. */
	audio?: boolean;
	/** 제외할 요소, 최대 1,000자. 지원 버전에서만 씁니다. */
	negative_prompt?: string;
	/** 0~2147483647. 지원 버전에서만 씁니다. */
	seed?: number;
	/** 프롬프트 반영 강도 0~1. 지원 버전에서만 씁니다. */
	cfg_scale?: number;
	/** 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. */
	idempotency_key?: string;
	/** `image` 모드 필수. 첫 프레임 이미지 1장. */
	image?: Buffer | Uint8Array | Blob | { path: string };
	/** `image` 모드에서 마지막 프레임 이미지 1장. */
	last_image?: Buffer | Uint8Array | Blob | { path: string };
	/** `reference` 모드에서 주체·스타일을 참조할 이미지. 기본 버전 0~30장. */
	reference_image?: Buffer | Uint8Array | Blob | { path: string };
	/** `reference` 모드에서 동작을 참조할 영상. 기본 버전 0~10개. MP4·MOV·WebM. */
	reference_video?: Buffer | Uint8Array | Blob | { path: string };
	/** `reference` 모드에서 음악·목소리·효과음을 참조할 오디오. 기본 버전 0~10개. MP3·WAV. */
	reference_audio?: Buffer | Uint8Array | Blob | { path: string };
}
/** Seedance 영상 생성 접수 */
export function createSeedanceVideo(input: CreateSeedanceVideoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetSeedanceVideoInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** Seedance 영상 작업 상태 조회 */
export function getSeedanceVideo(input: GetSeedanceVideoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface CreateVeoVideoInput {
	/** 영상 설명, 최대 2,000자. */
	prompt: string;
	/** 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. */
	version?: string;
	/** `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 이미지로 주체 지정). */
	mode?: string;
	/** `standard`(기본)·`fast`·`lite`. `lite`는 `text`·`image` 모드만, `reference` 모드는 `standard`만 지원합니다. */
	tier?: string;
	/** `4`·`6`·`8`(기본) 중 하나. `reference` 모드와 `1080p`·`4k` 해상도는 `8`만 허용합니다. */
	duration?: number;
	/** `16:9`(기본)·`9:16`. `reference` 모드에서는 지정해도 그대로입니다. */
	aspect_ratio?: string;
	/** `720p`(기본)·`1080p`·`4k`. `1080p`·`4k`는 `duration=8`이 필요합니다. */
	resolution?: string;
	/** 오디오 생성 여부. 허용 값은 버전별 표의 '오디오'를 따릅니다. */
	audio?: boolean;
	/** 제외할 요소, 최대 1,000자. */
	negative_prompt?: string;
	/** 같은 입력으로 비슷한 결과를 다시 만들 때 쓰는 값, 0~2147483647. */
	seed?: number;
	/** 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. */
	idempotency_key?: string;
	/** `image` 모드 필수. 첫 프레임 이미지 1장. */
	image?: Buffer | Uint8Array | Blob | { path: string };
	/** `image` 모드에서 마지막 프레임 이미지 1장. */
	last_image?: Buffer | Uint8Array | Blob | { path: string };
	/** `reference` 모드 필수. 주체를 참조할 이미지 1~3장. */
	reference_image?: Buffer | Uint8Array | Blob | { path: string };
}
/** Veo 영상 생성 접수 */
export function createVeoVideo(input: CreateVeoVideoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetVeoVideoInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** Veo 영상 작업 상태 조회 */
export function getVeoVideo(input: GetVeoVideoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface CreateKlingVideoInput {
	/** 영상 설명, 최대 2,000자. */
	prompt: string;
	/** 모델 버전. 생략하면 기본 버전. 위 버전별 표 참고. */
	version?: string;
	/** `text`(기본)·`image`(첫 프레임 지정)·`reference`(참조 이미지·영상으로 주체 지정). */
	mode?: string;
	/** 기본 버전은 `std`(기본)·`pro`. 다른 버전은 `turbo`·`4k`·`master`·`standard` 등 위 표의 등급을 씁니다. */
	tier?: string;
	/** 영상 길이(초). 기본 버전은 3~15, 기본 5. 다른 버전은 위 표의 5초·10초 또는 3~15초 범위를 따릅니다. */
	duration?: number;
	/** `16:9`(기본)·`9:16`·`1:1`. */
	aspect_ratio?: string;
	/** `image` 모드 전용. `std`는 `720P`(기본)·`1080P-SR`·`1440P-SR`, `pro`는 `1080P`(기본)·`1440P-SR`. 다른 모드에서 보내면 `APICK_VIDEO_OPTION_NOT_SUPPORTED`입니다. */
	resolution?: string;
	/** 오디오 생성 여부. 허용 값은 버전별 표의 '오디오'를 따릅니다. */
	audio?: boolean;
	/** 제외할 요소, 최대 1,000자. */
	negative_prompt?: string;
	/** 프롬프트 반영 강도 0~1, 기본 0.5. 높을수록 프롬프트를 더 엄격히 따릅니다. */
	cfg_scale?: number;
	/** 재전송으로 같은 작업이 두 번 접수·과금되지 않게 하는 고유 키. 영문·숫자·`_`·`-` 8~128자. */
	idempotency_key?: string;
	/** `image` 모드 필수. 첫 프레임 이미지 1장. */
	image?: Buffer | Uint8Array | Blob | { path: string };
	/** `image` 모드에서 마지막 프레임 이미지 1장. */
	last_image?: Buffer | Uint8Array | Blob | { path: string };
	/** `reference` 모드 필수. 주체를 참조할 이미지 1~6장. */
	reference_image?: Buffer | Uint8Array | Blob | { path: string };
	/** `reference` 모드에서 동작을 참조할 영상 0~4개. MP4·MOV·WebM, 50MB 이하. */
	reference_video?: Buffer | Uint8Array | Blob | { path: string };
}
/** Kling 영상 생성 접수 */
export function createKlingVideo(input: CreateKlingVideoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetKlingVideoInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** Kling 영상 작업 상태 조회 */
export function getKlingVideo(input: GetKlingVideoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface DownloadVideoInput {
	/** 모델 이름: seedance, veo, kling 중 하나 */
	model: string;
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** 완성된 MP4 영상 내려받기(모델 이름과 job_id 지정) */
export function downloadVideo(input: DownloadVideoInput, options?: ApickOptions): Promise<ApickResponse>;

export function waitForSeedanceVideo(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForVeoVideo(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForKlingVideo(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	createSeedanceVideo(input: CreateSeedanceVideoInput, options?: ApickOptions): Promise<ApickResponse>;
	getSeedanceVideo(input: GetSeedanceVideoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	createVeoVideo(input: CreateVeoVideoInput, options?: ApickOptions): Promise<ApickResponse>;
	getVeoVideo(input: GetVeoVideoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	createKlingVideo(input: CreateKlingVideoInput, options?: ApickOptions): Promise<ApickResponse>;
	getKlingVideo(input: GetKlingVideoInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	downloadVideo(input: DownloadVideoInput, options?: ApickOptions): Promise<ApickResponse>;
	waitForSeedanceVideo(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForVeoVideo(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForKlingVideo(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof createSeedanceVideo;
export default main;
