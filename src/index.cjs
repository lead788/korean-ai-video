'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	createSeedanceVideo: { path: "/rest/seedance/jobs", method: "POST" },
	getSeedanceVideo: { path: "/rest/seedance/jobs/{job_id}", method: "GET" },
	createVeoVideo: { path: "/rest/veo/jobs", method: "POST" },
	getVeoVideo: { path: "/rest/veo/jobs/{job_id}", method: "GET" },
	createKlingVideo: { path: "/rest/kling/jobs", method: "POST" },
	getKlingVideo: { path: "/rest/kling/jobs/{job_id}", method: "GET" },
	downloadVideo: { path: "/rest/{model}/jobs/{job_id}/result", method: "GET" },
};

/** Seedance 영상 생성 접수 */
function createSeedanceVideo(input, options) {
	return request(OPS.createSeedanceVideo, input, options);
}

/** Seedance 영상 작업 상태 조회 */
function getSeedanceVideo(input, options) {
	return request(OPS.getSeedanceVideo, input, options);
}

/** Veo 영상 생성 접수 */
function createVeoVideo(input, options) {
	return request(OPS.createVeoVideo, input, options);
}

/** Veo 영상 작업 상태 조회 */
function getVeoVideo(input, options) {
	return request(OPS.getVeoVideo, input, options);
}

/** Kling 영상 생성 접수 */
function createKlingVideo(input, options) {
	return request(OPS.createKlingVideo, input, options);
}

/** Kling 영상 작업 상태 조회 */
function getKlingVideo(input, options) {
	return request(OPS.getKlingVideo, input, options);
}

/** 완성된 MP4 영상 내려받기(모델 이름과 job_id 지정) */
function downloadVideo(input, options) {
	return request(OPS.downloadVideo, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForSeedanceVideo(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getSeedanceVideo({ job_id: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForVeoVideo(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getVeoVideo({ job_id: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForKlingVideo(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getKlingVideo({ job_id: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		createSeedanceVideo: bind(createSeedanceVideo),
		getSeedanceVideo: bind(getSeedanceVideo),
		createVeoVideo: bind(createVeoVideo),
		getVeoVideo: bind(getVeoVideo),
		createKlingVideo: bind(createKlingVideo),
		getKlingVideo: bind(getKlingVideo),
		downloadVideo: bind(downloadVideo),
		waitForSeedanceVideo: function (id, options) { return waitForSeedanceVideo(id, Object.assign({}, base, options)); },
		waitForVeoVideo: function (id, options) { return waitForVeoVideo(id, Object.assign({}, base, options)); },
		waitForKlingVideo: function (id, options) { return waitForKlingVideo(id, Object.assign({}, base, options)); },
	};
}

module.exports = createSeedanceVideo;
module.exports.default = createSeedanceVideo;
Object.assign(module.exports, { createSeedanceVideo, getSeedanceVideo, createVeoVideo, getVeoVideo, createKlingVideo, getKlingVideo, downloadVideo, waitForSeedanceVideo, waitForVeoVideo, waitForKlingVideo, createClient, ApickError });
