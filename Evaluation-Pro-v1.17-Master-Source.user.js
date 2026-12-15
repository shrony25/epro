// ==UserScript==
// @name         Evaluation Pro
// @namespace    shahin.lged.eprocure.pro
// @version      1.17
// @description  Auto Evaluation + Clarification + JV Control + Finalize Responsiveness - Licensed Lifetime Edition by Mohammad Shahin Hossain, LGED
// @author       Mohammad Shahin Hossain
// @copyright    2025 Mohammad Shahin Hossain, Surveyor, LGED. All Rights Reserved.
// @license      Commercial - Lifetime Single Device - srony25@gmail.com
// @match        https://www.eprocure.gov.bd/*
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @connect      script.google.com
// @run-at       document-idle
// @updateURL    https://shrony25.github.io/epro/evaluation-pro.meta.js
// @downloadURL  https://shrony25.github.io/epro/evaluation-pro.user.js
// @supportURL   mailto:srony25@gmail.com
// ==/UserScript==

/*
 * Evaluation Pro v1.17 - Lifetime Edition
 * =====================================================
 * Developed by: Mohammad Shahin Hossain
 * Designation : Surveyor, LGED
 * Email       : srony25@gmail.com
 * Mobile      : 01675350306
 * Website     : https://shrony25.github.io/Shahin_1/
 *
 * PRODUCT     : Evaluation Pro
 * VERSION     : 1.17
 * BUILD       : 2026-11-01-SHAHIN-v117
 * REMOTE LICENSE: daily status check via Google Apps Script; local lifetime license is allowed during server outage.
 *
 * LICENSE     : COMMERCIAL LIFETIME - SINGLE DEVICE
 * DEVICE ID   : hardware fingerprint (platform, cpu cores, RAM, language, timezone,
 *               screen, gpu model + gpu driver version). Not stored - recomputed.
 *               Survives browser change / profile change / updates. Changes on
 *               Windows reinstall (driver reinstall) or different PC.
 *
 * LICENSE     : COMMERCIAL LIFETIME - SINGLE DEVICE
 * Copyright © 2025 Mohammad Shahin Hossain. All Rights Reserved.
 *
 * Unauthorized copying, modification, distribution is strictly prohibited
 * and punishable under Bangladesh Copyright Act 2000.
 *
 * This software is developed and owned by Mohammad Shahin Hossain, LGED
 */

(function () {
    'use strict';

    /******************** AUTHORSHIP PROTECTION ********************/
    const AUTHOR_SIGNATURE = "SHAHIN_LGED_EPRO_V51_2025";
    const AUTHOR_HASH = "9f4c2a7e1b"; // tamper check
    // DO NOT REMOVE CREDIT - LICENSE WILL FAIL
    // Developed by Mohammad Shahin Hossain, Surveyor, LGED

    /******************** PRO CONFIG - SHAHIN EDITION ********************/
    const PRO_CONFIG = {
        CREDIT_NAME: "Mohammad Shahin Hossain",
        CREDIT_TITLE: "Surveyor, LGED",
        CREDIT_COMPANY: "Local Government Engineering Department",
        CREDIT_EMAIL: "srony25@gmail.com",
        CREDIT_PHONE: "01675350306",
        CREDIT_WEBSITE: "https://shrony25.github.io/Shahin_1/",
        // Google Apps Script Web App URL for remote license status.
        LICENSE_SERVER: "https://script.google.com/macros/s/AKfycbydsWTITxhijav6xqRfVpQhbcNlMKt4wJkrtjMs5xEcnC6fGWzQIHO2jnLdTXeB524GZQ/exec",
        REMOTE_CHECK_INTERVAL_MS: 24 * 60 * 60 * 1000,
        REMOTE_OFFLINE_RETRY_MS: 60 * 1000,

        SECRET_SALT: "SHAHIN_LGED_EPROCURE_PRO_V51_LIFETIME_2025_Secure!!",

        PRODUCT_NAME: "Evaluation Pro",
        VERSION: "1.17",
        BUILD: "20261101-SHAHIN-v117",
        AUTHOR: "Mohammad Shahin Hossain - LGED",

        REASON_TEXT: "Accepted",
        FINAL_REASON_TEXT: "Responsive",
        MIN_DELAY: 2400,
        MAX_DELAY: 4500,
        MAX_TENDERS_PER_RUN: 200,
        MAX_PARALLEL_FORMS: 4,
        MAX_STAGE_RETRIES: 3,
        PARALLEL_STALE_MS: 120000,
        PARALLEL_POLL_MS: 350,
        PARALLEL_HEARTBEAT_MS: 1000,
        PARALLEL_TRANSITION_MS: 120,
        PARALLEL_REFRESH_SETTLE_MS: 180,
        PARALLEL_SUBMIT_SETTLE_MS: 3500,
        VERIFY_TRANSITION_MS: 80,
        VERIFY_FETCH_CONCURRENCY: 6,
        VERIFY_FETCH_TIMEOUT_MS: 12000,

        TRIAL_USES: 5,
        LIFETIME: true
    };

    // Anti-tamper: verify author
    (function verifyAuthorship(){
        const sig = [PRO_CONFIG.CREDIT_NAME, PRO_CONFIG.CREDIT_EMAIL, PRO_CONFIG.CREDIT_PHONE].join("|");
        if (!sig.includes("Shahin") || !sig.includes("srony25@gmail.com") || !sig.includes("01675350306")) {
            document.documentElement.innerHTML = '<div style="font-family:sans-serif;padding:40px;text-align:center"><h2 style="color:#e11d48">License Tampering Detected</h2><p>This copy of Evaluation Pro has been illegally modified.<br>Original Author: Mohammad Shahin Hossain, LGED<br>Contact: srony25@gmail.com / 01675350306</p></div>';
            throw new Error("AUTHORSHIP_TAMPER_"+AUTHOR_SIGNATURE);
        }
    })();

    /******************** SECURE STORAGE ********************/
    const SecureStore = {
        prefix: "epro_shahin_v51_",
        set(key, val) {
            try {
                if (typeof GM_setValue !== 'undefined') return GM_setValue(this.prefix + key, val);
                localStorage.setItem(this.prefix + key, JSON.stringify(val));
            } catch(e){}
        },
        get(key, def = null) {
            try {
                if (typeof GM_getValue !== 'undefined') return GM_getValue(this.prefix + key, def);
                const v = localStorage.getItem(this.prefix + key);
                return v ? JSON.parse(v) : def;
            } catch(e){ return def; }
        },
        remove(key) {
            try {
                if (typeof GM_setValue !== 'undefined') return GM_setValue(this.prefix + key, null);
                localStorage.removeItem(this.prefix + key);
            } catch(e){}
        }
    };

    /******************** TAB-SCOPED RUNTIME STORAGE ********************/
    // Shared settings/license data stays in SecureStore. Every run-control key is
    // isolated by a sessionStorage tab id so one e-GP tab cannot stop another.
    const TAB_SESSION_KEY = 'epro_shahin_v51_tab_id';
    function getTabSessionId() {
        let id = '';
        try { id = sessionStorage.getItem(TAB_SESSION_KEY) || ''; } catch (e) {}
        if (!id) {
            id = `tab_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
            try { sessionStorage.setItem(TAB_SESSION_KEY, id); } catch (e) {}
        }
        return id.replace(/[^a-zA-Z0-9_-]/g, '_');
    }
    const TAB_SESSION_ID = getTabSessionId();
    const RunStore = {
        key(key) { return `tab_${TAB_SESSION_ID}_${key}`; },
        set(key, val) { SecureStore.set(this.key(key), val); },
        get(key, def = null) { return SecureStore.get(this.key(key), def); },
        remove(key) { SecureStore.remove(this.key(key)); }
    };
    RunStore.set('TAB_SESSION_ID', TAB_SESSION_ID);

    function readSharedJson(key, def = null) {
        const value = SecureStore.get(key, def);
        if (typeof value !== 'string') return value == null ? def : value;
        try { return JSON.parse(value); } catch (e) { return def; }
    }
    function writeSharedJson(key, value) { SecureStore.set(key, value); }

    /******************** CHECKPOINT AND TAB LIFECYCLE HELPERS ********************/
    const CHECKPOINT_KEY = 'checkpoint';
    const HEARTBEAT_KEY = 'heartbeat_at';
    const BACKGROUND_KEY = 'background_state';
    function isTestMode() { return window.__EPRO_TEST_MODE === true; }
    function safeReload() {
        if (isTestMode()) {
            window.__EPRO_RELOAD_REQUESTED = true;
            return;
        }
        try { window.location.reload(); } catch (e) {}
    }
    function saveCheckpoint(stage, details = {}) {
        RunStore.set(CHECKPOINT_KEY, {
            stage,
            url: String(location.href || ''),
            timestamp: Date.now(),
            retry: Number(RunStore.get(`retry_${stage}`, 0)) || 0,
            ...details
        });
    }
    function clearCheckpoint() { RunStore.remove(CHECKPOINT_KEY); }
    function resetStageRetry(stage) { RunStore.remove(`retry_${stage}`); }
    function noteHeartbeat(state = 'active') {
        RunStore.set(HEARTBEAT_KEY, Date.now());
        RunStore.set(BACKGROUND_KEY, state);
    }
    function isRuntimeActive() {
        return isRunning() || isFinalRunning() || isVerifyRunning() || !!getParallelContext();
    }
    function scheduleStageRetry(stage, message, options = {}) {
        const retryKey = `retry_${stage}`;
        const attempt = (Number(RunStore.get(retryKey, 0)) || 0) + 1;
        RunStore.set(retryKey, attempt);
        saveCheckpoint(stage, { message, attempt });
        if (attempt <= PRO_CONFIG.MAX_STAGE_RETRIES) {
            Logger.add(`⚠️ ${message} • retry ${attempt}/${PRO_CONFIG.MAX_STAGE_RETRIES}`);
            showFlash(`⚠️ ${message}<br>Retry ${attempt}/${PRO_CONFIG.MAX_STAGE_RETRIES}`, 9000);
            if (!isTestMode()) setTimeout(safeReload, options.delay || 1200);
            return true;
        }
        RunStore.set('AUTO_RUN', '0');
        RunStore.set('FINAL_RUN', '0');
        RunStore.set('last_failure', { stage, message, attempt, timestamp: Date.now() });
        saveCheckpoint(stage, { message, attempt, state: 'stopped' });
        Logger.add(`⛔ Stopped: ${message} after ${PRO_CONFIG.MAX_STAGE_RETRIES} retries`);
        showFlash(`⛔ Automation stopped: ${message}`, 20000);
        updateProUI();
        return false;
    }

    function installTabLifecycle() {
        if (window.__eproTabLifecycleInstalled) return;
        window.__eproTabLifecycleInstalled = true;
        const resume = () => {
            if (!isRuntimeActive()) return;
            noteHeartbeat(document.hidden ? 'hidden' : 'visible');
            const checkpoint = RunStore.get(CHECKPOINT_KEY, null);
            if (checkpoint) Logger.add(`↻ Resuming from ${checkpoint.stage || 'last checkpoint'}`);
            if (!isTestMode()) setTimeout(() => runAutomation(), 180);
            updateProUI();
        };
        document.addEventListener('visibilitychange', () => {
            noteHeartbeat(document.hidden ? 'hidden' : 'visible');
            if (!document.hidden) resume();
        }, true);
        window.addEventListener('pageshow', resume, true);
        window.addEventListener('focus', resume, true);
        noteHeartbeat(document.hidden ? 'hidden' : 'visible');
        setInterval(() => {
            if (isRuntimeActive()) noteHeartbeat(document.hidden ? 'hidden' : 'visible');
        }, 2000);
    }

    /******************** EFFECTIVE SETTINGS HELPERS (PRO) ********************/
    function getEffectiveLimit(){
        // Trial fixed 5, Pro selectable 20/50/100/200/500 default 50
        const isPro = window.__PRO_LICENSE_ACTIVE === true;
        if (!isPro) return 5;
        const custom = Number(SecureStore.get('custom_limit', 50));
        const allowed = [20,50,100,200,500];
        return allowed.includes(custom) ? custom : 50;
    }
    function getEffectiveReason(){
        const isPro = window.__PRO_LICENSE_ACTIVE === true;
        if (!isPro) return PRO_CONFIG.REASON_TEXT;
        return SecureStore.get('custom_reason', PRO_CONFIG.REASON_TEXT) || PRO_CONFIG.REASON_TEXT;
    }
    function getEffectiveFinalReason(){
        const isPro = window.__PRO_LICENSE_ACTIVE === true;
        if (!isPro) return PRO_CONFIG.FINAL_REASON_TEXT;
        return SecureStore.get('custom_final_reason', PRO_CONFIG.FINAL_REASON_TEXT) || PRO_CONFIG.FINAL_REASON_TEXT;
    }
    function normalizeSpeedMode() {
        const isPro = window.__PRO_LICENSE_ACTIVE === true;
        let mode = isPro ? String(SecureStore.get('speed_mode', 'normal') || 'normal').toLowerCase() : 'normal';
        if (!['normal', 'fast', 'smartfast'].includes(mode)) {
            // v1.17's old Safe value and unknown values migrate to Normal.
            mode = 'normal';
            if (isPro) SecureStore.set('speed_mode', mode);
        }
        return mode;
    }
    function getEffectiveTiming() {
        const mode = normalizeSpeedMode();
        if (mode === 'fast') return { mode, navMin: 1200, navMax: 2000, submitMin: 2200, submitMax: 3200 };
        if (mode === 'smartfast') return { mode, navMin: 750, navMax: 1250, submitMin: 1800, submitMax: 2800 };
        return { mode: 'normal', navMin: 2400, navMax: 4500, submitMin: 2400, submitMax: 4000 };
    }
    function getEffectiveDelay() {
        const t = getEffectiveTiming();
        return { min: t.navMin, max: t.navMax };
    }
    function getEffectiveSubmitDelay() {
        const t = getEffectiveTiming();
        return { min: t.submitMin, max: t.submitMax };
    }
    async function waitForPageReady() {
        if (document.readyState === 'loading') {
            await new Promise(resolve => {
                const done = () => { document.removeEventListener('DOMContentLoaded', done); resolve(); };
                document.addEventListener('DOMContentLoaded', done, { once: true });
                setTimeout(resolve, 1500);
            });
        }
    }
    async function smartRenderDelay() {
        if (normalizeSpeedMode() !== 'smartfast') return;
        await waitForPageReady();
        if (typeof requestAnimationFrame === 'function') {
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        }
    }
    async function submitDelay() {
        await smartRenderDelay();
        const d = getEffectiveSubmitDelay();
        await sleep(d.min + Math.random() * (d.max - d.min));
    }

    /******************** RIGHT CLICK ENABLE LOGIC ********************/
    let rightClickStyleEl = null;
    function onContextMenuAllow(e){
        // Allow right click menu, stop e-GP blocking
        // Don't break datepicker - datepicker uses click not contextmenu
        e.stopPropagation();
        // Do not preventDefault - let browser show menu
    }
    function onCopyAllow(e){
        e.stopPropagation();
    }
    function applyRightClickMode(enabled){
        try{
            if (enabled) {
                document.addEventListener('contextmenu', onContextMenuAllow, true);
                document.addEventListener('copy', onCopyAllow, true);
                document.addEventListener('cut', onCopyAllow, true);
                // Remove blocking attributes
                document.querySelectorAll('[oncontextmenu]').forEach(el=> el.removeAttribute('oncontextmenu'));
                document.querySelectorAll('[oncopy]').forEach(el=> el.removeAttribute('oncopy'));
                document.querySelectorAll('[oncut]').forEach(el=> el.removeAttribute('oncut'));
                document.oncontextmenu = null;
                if (document.body) document.body.oncontextmenu = null;
                // Enable text selection via CSS
                if (!rightClickStyleEl) {
                    rightClickStyleEl = document.createElement('style');
                    rightClickStyleEl.id = 'epro-rc-style';
                    rightClickStyleEl.textContent = `* { user-select: text !important; -webkit-user-select: text !important; } input, textarea { user-select: text !important; }`;
                    document.head.appendChild(rightClickStyleEl);
                }
            } else {
                document.removeEventListener('contextmenu', onContextMenuAllow, true);
                document.removeEventListener('copy', onCopyAllow, true);
                document.removeEventListener('cut', onCopyAllow, true);
                if (rightClickStyleEl) { rightClickStyleEl.remove(); rightClickStyleEl = null; }
            }
            SecureStore.set('right_click_enabled', enabled ? '1' : '0');
            const st = document.getElementById('epro-rc-status');
            const tog = document.getElementById('epro-rc-toggle');
            if (st) st.textContent = enabled ? 'ON' : 'OFF';
            if (st) st.style.color = enabled ? '#2dd4bf' : '#94a3b8';
            if (tog) { if (enabled) tog.classList.add('on'); else tog.classList.remove('on'); }
        }catch(e){}
    }

    /******************** RIGHT CLICK TOAST (auto hide) ********************/
    const RC_TOAST_TEXT = "⚠️ তারিখের বক্সগুলোতে ক্লিক বা সিলেক্ট কাজ না করলে Right Click অপশন টি বন্ধ রাখুন ⚠️";
    let rcToastTimer = null;
    function showRcToast(){
        try{
            const wrap = document.querySelector('.epro-top-tools');
            if (!wrap) return;
            let toast = document.getElementById('epro-rc-toast');
            if (!toast) {
                toast = document.createElement('div');
                toast.id = 'epro-rc-toast';
                toast.className = 'epro-toast';
                wrap.appendChild(toast);
            }
            toast.textContent = RC_TOAST_TEXT;
            if (rcToastTimer) { clearTimeout(rcToastTimer); rcToastTimer = null; }
            requestAnimationFrame(()=> { toast.classList.add('show'); });
            rcToastTimer = setTimeout(()=>{
                if (toast) toast.classList.remove('show');
                rcToastTimer = null;
            }, 3500);
        }catch(e){}
    }

    /******************** FLASH WARNING BANNER (mode mismatch) ********************/
    let flashTimer = null;
    function showFlash(msg, ms){
        ms = ms || 10000;
        try{
            const el = document.getElementById('epro-flash');
            if (!el) return;
            el.innerHTML = `<span id="epro-flash-close" style="float:right;cursor:pointer;font-weight:800;padding:0 2px;">✕</span>${msg}`;
            el.style.display = 'block';
            if (flashTimer) { clearTimeout(flashTimer); flashTimer = null; }
            flashTimer = setTimeout(()=>{
                el.style.display = 'none';
                flashTimer = null;
            }, ms);
            const close = document.getElementById('epro-flash-close');
            if (close) close.onclick = (e) => {
                e.stopPropagation();
                el.style.display = 'none';
                if (flashTimer) { clearTimeout(flashTimer); flashTimer = null; }
            };
        }catch(e){}
    }

    /******************** GPU INFO (device fingerprint) ********************/
    // Returns "model|driverVersion" - driver version makes the id change after a
    // Windows reinstall (drivers are reinstalled) but NOT on browser/profile change.
    function getGpuInfo() {
        try {
            const c = document.createElement('canvas');
            const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
            if (!gl) return 'nogl|nogl';
            const dbg = gl.getExtension('WEBGL_debug_renderer_info');
            const raw = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
                            : String(gl.getParameter(gl.RENDERER) || '');
            if (!raw) return 'nogl|nogl';
            const m = raw.match(/(Intel\(R\)[^,)]*|NVIDIA GeForce[^,)]*|GeForce[^,)]*|AMD[^,)]*|Radeon[^,)]*|Intel[^,)]*Graphics[^,)]*)/i);
            const model = (m ? m[1] : raw).split('Direct3D')[0].trim() || 'gpux';
            const dm = raw.match(/D3D11-([0-9.]+)/i) || raw.match(/(\d+\.\d+\.\d+\.\d+)/);
            return model + '|' + (dm ? dm[1] : 'nodrv');
        } catch (e) { return 'glerr|glerr'; }
    }

    /******************** LIFETIME LICENSE ENGINE ********************/
    const LicenseEngine = {
        async sha256(message) {
            const msgBuffer = new TextEncoder().encode(message);
            const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        },

        // Device ID = stable hardware fingerprint (PC bound).
        //  - survives: Chrome/Edge update, Windows update, browser change, new Chrome profile
        //  - changes : different PC, Windows reinstall (GPU driver version differs)
        //  - MAC / BIOS / disk serial are NOT readable from a browser by design.
        async getDeviceFingerprint() {
            const components = [
                navigator.platform,
                navigator.hardwareConcurrency || 0,
                navigator.deviceMemory || 0,          // RAM (Chrome/Edge)
                navigator.language,
                Intl.DateTimeFormat().resolvedOptions().timeZone || '',
                new Date().getTimezoneOffset(),
                screen.width + 'x' + screen.height + 'x' + screen.colorDepth,
                getGpuInfo()                            // gpu model + driver version
            ].join('|SHAHIN|');
            const hash = await this.sha256(components + PRO_CONFIG.SECRET_SALT);
            return `SHAHIN-${hash.substring(0,4).toUpperCase()}-${hash.substring(5,9).toUpperCase()}-${hash.substring(10,14).toUpperCase()}`;
        },

        async generateExpectedKey(deviceId) {
            const raw = await this.sha256(deviceId + '|' + PRO_CONFIG.SECRET_SALT + '|LIFETIME_V51_SHAHIN_LGED');
            const a = raw.substring(2,6).toUpperCase();
            const b = raw.substring(10,14).toUpperCase();
            const c = raw.substring(18,22).toUpperCase();
            const d = raw.substring(26,30).toUpperCase();
            return `${a}-${b}-${c}-${d}`;
        },

        async validateLicense(key, deviceId) {
            if (!key || key.length < 15) return false;
            const expected = await this.generateExpectedKey(deviceId);
            return key.toUpperCase().trim() === expected;
        },

        isRemoteConfigured() {
            const url = String(PRO_CONFIG.LICENSE_SERVER || '').trim();
            return /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec\/?$/.test(url);
        },

        async requestRemoteStatus(licenseInfo) {
            const payload = JSON.stringify({
                action: 'status',
                licenseKey: String(SecureStore.get('license_key', '') || ''),
                deviceId: String(licenseInfo.deviceId || ''),
                appVersion: PRO_CONFIG.VERSION,
                build: PRO_CONFIG.BUILD
            });
            return await new Promise((resolve, reject) => {
                if (typeof GM_xmlhttpRequest !== 'function') {
                    reject(new Error('GM_xmlhttpRequest is unavailable'));
                    return;
                }
                GM_xmlhttpRequest({
                    method: 'POST',
                    url: PRO_CONFIG.LICENSE_SERVER,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    data: payload,
                    timeout: 10000,
                    onload: (response) => {
                        if (Number(response.status) < 200 || Number(response.status) >= 300) {
                            reject(new Error('License server HTTP ' + response.status));
                            return;
                        }
                        try {
                            resolve(JSON.parse(response.responseText || '{}'));
                        } catch (e) {
                            reject(new Error('Invalid license server response'));
                        }
                    },
                    onerror: () => reject(new Error('License server connection failed')),
                    ontimeout: () => reject(new Error('License server timeout'))
                });
            });
        },

        async checkRemoteLicense(licenseInfo) {
            if (!licenseInfo || !licenseInfo.pro) return { allowed: true, skipped: true };

            const now = Date.now();
            const lastCheck = Number(SecureStore.get('remote_license_checked_at', 0)) || 0;
            const cachedStatus = String(SecureStore.get('remote_license_status', '') || '').toLowerCase();
            const fresh = lastCheck > 0 && now - lastCheck < PRO_CONFIG.REMOTE_CHECK_INTERVAL_MS;

            if (fresh && cachedStatus === 'active') {
                return { allowed: true, cached: true, status: 'active' };
            }
            if (fresh && cachedStatus === 'revoked') {
                return {
                    allowed: false,
                    reason: 'remote_revoked',
                    message: 'This lifetime license was revoked or replaced by the seller.'
                };
            }
            if (fresh && cachedStatus === 'not_registered') {
                return {
                    allowed: false,
                    reason: 'remote_not_registered',
                    message: 'This device is not registered in the online license registry.'
                };
            }
            const offlineAt = Number(SecureStore.get('remote_license_offline_at', 0)) || 0;
            if (offlineAt > 0 && now - offlineAt < PRO_CONFIG.REMOTE_OFFLINE_RETRY_MS) {
                return { allowed: true, offline: true, cached: true };
            }
            if (!this.isRemoteConfigured()) {
                return { allowed: true, skipped: true };
            }

            let lastError = null;
            for (const waitMs of [0, 900, 2200]) {
                if (waitMs) await sleep(waitMs);
                try {
                    const result = await this.requestRemoteStatus(licenseInfo);
                    const status = String(result.status || '').toLowerCase();
                    if (status === 'active' && result.ok !== false) {
                        SecureStore.set('remote_license_status', 'active');
                        SecureStore.set('remote_license_checked_at', now);
                        SecureStore.set('remote_license_offline_at', 0);
                        SecureStore.set('remote_license_last_error', '');
                        return { allowed: true, status: 'active' };
                    }
                    if (status === 'revoked') {
                        SecureStore.set('remote_license_status', 'revoked');
                        SecureStore.set('remote_license_checked_at', now);
                        SecureStore.set('remote_license_offline_at', 0);
                        RunStore.set('AUTO_RUN', '0');
                        RunStore.set('FINAL_RUN', '0');
                        cancelCurrentParallelJob('remote_revoked');
                        return {
                            allowed: false,
                            reason: 'remote_revoked',
                            message: 'This lifetime license was revoked or replaced by the seller.'
                        };
                    }
                    if (status === 'not_registered') {
                        SecureStore.set('remote_license_status', 'not_registered');
                        SecureStore.set('remote_license_checked_at', now);
                        SecureStore.set('remote_license_offline_at', 0);
                        return {
                            allowed: false,
                            reason: 'remote_not_registered',
                            message: 'This device is not registered in the online license registry.'
                        };
                    }
                    lastError = new Error('Unknown license status');
                } catch (e) {
                    lastError = e;
                }
            }
            // Offline policy: a server outage does not interrupt an otherwise valid local lifetime license.
            // A confirmed remote revoke remains blocking until a later successful check restores it.
            SecureStore.set('remote_license_last_error', String(lastError && lastError.message || lastError || 'Remote check failed'));
            SecureStore.set('remote_license_offline_at', now);
            if (cachedStatus === 'revoked') {
                return {
                    allowed: false,
                    reason: 'remote_revoked',
                    message: 'This lifetime license was revoked or replaced by the seller.'
                };
            }
            return { allowed: true, offline: true };
        },

        async check() {
            const license = SecureStore.get('license_key', '');
            const activatedDevice = SecureStore.get('license_device', '');
            // Lifetime license: validate against the device id stored at activation time.
            // Never recompute the fingerprint here - it must not break on Chrome/Windows updates.
            if (license && activatedDevice) {
                if (await this.validateLicense(license, activatedDevice)) {
                    return { valid: true, pro: true, lifetime: true, deviceId: activatedDevice };
                }
                return { valid: false, reason: 'device_mismatch', hasKey: true, deviceId: await this.getDeviceFingerprint() };
            }
            const deviceId = await this.getDeviceFingerprint();
            const trialUses = SecureStore.get('trial_uses', 0);
            if (trialUses < PRO_CONFIG.TRIAL_USES) {
                return { valid: true, pro: false, trial: true, remaining: PRO_CONFIG.TRIAL_USES - trialUses, deviceId };
            }
            return { valid: false, reason: 'unlicensed', deviceId };
        },

        async activate(key) {
            const deviceId = await this.getDeviceFingerprint();
            // Accept key for the current hardware id, or for the legacy per-install
            // random id (keys issued before v1.15) so nothing already sold stops working.
            let valid = await this.validateLicense(key, deviceId);
            if (!valid) {
                const legacyId = SecureStore.get('device_id', '');
                if (legacyId) valid = await this.validateLicense(key, legacyId);
            }
            if (!valid) return { success: false, error: 'Invalid lifetime license key for this computer.\nContact: Mohammad Shahin Hossain\n01675350306 / srony25@gmail.com' };
            SecureStore.set('license_key', key.toUpperCase());
            SecureStore.set('license_device', deviceId);
            SecureStore.set('license_expiry', 0); // 0 = Lifetime
            SecureStore.set('license_type', 'LIFETIME');
            SecureStore.set('activated_at', Date.now());
            SecureStore.set('licensed_to', PRO_CONFIG.CREDIT_NAME);
            SecureStore.set('remote_license_status', '');
            SecureStore.set('remote_license_checked_at', 0);
            SecureStore.set('remote_license_last_error', '');
            return { success: true, deviceId, lifetime: true };
        }
    };

    /******************** LOGGER ********************/
    const Logger = {
        logs: [],
        add(msg, type='info') {
            const entry = `[${new Date().toLocaleTimeString('bn-BD')}] ${msg}`;
            this.logs.unshift(entry);
            if (this.logs.length > 60) this.logs.pop();
            console.log(`%c[SHAHIN EPRO] ${msg}`, 'color:#00c896;font-weight:bold');
            this.render();
        },
        render() {
            const el = document.getElementById('epro-log');
            if (el) el.innerHTML = this.logs.slice(0,9).map(l=>`<div style="padding:2px 0;border-bottom:1px dotted #173a3a">${l}</div>`).join('');
        }
    };

    /******************** CREDIT INJECTION ********************/
    function injectPermanentCredit() {
        // Footer credit on eProcure pages
        const tryFooter = () => {
            const footer = document.querySelector('footer, #footer, .footer');
            if (footer && !footer.querySelector('.shahin-credit-insert')) {
                const cr = document.createElement('div');
                cr.className = 'shahin-credit-insert';
                cr.style.cssText = 'text-align:center;padding:8px;font-size:11px;color:#0f766e;background:#ecfdf5;border-top:2px solid #14b8a6;margin-top:12px';
                cr.innerHTML = `Automation powered by <strong>Mohammad Shahin Hossain</strong>, Surveyor, LGED • 01675350306 • srony25@gmail.com • <a href="https://shrony25.github.io/Shahin_1/" target="_blank" style="color:#0d9488">Website</a>`;
                footer.prepend(cr);
            }
        };
        tryFooter();
        setTimeout(tryFooter, 2000);
    }
    setInterval(injectPermanentCredit, 5000);

    /******************** PRO UI - SHAHIN BRANDED ********************/
    function injectStyles() {
        if (document.getElementById('epro-shahin-styles')) return;
        const css = document.createElement('style');
        css.id = 'epro-shahin-styles';
        css.textContent = `
        #epro-pro-panel{position:fixed;bottom:12px;right:12px;width:342px;background:linear-gradient(160deg,#042f2e,#0f172a 55%, #022c22);color:#e2e8f0;border-radius:16px;box-shadow:0 16px 50px rgba(0,0,0,.5), 0 0 0 1px #134e4a;z-index:999999;font-family:"Inter","Noto Sans Bengali",system-ui,sans-serif;font-size:12.5px;overflow:hidden;max-height:92vh;overflow-y:auto}
        #epro-pro-panel::-webkit-scrollbar,.epro-logbox::-webkit-scrollbar{width:8px;height:8px}
        #epro-pro-panel::-webkit-scrollbar-track,.epro-logbox::-webkit-scrollbar-track{background:#001412;border-radius:8px}
        #epro-pro-panel::-webkit-scrollbar-thumb,.epro-logbox::-webkit-scrollbar-thumb{background:#0f766e;border-radius:8px;border:2px solid #001412}
        #epro-pro-header{background:linear-gradient(90deg,#047857,#0d9488,#0891b2);padding:11px 12px;color:#fff;position:relative}
        #epro-pro-header .title{font-size:14px;font-weight:800;letter-spacing:.2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
        #epro-pro-header .sub{font-size:10.5px;opacity:.95;margin-top:2px}
        .epro-ver-small{font-size:10px;opacity:.9;background:rgba(255,255,255,.18);padding:1px 6px;border-radius:10px;font-weight:700;letter-spacing:.2px}
        #epro-body{padding:10px 12px}
        .epro-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px}
        .epro-btn{border:none;border-radius:8px;padding:7px 8px;font-weight:700;cursor:pointer;transition:.14s;font-size:11.5px;color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.18)}
        .epro-btn:hover{transform:translateY(-1.5px);filter:brightness(1.07)}
        .epro-start{background:linear-gradient(135deg,#059669,#10b981)}
        .epro-pause{background:linear-gradient(135deg,#d97706,#f59e0b)}
        .epro-stop{background:linear-gradient(135deg,#dc2626,#ef4444);grid-column:span 2}
        .epro-jv{background:linear-gradient(135deg,#7c3aed,#8b5cf6);grid-column:span 2}
        .epro-final-start{background:linear-gradient(135deg,#0284c7,#0ea5e9)}
        .epro-final-stop{background:#334155}
        .epro-verify{background:linear-gradient(135deg,#0f766e,#14b8a6);grid-column:span 2}
        .epro-btn:disabled{opacity:.62;cursor:wait;transform:none;filter:none}
        .epro-status{background:#011e1b;border:1px solid #134e4a;border-radius:10px;padding:8px 10px;margin:6px 0;font-size:11px;line-height:1.5}
        .epro-status b{color:#2dd4bf}
        .epro-top-tools{position:relative;display:flex;justify-content:space-between;align-items:center;background:#001a18;border:1px solid #134e4a;border-radius:8px;padding:6px 9px;margin:0 0 6px 0;font-size:10.5px;color:#cbd5e1}
        .epro-top-tools .epro-rc-label{display:flex;align-items:center;gap:5px;font-weight:600}
        .epro-toast{position:absolute;top:calc(100% + 6px);left:0;right:0;background:linear-gradient(160deg,#1c1917,#0c0a09);border:1px solid #f59e0b;border-radius:10px;padding:7px 9px;font-size:10.5px;line-height:1.5;color:#fde68a;box-shadow:0 10px 26px rgba(0,0,0,.55);opacity:0;transform:translateY(-6px);transition:opacity .25s ease,transform .25s ease;pointer-events:none;z-index:5;text-align:center}
        .epro-toast.show{opacity:1;transform:translateY(0)}
        .epro-mode-row{display:flex;align-items:center;gap:6px;margin:0 0 6px 0;font-size:10.5px;color:#94a3b8;font-weight:600}
        .epro-mode-btn{background:#011e1b;border:1px solid #0f766e;color:#5eead4;border-radius:6px;padding:4px 12px;font-size:11px;font-weight:800;cursor:pointer;transition:.15s;letter-spacing:.3px}
        .epro-mode-btn:hover{filter:brightness(1.15)}
        .epro-mode-btn.on{background:linear-gradient(135deg,#059669,#10b981);color:#fff;border-color:#10b981;box-shadow:0 0 8px rgba(16,185,129,.35)}
        .epro-parallel-row{display:flex;align-items:center;gap:7px;background:#011e1b;border:1px solid #0f766e;border-radius:8px;padding:6px 8px;margin:0 0 7px;color:#99f6e4;font-size:10.5px;line-height:1.35}
        .epro-parallel-row input{accent-color:#10b981;width:15px;height:15px;margin:0}
        .epro-parallel-row small{color:#94a3b8;font-size:9.5px}
        .epro-flash{display:none;margin:0 0 6px 0;padding:8px 10px;border-radius:8px;background:linear-gradient(135deg,#7f1d1d,#b91c1c);border:1px solid #ef4444;color:#fee2e2;font-size:13px;font-weight:800;line-height:1.45;text-align:center;box-shadow:0 0 14px rgba(239,68,68,.45);animation:eproFlash 1s ease-in-out infinite}
        .epro-flash #epro-flash-close{font-size:12px;opacity:.85}
        @keyframes eproFlash{0%,100%{opacity:1}50%{opacity:.55}}
        .epro-toggle{position:relative;width:32px;height:18px;background:#334155;border-radius:20px;cursor:pointer;transition:.2s;flex-shrink:0}
        .epro-toggle.on{background:#10b981;box-shadow:0 0 8px rgba(16,185,129,.5)}
        .epro-toggle-dot{position:absolute;top:2px;left:2px;width:14px;height:14px;background:#fff;border-radius:50%;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.3)}
        .epro-toggle.on .epro-toggle-dot{left:16px}
        .epro-logbox{background:#001412;border-radius:8px;padding:7px;height:110px;overflow-y:auto;font-size:10.5px;color:#5eead4;margin-top:6px;border:1px solid #0f3a36;font-family:ui-monospace,Consolas,monospace}
        .epro-credit{text-align:center;padding:10px 12px;background:linear-gradient(180deg,#001a18,#001412);border-top:1px solid #134e4a;font-size:10.5px;color:#99f6e4;line-height:1.4}
        .epro-credit strong{color:#2dd4bf;font-size:13px}
        .epro-credit a{color:#5eead4;text-decoration:none}
        .epro-license-gate{position:fixed;inset:0;background:radial-gradient(1200px 800px at 70% -10%, #0d948844, transparent), rgba(1,22,20,.96);z-index:1000000;display:flex;align-items:center;justify-content:center;font-family:Inter,"Noto Sans Bengali",system-ui,sans-serif}
        .epro-license-card{background:linear-gradient(165deg,#042f2e,#0f172a);color:#e2e8f0;border-radius:22px;padding:30px 28px;width:500px;max-width:94vw;box-shadow:0 30px 80px rgba(0,0,0,.65);border:1px solid #0f766e}
        .epro-license-card h2{margin:0 0 4px;font-size:22px;background:linear-gradient(90deg,#2dd4bf,#38bdf8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:800}
        .epro-input{width:100%;padding:13px 14px;background:#001a18;border:1.5px solid #0f766e;border-radius:12px;color:#5eead4;font-size:16px;letter-spacing:1.5px;text-align:center;margin:12px 0;box-sizing:border-box;font-family:ui-monospace,Consolas,monospace}
        .epro-input:focus{outline:none;border-color:#2dd4bf;box-shadow:0 0 0 3px #2dd4bf33}
        .epro-activate{background:linear-gradient(90deg,#059669,#0d9488);color:#fff;border:none;padding:13px;border-radius:12px;width:100%;font-weight:800;cursor:pointer;font-size:15px;letter-spacing:.3px}
        .epro-device{font-family:ui-monospace,Consolas,monospace;background:#001a18;padding:10px 12px;border-radius:10px;font-size:13px;color:#2dd4bf;text-align:center;border:1px dashed #0f766e;margin:8px 0;letter-spacing:.5px}
        .epro-min{position:fixed;bottom:22px;right:22px;background:linear-gradient(90deg,#047857,#0d9488);color:#fff;padding:11px 18px;border-radius:30px;z-index:999999;cursor:pointer;font-family:Inter,sans-serif;font-weight:700;box-shadow:0 10px 30px rgba(13,148,136,.4);display:none;font-size:13px}
        .shahin-seal{font-size:10px;color:#5eead4;opacity:.9}
        .epro-settings-drawer{overflow:hidden;max-height:0;opacity:0;transform:translateY(-6px);background:#001a18;border-top:1px solid #134e4a;border-bottom:1px solid #134e4a;padding:0 14px;margin:0 -12px 0 -12px;transition:max-height .3s ease,opacity .22s ease,transform .22s ease,padding .22s ease,margin .22s ease}
        .epro-settings-drawer.open{max-height:460px;opacity:1;transform:translateY(0);padding:12px 14px;margin:0 -12px 10px -12px}
        .epro-setting-row{display:flex;justify-content:space-between;align-items:center;margin:10px 0;font-size:12px;color:#cbd5e1}
        .epro-setting-row span{font-weight:600}
        .epro-select{background:#011e1b;border:1px solid #0f766e;color:#5eead4;border-radius:8px;padding:6px 8px;font-size:12px;min-width:110px;outline:none}
        .epro-select:focus{border-color:#2dd4bf}
        .epro-input-small{background:#011e1b;border:1px solid #0f766e;color:#5eead4;border-radius:8px;padding:6px 8px;font-size:12px;width:150px;outline:none}
        .epro-input-small:focus{border-color:#2dd4bf;box-shadow:0 0 0 2px #2dd4bf33}
        .epro-win-btn{background:rgba(255,255,255,0.22);border:none;color:#fff;border-radius:6px;padding:2px 8px;cursor:pointer;font-size:11px;font-weight:bold;transition:.15s}
        .epro-win-btn:hover{background:rgba(255,255,255,.32)}
        `;
        document.head.appendChild(css);
    }

    function createLicenseGate(licenseInfo) {
        injectStyles();
        if (document.getElementById('epro-license-gate')) return;
        const gate = document.createElement('div');
        gate.className = 'epro-license-gate';
        gate.id = 'epro-license-gate';
        gate.innerHTML = `
        <div class="epro-license-card">
          <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:6px">
            <div>
              <h2>Evaluation Pro v1.17</h2>
              <div style="color:#5eead4;font-size:13px;font-weight:600">Lifetime License • Shahin Edition</div>
            </div>
            <span style="background:#065f46;color:#a7f3d0;font-size:10px;padding:4px 9px;border-radius:20px;font-weight:700">LIFETIME</span>
          </div>

          <div style="background:#001a18;border:1px solid #0f3a36;border-radius:12px;padding:12px;margin:14px 0;font-size:12.5px;color:#99f6e4;line-height:1.6">
            Developed by<br>
            <strong style="color:#2dd4bf;font-size:15px">Mohammad Shahin Hossain</strong><br>
            Surveyor, Local Government Engineering Department (LGED)<br>
            📱 01675350306 • ✉️ srony25@gmail.com<br>
            🌐 <a href="https://shrony25.github.io/Shahin_1/" target="_blank" style="color:#5eead4">shrony25.github.io/Shahin_1</a>
          </div>

          ${licenseInfo.reason === 'remote_revoked' ? `<div style="background:#450a0a;border:1px solid #7f1d1d;border-radius:10px;padding:10px;margin:12px 0;font-size:12px;color:#fecaca;text-align:center;line-height:1.55">⛔ <b>এই Lifetime License টি seller থেকে revoke বা replace করা হয়েছে।</b><br>সাহায্যের জন্য Mohammad Shahin Hossain-এর সাথে যোগাযোগ করুন।</div>` : ''}
          ${licenseInfo.reason === 'remote_not_registered' ? `<div style="background:#451a03;border:1px solid #92400e;border-radius:10px;padding:10px;margin:12px 0;font-size:12px;color:#fde68a;text-align:center;line-height:1.55">⚠️ <b>এই Device টি online license registry-তে registered নয়।</b><br>নিচের Device ID seller-কে পাঠান।</div>` : ''}
          ${licenseInfo.hasKey && licenseInfo.reason !== 'remote_revoked' && licenseInfo.reason !== 'remote_not_registered' ? `<div style="background:#450a0a;border:1px solid #7f1d1d;border-radius:10px;padding:10px;margin:12px 0;font-size:12px;color:#fecaca;text-align:center;line-height:1.55">⚠️ <b>License পাওয়া গেছে কিন্তু এই কম্পিউটারের সাথে মিলছে না।</b><br>ব্রাউজার ডেটা clear বা reinstall হলে এমন হয়।<br>নিচের Device ID বিক্রেতাকে পাঠান।</div>` : ''}
          ${licenseInfo.reason === 'unlicensed' ? `<div style="background:#450a0a;border:1px solid #7f1d1d;border-radius:10px;padding:10px;margin:12px 0;font-size:12px;color:#fecaca;text-align:center;line-height:1.55">⛔ <b>Trial শেষ হয়েছে (৫টি evaluation)।</b><br>Lifetime Pro নিন — 📱 01675350306 • ✉️ srony25@gmail.com</div>` : ''}

          <div style="font-size:12px;color:#a7f3d0">আপনার Device ID (এটি বিক্রেতাকে দিন):</div>
          <div class="epro-device" id="epro-device-id">${licenseInfo.deviceId}</div>
          <button id="epro-copy-id" style="width:100%;background:#0f3a36;color:#5eead4;border:1px solid #0f766e;padding:9px;border-radius:10px;cursor:pointer;font-size:12.5px;margin-bottom:14px;font-weight:600">📋 Copy Device ID</button>

          <input id="epro-key-input" class="epro-input" placeholder="XXXX-XXXX-XXXX-XXXX" maxlength="19" />
          <button id="epro-activate-btn" class="epro-activate">🔓 Activate Lifetime License</button>

          ${licenseInfo.trial ? `
          <div style="margin-top:14px;text-align:center;color:#fcd34d;font-size:13px;font-weight:600">Trial Mode: ${licenseInfo.remaining} বার ব্যবহার বাকি</div>
          <button id="epro-trial-btn" style="margin-top:9px;width:100%;background:#1e293b;color:#fde68a;border:1px solid #444;padding:11px;border-radius:10px;cursor:pointer;font-weight:600">Trial দিয়ে চালিয়ে যান</button>
          ` : `
          <div style="margin-top:14px;text-align:center;color:#fca5a5;font-size:13px">Trial শেষ। Lifetime License প্রয়োজন।<br>যোগাযোগ: 01675350306</div>`}

          <div style="margin-top:20px;border-top:1px solid #134e4a;padding-top:14px;text-align:center;font-size:11.5px;color:#5eead4;line-height:1.7">
            © 2025 <strong style="color:#2dd4bf">Mohammad Shahin Hossain</strong><br>
            Surveyor, LGED • All Rights Reserved<br>
            <span class="shahin-seal">Licensed Software • Single PC • Lifetime • Unauthorized distribution prohibited</span>
          </div>
        </div>`;
        document.body.appendChild(gate);

        document.getElementById('epro-copy-id').onclick = () => {
            navigator.clipboard.writeText(licenseInfo.deviceId);
            alert('Device ID copied!\n\n' + licenseInfo.deviceId + '\n\nএটি Shahin ভাইকে পাঠান:\n01675350306\nsrony25@gmail.com');
        };
        const keyInput = document.getElementById('epro-key-input');
        keyInput.addEventListener('input', e => {
            let v = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
            e.target.value = v.match(/.{1,4}/g)?.join('-').substring(0,19) || v;
        });
        document.getElementById('epro-activate-btn').onclick = async () => {
            const key = keyInput.value.trim();
            const res = await LicenseEngine.activate(key);
            if (res.success) {
                alert('✅ Lifetime License Activated!\n\nDeveloped by:\nMohammad Shahin Hossain\nSurveyor, LGED\n\nDevice: ' + res.deviceId + '\n\nধন্যবাদ!');
                location.reload();
            } else {
                alert('❌ ' + res.error);
            }
        };
        const trialBtn = document.getElementById('epro-trial-btn');
        if (trialBtn) trialBtn.onclick = () => {
            const uses = SecureStore.get('trial_uses', 0);
            gate.remove();
            initProApp({valid:true, pro:false, trial:true, remaining: PRO_CONFIG.TRIAL_USES - uses, deviceId: licenseInfo.deviceId});
        };
    }

    function makeDraggable(element, handleEl, onClickCallback) {
        let isDragging = false, hasMoved = false;
        let startX, startY, initialLeft, initialTop;
        handleEl = handleEl || element;
        handleEl.style.cursor = 'move';
        handleEl.title = 'Drag to move anywhere';

        handleEl.addEventListener('mousedown', function(e) {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT' || e.target.classList.contains('epro-win-btn') || e.target.closest('.epro-toggle') || e.target.closest('button')) return;
            isDragging = true;
            hasMoved = false;
            startX = e.clientX;
            startY = e.clientY;
            const rect = element.getBoundingClientRect();
            initialLeft = rect.left;
            initialTop = rect.top;
            element.style.bottom = 'auto';
            element.style.right = 'auto';
            element.style.left = initialLeft + 'px';
            element.style.top = initialTop + 'px';
            element.style.margin = '0';
            e.preventDefault();
        });
        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) hasMoved = true;
            element.style.left = (initialLeft + dx) + 'px';
            element.style.top = (initialTop + dy) + 'px';
        });
        document.addEventListener('mouseup', function() {
            isDragging = false;
        });
        if (onClickCallback) {
            element.addEventListener('click', function(e) {
                if (!hasMoved) onClickCallback(e);
            });
        }
    }

    function createProPanel(licenseInfo) {
        if (document.getElementById('epro-pro-panel')) return;
        injectStyles();
        injectPermanentCredit();

        const savedLimit = SecureStore.get('custom_limit', 50);
        const savedReason = SecureStore.get('custom_reason', PRO_CONFIG.REASON_TEXT);
        const savedFinalReason = SecureStore.get('custom_final_reason', PRO_CONFIG.FINAL_REASON_TEXT);
        const savedSpeed = SecureStore.get('speed_mode', 'normal');
        const rcEnabled = SecureStore.get('right_click_enabled', '0') === '1';
        const isPro = licenseInfo.pro === true;

        const panel = document.createElement('div');
        panel.id = 'epro-pro-panel';
        panel.innerHTML = `
        <div id="epro-pro-header">
          <div style="float:right;display:flex;gap:5px;align-items:center;">
            <button id="epro-settings-btn" class="epro-win-btn" title="Pro Settings" style="font-size:13px;padding:2px 7px;">⚙️</button>
            <button id="epro-fold-btn" class="epro-win-btn" title="Compact/Expand View">▲</button>
            <button id="epro-min-btn" class="epro-win-btn" title="Minimize Panel">⎯</button>
          </div>
          <div class="title">Evaluation Pro <span class="epro-ver-small">v1.17</span> ${!isPro ? `<button id="epro-buy-pro-hdr" style="background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;border:none;padding:2px 8px;border-radius:12px;font-size:10.5px;font-weight:800;cursor:pointer;box-shadow:0 2px 6px rgba(245,158,11,.4);">👑 Get Pro</button>` : ''}</div>
          <div class="sub">${isPro ? '✅ Lifetime Licensed • Shahin LGED' : `🧪 Trial Mode (${licenseInfo.remaining || 0}/5 এভুলেশন বাকি)`}</div>
        </div>
        <div id="epro-body">
          <div id="epro-flash" class="epro-flash"></div>
          <div class="epro-top-tools">
            <span class="epro-rc-label">🖱️ Right Click: <b id="epro-rc-status" style="color:${rcEnabled ? '#2dd4bf' : '#94a3b8'}">${rcEnabled ? 'ON' : 'OFF'}</b></span>
            <div id="epro-rc-toggle" class="epro-toggle ${rcEnabled ? 'on' : ''}" title="Date Box এ সমস্যা হলে Right Click OFF রাখুন"><div class="epro-toggle-dot"></div></div>
          </div>
          <div class="epro-status">
            Status: <b id="epro-status-text">STOPPED</b><br>
            <span id="epro-progress">Tender: 0 | Form: 0</span><br>
            <span id="epro-final-progress">Finalize: 0</span><br>
            <span id="epro-verify-progress">Verify: idle</span><br>
            Mode: <b id="epro-mode-text">LTM</b>
          </div>

          <div id="epro-settings-drawer" class="epro-settings-drawer">
            <div style="font-weight:800;color:#2dd4bf;margin-bottom:8px;font-size:12.5px;display:flex;justify-content:space-between;align-items:center;">
              <span>⚙️ Pro Settings</span>
              <span style="font-size:10px;background:${isPro ? '#065f46' : '#7f1d1d'};color:#fff;padding:2px 7px;border-radius:10px;">${isPro ? 'PRO' : 'LOCKED'}</span>
            </div>

            <div class="epro-setting-row">
              <span>Evaluation Limit</span>
              <select id="epro-limit-select" class="epro-select" ${!isPro ? 'disabled' : ''}>
                <option value="20" ${savedLimit==20?'selected':''}>20</option>
                <option value="50" ${savedLimit==50?'selected':''}>50</option>
                <option value="100" ${savedLimit==100?'selected':''}>100</option>
                <option value="200" ${savedLimit==200?'selected':''}>200</option>
                <option value="500" ${savedLimit==500?'selected':''}>500</option>
              </select>
            </div>

            <div class="epro-setting-row">
              <span>Reason Text</span>
              <input id="epro-reason-input" class="epro-input-small" value="${savedReason}" maxlength="60" placeholder="Accepted" ${!isPro ? 'disabled' : ''}>
            </div>

            <div class="epro-setting-row">
              <span>Finalize Reason</span>
              <input id="epro-final-reason-input" class="epro-input-small" value="${savedFinalReason}" maxlength="60" placeholder="Responsive" ${!isPro ? 'disabled' : ''}>
            </div>

            <div class="epro-setting-row">
              <span>Speed Mode</span>
              <select id="epro-speed-select" class="epro-select" ${!isPro ? 'disabled' : ''}>
                <option value="normal" ${savedSpeed=='normal'?'selected':''}>Normal (2.4-4.5s)</option>
                <option value="fast" ${savedSpeed=='fast'?'selected':''}>Fast (1.2-2s)</option>
                <option value="smartfast" ${savedSpeed=='smartfast'?'selected':''}>Smart Fast (0.75-1.25s)</option>
              </select>
            </div>

            ${!isPro ? `<div style="background:#450a0a;border:1px solid #7f1d1d;border-radius:8px;padding:8px;margin-top:10px;font-size:11px;color:#fecaca;text-align:center;">🔒 Settings Pro Feature<br>Pro নিলে Limit, Reason, Speed কাস্টম করতে পারবেন<br><button id="epro-settings-buy-pro" style="margin-top:6px;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;border:none;padding:5px 12px;border-radius:12px;font-size:11px;font-weight:800;cursor:pointer;">👑 Get Pro</button></div>` : `<button id="epro-settings-save" class="epro-btn epro-start" style="width:100%;margin-top:12px;padding:9px;font-size:12.5px;">💾 Save Settings</button>`}
          </div>

          <div class="epro-mode-row">
            <span>Mode:</span>
            <button id="epro-mode-ltm" class="epro-mode-btn ${SecureStore.get('eval_mode','LTM')==='LTM'?'on':''}">LTM</button>
            <button id="epro-mode-otm" class="epro-mode-btn ${SecureStore.get('eval_mode','LTM')==='OTM'?'on':''}">OTM</button>
          </div>
          <label id="epro-parallel-row" class="epro-parallel-row" style="display:none">
            <input id="epro-ltm-parallel4" type="checkbox" ${SecureStore.get('ltm_parallel4','0')==='1'?'checked':''} ${getParallelContext() ? 'disabled' : ''}>
            <span><b>LTM Parallel-4</b><br><small>শুধু LTM: একই contractor-এর ৪টি form tab-এ একসাথে</small></span>
          </label>

          <div class="epro-grid">
            <button class="epro-btn epro-start" id="epro-start">▶ Start Eval</button>
            <button class="epro-btn epro-pause" id="epro-pause">⏸ Pause</button>
            <button class="epro-btn epro-stop" id="epro-stop">■ Stop</button>
            <button class="epro-btn epro-verify" id="epro-verify-all">✅ Verify All</button>
            <button class="epro-btn epro-jv" id="epro-jv">⚙️ JV Rows → No</button>
            <button class="epro-btn epro-final-start" id="epro-final-start">Finalize ▶</button>
            <button class="epro-btn epro-final-stop" id="epro-final-stop">Finalize ■</button>
          </div>

          <div class="epro-logbox" id="epro-log">Shahin Pro Engine initializing...</div>
        <div id="epro-verify-report" style="display:none;background:#001e1b;border:1px solid #0f766e;border-radius:8px;padding:7px 8px;margin-top:6px;font-size:10.5px;line-height:1.45;color:#99f6e4;white-space:pre-wrap"></div>
        </div>
        <div class="epro-credit">
          Developed by<br>
          <strong>Mohammad Shahin Hossain</strong><br>
          Surveyor, LGED<br>
          <span style="font-size:11px">📱 01675350306 • ✉️ srony25@gmail.com</span><br>
          <a href="https://shrony25.github.io/Shahin_1/" target="_blank">🌐 shrony25.github.io/Shahin_1</a><br>
          <span style="font-size:10px;color:#0d9488">© 2025 All Rights Reserved • Lifetime Single-PC License<br>Licensed Device: ${ (licenseInfo.deviceId||'TRIAL').substring(0,19) }</span>
        </div>
        `;
        document.body.appendChild(panel);

        const mini = document.createElement('div');
        mini.id = 'epro-min';
        mini.className = 'epro-min';
        mini.innerHTML = `⚡ Evaluation Pro v1.17 ${!isPro ? `<span id="epro-min-buy-pro" style="background:#f59e0b;color:#000;padding:2px 7px;border-radius:10px;font-size:11px;font-weight:800;margin:0 4px;cursor:pointer;">👑 Get Pro</span>` : ''} ▶`;
        document.body.appendChild(mini);

        makeDraggable(panel, panel.querySelector('#epro-pro-header'));
        makeDraggable(mini, mini, () => { panel.style.display='block'; mini.style.display='none'; SecureStore.set('panel_minimized','0'); });

        // Restore minimize / fold state (persists across page load & navigation)
        if (SecureStore.get('panel_minimized', '0') === '1') {
            panel.style.display = 'none';
            mini.style.display = 'block';
        }

        const buyHdr = panel.querySelector('#epro-buy-pro-hdr');
        if (buyHdr) buyHdr.onclick = (e) => { e.stopPropagation(); createLicenseGate(licenseInfo); };
        const buyMin = mini.querySelector('#epro-min-buy-pro');
        if (buyMin) buyMin.onclick = (e) => { e.stopPropagation(); createLicenseGate(licenseInfo); };
        const buySet = panel.querySelector('#epro-settings-buy-pro');
        if (buySet) buySet.onclick = (e) => { e.stopPropagation(); createLicenseGate(licenseInfo); };

        panel.querySelector('#epro-min-btn').onclick = (e) => {
            e.stopPropagation();
            panel.style.display='none';
            mini.style.display='block';
            SecureStore.set('panel_minimized','1');
        };

        const foldBtn = panel.querySelector('#epro-fold-btn');
        const logBox = panel.querySelector('#epro-log');
        const creditBox = panel.querySelector('.epro-credit');
        const settingsDrawer = panel.querySelector('#epro-settings-drawer');
        let isFolded = SecureStore.get('panel_folded', '0') === '1';
        function applyFoldState(){
            if (isFolded) {
                logBox.style.display = 'none';
                creditBox.style.display = 'none';
                if (settingsDrawer) settingsDrawer.classList.remove('open');
                foldBtn.textContent = '▼';
            } else {
                logBox.style.display = 'block';
                creditBox.style.display = 'block';
                foldBtn.textContent = '▲';
            }
            SecureStore.set('panel_folded', isFolded ? '1' : '0');
        }
        foldBtn.onclick = (e) => {
            e.stopPropagation();
            isFolded = !isFolded;
            applyFoldState();
        };
        applyFoldState();

        panel.querySelector('#epro-pro-header').ondblclick = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
            panel.style.display='none';
            mini.style.display='block';
            SecureStore.set('panel_minimized','1');
        };

        // Mode selector (LTM / OTM)
        const modeLtmBtn = document.getElementById('epro-mode-ltm');
        const modeOtmBtn = document.getElementById('epro-mode-otm');
        function applyModeUI(){
            const m = SecureStore.get('eval_mode','LTM');
            if (modeLtmBtn) modeLtmBtn.classList.toggle('on', m === 'LTM');
            if (modeOtmBtn) modeOtmBtn.classList.toggle('on', m === 'OTM');
            const mt = document.getElementById('epro-mode-text');
            if (mt) mt.textContent = m;
        }
        if (modeLtmBtn) modeLtmBtn.onclick = (e) => {
            e.stopPropagation();
            SecureStore.set('eval_mode','LTM'); applyModeUI();
            Logger.add('⚙️ Mode: LTM');
        };
        if (modeOtmBtn) modeOtmBtn.onclick = (e) => {
            e.stopPropagation();
            SecureStore.set('eval_mode','OTM');
            SecureStore.set('ltm_parallel4', '0');
            applyModeUI();
            Logger.add('⚙️ Mode: OTM');
        };
        const parallelRow = panel.querySelector('#epro-parallel-row');
        const parallelToggle = panel.querySelector('#epro-ltm-parallel4');
        function applyParallelUI() {
            const mode = SecureStore.get('eval_mode', 'LTM');
            if (parallelRow) parallelRow.style.display = mode === 'LTM' ? 'flex' : 'none';
            if (parallelToggle) parallelToggle.checked = isLtmParallelEnabled();
        }
        if (parallelToggle) parallelToggle.onchange = (e) => {
            if (SecureStore.get('eval_mode', 'LTM') !== 'LTM') {
                e.target.checked = false;
                return;
            }
            SecureStore.set('ltm_parallel4', e.target.checked ? '1' : '0');
            Logger.add(e.target.checked ? '⚙️ LTM Parallel-4 enabled' : '⚙️ LTM Parallel-4 disabled');
            applyParallelUI();
        };
        const originalApplyModeUI = applyModeUI;
        // Keep the mode buttons and the LTM-only parallel control synchronized.
        applyModeUI = function () { originalApplyModeUI(); applyParallelUI(); };
        applyModeUI();

        // Settings toggle (smooth open / close)
        const settingsBtn = panel.querySelector('#epro-settings-btn');
        if (settingsBtn) {
            settingsBtn.onclick = (e) => {
                e.stopPropagation();
                if (!settingsDrawer) return;
                settingsDrawer.classList.toggle('open');
            };
        }

        // Settings save (Pro only)
        const saveBtn = panel.querySelector('#epro-settings-save');
        if (saveBtn) {
            saveBtn.onclick = (e) => {
                e.stopPropagation();
                const limitSel = document.getElementById('epro-limit-select');
                const reasonInp = document.getElementById('epro-reason-input');
                const finalReasonInp = document.getElementById('epro-final-reason-input');
                const speedSel = document.getElementById('epro-speed-select');
                if (limitSel) SecureStore.set('custom_limit', Number(limitSel.value));
                if (reasonInp) SecureStore.set('custom_reason', reasonInp.value.trim() || PRO_CONFIG.REASON_TEXT);
                if (finalReasonInp) SecureStore.set('custom_final_reason', finalReasonInp.value.trim() || PRO_CONFIG.FINAL_REASON_TEXT);
                if (speedSel) SecureStore.set('speed_mode', speedSel.value);
                Logger.add(`⚙️ Settings Saved • Limit:${limitSel ? limitSel.value : ''} • Speed:${speedSel ? speedSel.value : ''}`);
                saveBtn.textContent = '✅ Saved!';
                setTimeout(()=>{
                    saveBtn.textContent = '💾 Save Settings';
                    const drawer = document.getElementById('epro-settings-drawer');
                    if (drawer) drawer.classList.remove('open');
                }, 500);
            };
        }

        // Right Click Toggle (top tools row - free for all)
        const rcToggle = document.getElementById('epro-rc-toggle');
        if (rcToggle) {
            rcToggle.onclick = (e) => {
                e.stopPropagation();
                const isOn = rcToggle.classList.contains('on');
                applyRightClickMode(!isOn);
                if (!isOn) showRcToast();
                Logger.add(!isOn ? '🖱️ Right Click Enabled' : '🖱️ Right Click Disabled • Date Box Safe Mode');
            };
        }
        // Apply saved right click state on load
        setTimeout(()=> applyRightClickMode(rcEnabled), 500);

        // events
        document.getElementById('epro-start').onclick = () => {
            if (SecureStore.get('eval_mode', 'LTM') === 'LTM' && isLtmParallelEnabled() && !getParallelContext()) {
                if (!prepareParallelWindows()) {
                    Logger.add('⛔ Parallel-4 could not open four worker tabs');
                    showFlash('⛔ Chrome popup blocker prevented the four LTM worker tabs. Allow popups for eprocure.gov.bd and try again.', 20000);
                    return;
                }
            }
            RunStore.set('AUTO_RUN', '1');
            RunStore.set('FINAL_RUN', '0');
            RunStore.set('t_i', 0); RunStore.set('f_i', 0); RunStore.set('final_i', 0);
            RunStore.remove('PARALLEL_JOB_ID');
            RunStore.remove('PARALLEL_ROLE');
            clearCheckpoint();
            Logger.add(`Eval started • Limit:${getEffectiveLimit()} • Reason:${getEffectiveReason()} • ${isLtmParallelEnabled() ? 'LTM Parallel-4' : 'Serial'} • Shahin Pro`);
            safeReload();
        };
        document.getElementById('epro-pause').onclick = () => {
            const state = RunStore.get('AUTO_RUN', '0');
            if (state === '1') {
                RunStore.set('AUTO_RUN', '2');
                setCurrentParallelStatus('paused');
                Logger.add('Paused');
                updateProUI();
            } else if (state === '2') {
                RunStore.set('AUTO_RUN', '1');
                setCurrentParallelStatus('running');
                safeReload();
            }
        };
        document.getElementById('epro-stop').onclick = () => {
            RunStore.set('AUTO_RUN', '0');
            RunStore.set('FINAL_RUN', '0');
            if (getParallelContext()) markParallelWorkerFailed(getParallelContext(), 'Worker stopped by user');
            else {
                cancelCurrentParallelJob('stopped');
                closeParallelWorkerWindows();
            }
            clearCheckpoint();
            Logger.add('Stopped');
            updateProUI();
        };
        document.getElementById('epro-jv').onclick = () => setJVRowsToNo();
        document.getElementById('epro-final-start').onclick = () => {
            RunStore.set('FINAL_RUN', '1'); RunStore.set('AUTO_RUN', '0'); RunStore.set('final_i', 0);
            clearCheckpoint();
            Logger.add('Finalize started'); safeReload();
        };
        document.getElementById('epro-final-stop').onclick = () => { RunStore.set('FINAL_RUN', '0'); clearCheckpoint(); Logger.add('Finalize stopped'); updateProUI(); };
        document.getElementById('epro-verify-all').onclick = (e) => {
            e.stopPropagation();
            if (isVerifyRunning()) {
                Logger.add('⏳ Verify All is already running');
                return;
            }
            startVerifyAll();
        };

        updateProUI();

        // GM menu
        if (typeof GM_registerMenuCommand !== 'undefined') {
            GM_registerMenuCommand('© Mohammad Shahin Hossain - LGED', ()=> alert('Evaluation Pro v1.17\n\nDeveloped by:\nMohammad Shahin Hossain\nSurveyor, LGED\n\n01675350306\nsrony25@gmail.com\nhttps://shrony25.github.io/Shahin_1/'));
            GM_registerMenuCommand('📞 Support: 01675350306', ()=> window.open('tel:01675350306'));
            GM_registerMenuCommand('⚙️ Settings', ()=> {
                const d = document.getElementById('epro-settings-drawer');
                if (d) { d.classList.toggle('open'); const p = document.getElementById('epro-pro-panel'); if (p) p.style.display='block'; const m = document.getElementById('epro-min'); if (m) m.style.display='none'; }
            });
            GM_registerMenuCommand('🖱️ Toggle Right Click', ()=> {
                const tog = document.getElementById('epro-rc-toggle');
                if (tog) tog.click();
            });
        }
    }

    function updateProUI() {
        const st = document.getElementById('epro-status-text');
        if (!st) return;
        const state = RunStore.get('AUTO_RUN', '0');
        const finalRunning = RunStore.get('FINAL_RUN', '0') === '1';
        const verifyRunning = isVerifyRunning();
        let label = 'STOPPED';
        const activeJobId = String(RunStore.get('PARALLEL_JOB_ID', '') || '');
        const parallelRole = String(RunStore.get('PARALLEL_ROLE', '') || '');
        if (state === '1' && activeJobId) label = `RUNNING (LTM Parallel-4 • ${parallelRole || 'worker'})`;
        else if (state === '1') label = `RUNNING (Eval • Limit:${getEffectiveLimit()})`;
        else if (finalRunning) label = 'RUNNING (Final)';
        else if (verifyRunning) label = `VERIFYING (${Number(RunStore.get('VERIFY_INDEX', 0)) + 1}/${Number(RunStore.get('VERIFY_TOTAL', 0)) || '?'})`;
        else if (state === '2') label = 'PAUSED';
        st.innerText = label;
        const pg = document.getElementById('epro-progress');
        if (pg) pg.innerText = `Tender: ${RunStore.get('t_i',0)}/${getEffectiveLimit()} | Form: ${RunStore.get('f_i',0)}`;
        const fpg = document.getElementById('epro-final-progress');
        if (fpg) fpg.innerText = `Finalize: ${RunStore.get('final_i',0)}`;
        const vpg = document.getElementById('epro-verify-progress');
        const verifySummary = RunStore.get('VERIFY_SUMMARY', null);
        if (vpg) {
            if (verifyRunning) vpg.innerText = `Verify: ${Number(RunStore.get('VERIFY_INDEX', 0))}/${Number(RunStore.get('VERIFY_TOTAL', 0))}`;
            else if (verifySummary) vpg.innerText = `Verify: ${verifySummary.complete}/${verifySummary.total} complete`;
            else vpg.innerText = 'Verify: idle';
        }
        const report = document.getElementById('epro-verify-report');
        if (report && verifySummary) {
            const missing = Array.isArray(verifySummary.incomplete) ? verifySummary.incomplete : [];
            const missingText = missing.length ? `\nIncomplete: ${missing.slice(0, 6).map(item => {
                const forms = Array.isArray(item.forms) ? item.forms.filter(form => !form.complete).slice(0, 4).map(form => form.name).join(', ') : '';
                return `${item.label || `Contractor ${item.index + 1}`}${forms ? ` [${forms}]` : ''}`;
            }).join('; ')}${missing.length > 6 ? ' …' : ''}` : '';
            report.textContent = `Last Verify All: ${verifySummary.complete}/${verifySummary.total} complete${missingText}`;
            report.style.display = 'block';
        }
        const verifyBtn = document.getElementById('epro-verify-all');
        if (verifyBtn) {
            verifyBtn.disabled = verifyRunning;
            verifyBtn.textContent = verifyRunning ? '⏳ Verifying…' : '✅ Verify All';
        }
        const pauseBtn = document.getElementById('epro-pause');
        if (pauseBtn) pauseBtn.innerText = state === '2' ? '▶ Resume' : '⏸ Pause';
        const modeEl = document.getElementById('epro-mode-text');
        if (modeEl) modeEl.textContent = SecureStore.get('eval_mode', 'LTM');
    }

    /******************** AUTOMATION CORE ********************/
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const randDelay = () => {
        const d = getEffectiveDelay();
        return sleep(d.min + Math.random() * (d.max - d.min));
    };
    const normText = el => {
        if (!el) return "";
        const value = typeof el.innerText === 'string' ? el.innerText : (el.textContent || '');
        return String(value).replace(/\s+/g, " ").trim();
    };
    const isRunning = () => RunStore.get('AUTO_RUN', '0') === '1';
    const isFinalRunning = () => RunStore.get('FINAL_RUN', '0') === '1';
    const getMethodType = () => {
        const el = document.querySelector('input[name="methodType"]');
        return el ? String(el.value || '').toUpperCase() : '';
    };
    function uniqueContractorLinks(links) {
        const seen = new Set();
        return links.filter(a => {
            const href = a.href || a.getAttribute('href') || '';
            if (!href || seen.has(href)) return false;
            seen.add(href);
            return true;
        });
    }
    function getVerifyEditLinks() {
        const editLinks = Array.from(document.querySelectorAll('a')).filter(a => {
            if (!/^edit$/i.test(normText(a))) return false;
            const row = a.closest('tr');
            const rowText = normText(row || a);
            // The screenshot-specific Edit action is for Verify All only.
            return /seek\s+clarification|no\s+question|evaluate\s+tenderer|\bview\b/i.test(rowText);
        });
        return uniqueContractorLinks(editLinks);
    }
    function getTendererLinks() {
        // Evaluation automation must use only untouched contractors. Once one
        // form is accepted e-GP adds Edit; that Edit link belongs to Verify All.
        const evaluateLinks = Array.from(document.querySelectorAll('a')).filter(a => {
            const text = normText(a);
            return text === 'Evaluate Tenderer' || /evaluate\s+tenderer/i.test(text);
        });
        return uniqueContractorLinks(evaluateLinks);
    }
    function findDashboardLink(){
        const links = Array.from(document.querySelectorAll('a'));
        let l = links.find(a => a.classList && a.classList.contains('action-button-goback'));
        if (l) return l;
        l = links.find(a => /go\s*back|back\s+to\s+dashboard|dashboard|tenderer\s+list|list\s+of\s+tenderers/i.test(normText(a)));
        if (l) return l;
        l = links.find(a => /evalclarify\.jsp|dashboard|tenderer/i.test(a.getAttribute('href') || ''));
        return l || null;
    }
    function requestPageNavigation(url, fallbackLink = null) {
        const href = String(url || '').trim();
        if (isTestMode()) {
            window.__EPRO_NAVIGATION_REQUESTED = true;
            window.__EPRO_NAVIGATION_URL = href || String(fallbackLink && (fallbackLink.href || fallbackLink.getAttribute('href')) || '');
            if (!href && fallbackLink && typeof fallbackLink.click === 'function') fallbackLink.click();
            return;
        }
        if (href && href !== String(location.href || '')) {
            try { location.assign(href); return; } catch (e) {}
        }
        if (fallbackLink && typeof fallbackLink.click === 'function') {
            try { fallbackLink.click(); return; } catch (e) {}
        }
        try { history.back(); } catch (e) {}
    }
    function navigateToContractorList(preferredUrl = '') {
        const link = findDashboardLink();
        const referrer = String(document.referrer || '').trim();
        const referrerFallback = referrer && /eprocure\.gov\.bd/i.test(referrer) && !/evalclarify|form/i.test(referrer) ? referrer : '';
        const savedUrl = String(preferredUrl || RunStore.get('CONTRACTOR_LIST_URL', '') || referrerFallback).trim();
        requestPageNavigation(savedUrl, link);
    }

    function setJVRowsToNo() {
        const keywords = ["JVCA Partner", "Joint Venture Agreement", "Subcontractor", "JV", "Joint Venture"];
        let changed = 0;
        document.querySelectorAll("table tr").forEach(tr => {
            const firstCell = tr.querySelector("td,th");
            if (!firstCell) return;
            const txt = normText(firstCell).toLowerCase();
            if (!keywords.some(k => txt.includes(k.toLowerCase()))) return;
            tr.querySelectorAll("select").forEach(sel => {
                const noOpt = Array.from(sel.options).find(o => o.text.trim().toLowerCase() === "no");
                if (noOpt && sel.value !== noOpt.value) {
                    sel.value = noOpt.value;
                    sel.dispatchEvent(new Event("change", { bubbles: true }));
                    changed++;
                }
            });
        });
        Logger.add(`JV Control: ${changed} fields → No`);
        alert(changed ? `✅ JV Pro by Shahin\n${changed} টি ফিল্ড 'No' করা হয়েছে।\n\nDeveloped by:\nMohammad Shahin Hossain\nSurveyor, LGED\n01675350306` : "JV সম্পর্কিত কোনো row পাওয়া যায়নি।");
    }

    function hookSubmitInjection() {
        if (window.__eproShahinHooked) return;
        window.__eproShahinHooked = true;
        document.addEventListener("submit", function(e){
            const form = e.target; if (!form) return;
            const reason = form.querySelector("#evalNonCompRemarks");
            const accept = form.querySelector("#techQualify");
            if (reason) { reason.value = getEffectiveReason(); reason.dispatchEvent(new Event("input",{bubbles:true})); }
            if (accept) { accept.checked = true; accept.dispatchEvent(new Event("change",{bubbles:true})); }
        }, true);
    }

    /******************** LTM PARALLEL-4 CONTROLLER/WORKERS ********************/
    function isLtmParallelEnabled() {
        return SecureStore.get('eval_mode', 'LTM') === 'LTM' && SecureStore.get('ltm_parallel4', '0') === '1';
    }
    function parallelContextFromHash() {
        try {
            const raw = String(location.hash || '').replace(/^#/, '');
            if (!raw) return null;
            const params = new URLSearchParams(raw);
            if (params.get('epro_parallel') !== '1') return null;
            const jobId = params.get('job') || '';
            const slot = Number(params.get('slot') || 0);
            if (!jobId || slot < 1 || slot > PRO_CONFIG.MAX_PARALLEL_FORMS) return null;
            return { jobId, slot, controllerTabId: params.get('controller') || '' };
        } catch (e) { return null; }
    }
    function getParallelContext() {
        const fromHash = parallelContextFromHash();
        if (fromHash) {
            try { sessionStorage.setItem('epro_shahin_v51_parallel_context', JSON.stringify(fromHash)); } catch (e) {}
            return fromHash;
        }
        try {
            const saved = sessionStorage.getItem('epro_shahin_v51_parallel_context');
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed && parsed.jobId && parsed.slot) return parsed;
            }
        } catch (e) {}
        return null;
    }
    function parallelJobKey(jobId) { return `parallel_job_${jobId}`; }
    function parallelWorkerKey(jobId, slot) { return `parallel_worker_${jobId}_${slot}`; }
    function getParallelJob(jobId) { return readSharedJson(parallelJobKey(jobId), null); }
    function setParallelJob(job) {
        if (!job || !job.id) return;
        job.updatedAt = Date.now();
        writeSharedJson(parallelJobKey(job.id), job);
    }
    function getParallelWorker(jobId, slot) {
        const fallback = { slot, state: 'pending', retry: 0, heartbeatAt: 0, updatedAt: 0 };
        return readSharedJson(parallelWorkerKey(jobId, slot), fallback) || fallback;
    }
    function updateParallelWorker(jobId, slot, patch) {
        const current = getParallelWorker(jobId, slot);
        writeSharedJson(parallelWorkerKey(jobId, slot), { ...current, ...patch, slot, updatedAt: Date.now() });
    }
    function makeParallelJob(forms) {
        const id = `p4_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
        const job = {
            id,
            status: 'running',
            method: 'LTM',
            formCount: PRO_CONFIG.MAX_PARALLEL_FORMS,
            controllerTabId: TAB_SESSION_ID,
            contractorUrl: String(location.href || ''),
            contractorListUrl: String(RunStore.get('CONTRACTOR_LIST_URL', '') || ''),
            createdAt: Date.now(),
            updatedAt: Date.now(),
            forms: forms.map((form, index) => ({
                slot: index + 1,
                label: normText(form) || `Form ${index + 1}`,
                url: new URL(form.href, location.href).toString()
            }))
        };
        setParallelJob(job);
        job.forms.forEach((form) => updateParallelWorker(job.id, form.slot, {
            state: 'pending',
            url: form.url,
            label: form.label,
            retry: 0,
            heartbeatAt: 0,
            error: ''
        }));
        return job;
    }
    function parallelWindowNamesKey() { return `parallel_window_names_${TAB_SESSION_ID}`; }
    function parallelWindowsReadyKey() { return `parallel_windows_ready_${TAB_SESSION_ID}`; }
    function getParallelWindowNames() {
        const saved = readSharedJson(parallelWindowNamesKey(), []);
        if (Array.isArray(saved) && saved.length === PRO_CONFIG.MAX_PARALLEL_FORMS) return saved;
        return Array.from({ length: PRO_CONFIG.MAX_PARALLEL_FORMS }, (_, index) => `epro_shahin_parallel_${TAB_SESSION_ID}_${index + 1}`);
    }
    function prepareParallelWindows() {
        const names = getParallelWindowNames();
        let opened = 0;
        window.__eproParallelWindows = window.__eproParallelWindows || {};
        for (const name of names) {
            try {
                const child = window.open('about:blank', name);
                if (child) {
                    window.__eproParallelWindows[name] = child;
                    opened++;
                }
            } catch (e) {}
        }
        SecureStore.set(parallelWindowNamesKey(), names);
        SecureStore.set(parallelWindowsReadyKey(), opened === names.length ? '1' : '0');
        return opened === names.length;
    }
    function closeParallelWorkerWindows() {
        const refs = window.__eproParallelWindows || {};
        Object.keys(refs).forEach(name => {
            try {
                const child = refs[name];
                if (child && !child.closed) child.close();
            } catch (e) {}
        });
        window.__eproParallelWindows = {};
    }
    function parallelUrl(href, jobId, slot) {
        const target = new URL(href, location.href);
        const params = new URLSearchParams();
        params.set('epro_parallel', '1');
        params.set('job', jobId);
        params.set('slot', String(slot));
        params.set('controller', TAB_SESSION_ID);
        target.hash = params.toString();
        return target.toString();
    }
    function clearCurrentParallelPointers() {
        RunStore.remove('PARALLEL_JOB_ID');
        RunStore.remove('PARALLEL_ROLE');
        RunStore.remove('PARALLEL_WORKER_SLOT');
    }
    function setCurrentParallelStatus(status) {
        const jobId = String(RunStore.get('PARALLEL_JOB_ID', '') || '');
        if (!jobId) return;
        const job = getParallelJob(jobId);
        if (!job || job.status === 'done' || job.status === 'failed' || job.status === 'cancelled') return;
        job.status = status;
        setParallelJob(job);
    }
    function cancelCurrentParallelJob(reason = 'cancelled') {
        const jobId = String(RunStore.get('PARALLEL_JOB_ID', '') || '');
        if (!jobId) return;
        const job = getParallelJob(jobId);
        if (job && !['done', 'failed', 'cancelled'].includes(job.status)) {
            job.status = reason === 'stopped' ? 'cancelled' : 'failed';
            job.error = reason;
            setParallelJob(job);
        }
    }
    function markParallelWorkerFailed(context, message) {
        if (!context) return;
        updateParallelWorker(context.jobId, context.slot, {
            state: 'failed',
            error: message,
            heartbeatAt: Date.now()
        });
        const job = getParallelJob(context.jobId);
        if (job && !['done', 'failed', 'cancelled'].includes(job.status)) {
            job.status = 'failed';
            job.error = message;
            setParallelJob(job);
        }
        RunStore.set('AUTO_RUN', '0');
        RunStore.set('last_failure', { stage: 'parallel-worker', message, timestamp: Date.now() });
        Logger.add(`⛔ Parallel form ${context.slot} stopped: ${message}`);
        showFlash(`⛔ LTM Parallel-4 form ${context.slot} stopped: ${message}`, 20000);
        updateProUI();
    }
    function closeParallelWorkerTab(context) {
        if (!context) return;
        RunStore.set('WORKER_CLOSE_REQUESTED', '1');
        if (isTestMode()) {
            window.__EPRO_WORKER_CLOSE_REQUESTED = true;
            return;
        }
        setTimeout(() => {
            try { window.close(); } catch (e) {}
        }, 160);
    }
    function markParallelWorkerComplete(context) {
        if (!context) return;
        updateParallelWorker(context.jobId, context.slot, {
            state: 'done',
            completedAt: Date.now(),
            heartbeatAt: Date.now(),
            error: ''
        });
        RunStore.set('AUTO_RUN', '0');
        saveCheckpoint('parallel-form-complete', { slot: context.slot, state: 'complete' });
        Logger.add(`✓ Parallel form ${context.slot}/${PRO_CONFIG.MAX_PARALLEL_FORMS} complete`);
        updateProUI();
        closeParallelWorkerTab(context);
    }
    function scheduleParallelWorkerRetry(context, message) {
        const worker = getParallelWorker(context.jobId, context.slot);
        const retry = (Number(worker.retry) || 0) + 1;
        updateParallelWorker(context.jobId, context.slot, { state: 'retrying', retry, error: message, heartbeatAt: Date.now() });
        if (retry > PRO_CONFIG.MAX_STAGE_RETRIES) {
            markParallelWorkerFailed(context, message);
            return false;
        }
        Logger.add(`⚠️ Parallel form ${context.slot}: ${message} • retry ${retry}/${PRO_CONFIG.MAX_STAGE_RETRIES}`);
        showFlash(`⚠️ Form ${context.slot}: ${message}<br>Retry ${retry}/${PRO_CONFIG.MAX_STAGE_RETRIES}`, 9000);
        if (!isTestMode()) setTimeout(safeReload, 1200);
        return true;
    }
    async function parallelEvaluationPage(context, job, worker) {
        if (job.status !== 'running') return;
        const method = getMethodType();
        if (method && method !== 'LTM') {
            markParallelWorkerFailed(context, `OTM tender detected in LTM worker ${context.slot}`);
            return;
        }
        const reason = document.getElementById('evalNonCompRemarks');
        const accept = document.getElementById('techQualify');
        const submit = document.getElementById('btnPost');
        if (!reason || !submit) {
            scheduleParallelWorkerRetry(context, 'Evaluation controls are not ready');
            return;
        }
        if (worker.state === 'submitting') {
            if (isTestMode()) return;
            if (Date.now() - Number(worker.submittedAt || 0) > 30000) {
                scheduleParallelWorkerRetry(context, 'Submit did not leave the form page');
            }
            return;
        }
        const effReason = getEffectiveReason();
        reason.value = effReason;
        reason.dispatchEvent(new Event('input', { bubbles: true }));
        reason.dispatchEvent(new Event('change', { bubbles: true }));
        if (accept) {
            accept.checked = true;
            accept.dispatchEvent(new Event('change', { bubbles: true }));
        }
        await submitDelay();
        updateParallelWorker(context.jobId, context.slot, {
            state: 'submitting',
            submittedAt: Date.now(),
            sourceUrl: String(location.href || ''),
            heartbeatAt: Date.now(),
            error: ''
        });
        saveCheckpoint('parallel-submit', { slot: context.slot, reason: effReason });
        Logger.add(`▶ Parallel form ${context.slot}: submit`);
        submit.click();
        if (isTestMode()) {
            // Test harnesses can simulate the post-submit page without navigation.
            window.__EPRO_PARALLEL_SUBMITTED = true;
        } else {
            setTimeout(() => {
                const latest = getParallelWorker(context.jobId, context.slot);
                if (latest.state === 'submitting') runParallelWorker(context);
            }, PRO_CONFIG.PARALLEL_SUBMIT_SETTLE_MS);
        }
    }
    function startParallelWorkerHeartbeat(context) {
        if (window.__eproParallelWorkerHeartbeat) return;
        window.__eproParallelWorkerHeartbeat = setInterval(() => {
            const job = getParallelJob(context.jobId);
            if (!job) return;
            const worker = getParallelWorker(context.jobId, context.slot);
            if (!['done', 'failed'].includes(worker.state)) {
                updateParallelWorker(context.jobId, context.slot, { heartbeatAt: Date.now() });
            }
        }, PRO_CONFIG.PARALLEL_HEARTBEAT_MS);
    }
    async function runParallelWorker(context) {
        const job = getParallelJob(context.jobId);
        if (!job) {
            markParallelWorkerFailed(context, 'Parallel controller job was not found');
            return;
        }
        startParallelWorkerHeartbeat(context);
        const worker = getParallelWorker(context.jobId, context.slot);
        if (job.status === 'cancelled' || job.status === 'failed') {
            RunStore.set('AUTO_RUN', '0');
            updateParallelWorker(context.jobId, context.slot, { state: 'cancelled', heartbeatAt: Date.now() });
            Logger.add('Parallel controller stopped this worker');
            updateProUI();
            return;
        }
        if (job.status === 'paused') {
            updateParallelWorker(context.jobId, context.slot, { state: 'paused', heartbeatAt: Date.now() });
            Logger.add(`⏸ Parallel form ${context.slot} waiting for Resume`);
            updateProUI();
            return;
        }
        if (worker.state === 'done') return;
        updateParallelWorker(context.jobId, context.slot, { heartbeatAt: Date.now(), state: worker.state === 'retrying' ? 'pending' : worker.state });
        const page = detectPage();
        if (worker.state === 'submitting' && !page.isEvalPage) {
            markParallelWorkerComplete(context);
            return;
        }
        if (page.isEvalPage) {
            await parallelEvaluationPage(context, job, worker);
            return;
        }
        if (worker.state === 'submitting' && page.isEvalPage) {
            await parallelEvaluationPage(context, job, worker);
            return;
        }
        scheduleParallelWorkerRetry(context, 'Expected evaluation form page was not detected');
    }
    function inspectEvaluationFormList(root = document) {
        const scope = root && typeof root.querySelectorAll === 'function' ? root : document;
        const patterns = [
            'e-tender submission letter',
            'tenderer information form',
            'activities form',
            'personnel information'
        ];
        const actionLinks = Array.from(scope.querySelectorAll('a')).filter(a => /^evaluate\s+form$/i.test(normText(a)));
        const rows = [];
        Array.from(scope.querySelectorAll('tr')).forEach(row => {
            const text = normText(row).toLowerCase();
            const hasKnownName = patterns.some(pattern => text.includes(pattern));
            const hasAction = !!row.querySelector('a') && /evaluate\s+form/i.test(text);
            if ((hasKnownName || hasAction) && !rows.includes(row)) rows.push(row);
        });
        actionLinks.forEach(link => {
            const row = link.closest('tr');
            if (row && !rows.includes(row)) rows.push(row);
        });
        const forms = rows.map((row, index) => {
            const cells = Array.from(row.querySelectorAll('td,th'));
            const rowText = normText(row);
            const name = normText(cells[0]) || `Form ${index + 1}`;
            const status = normText(cells[1]) || '';
            const lowerStatus = status.toLowerCase();
            const pending = /\bpending\b|not\s+evaluated|incomplete|not\s+completed|unfilled/.test(lowerStatus) || (!status && /evaluate\s+form/i.test(rowText));
            const complete = !pending && /evaluat(?:ed|ion)|complete|submitted|done|accepted|responsive|filled/.test(lowerStatus);
            return { name, status, pending, complete, action: /evaluate\s+form/i.test(rowText) ? 'Evaluate Form' : '' };
        });
        const formCount = Math.max(forms.length, actionLinks.length);
        const pending = forms.filter(form => form.pending);
        const complete = forms.filter(form => form.complete);
        const unknown = forms.filter(form => !form.pending && !form.complete);
        return {
            formCount,
            actionCount: actionLinks.length,
            forms,
            pendingCount: pending.length,
            completeCount: complete.length,
            unknownCount: unknown.length,
            completeAll: formCount === PRO_CONFIG.MAX_PARALLEL_FORMS && forms.length >= PRO_CONFIG.MAX_PARALLEL_FORMS && pending.length === 0 && unknown.length === 0 && complete.length >= PRO_CONFIG.MAX_PARALLEL_FORMS,
            checkedAt: Date.now()
        };
    }
    async function finishParallelControllerJob(job) {
        if (!job) return;
        const check = inspectEvaluationFormList();
        job.status = 'done';
        job.refreshedAt = Date.now();
        job.formListCheck = check;
        setParallelJob(job);
        RunStore.remove('PARALLEL_REFRESH_PENDING');
        RunStore.set('f_i', PRO_CONFIG.MAX_PARALLEL_FORMS);
        clearCurrentParallelPointers();
        clearCheckpoint();
        closeParallelWorkerWindows();
        Logger.add(check.completeAll
            ? '✓ Master refreshed: all four form statuses are complete'
            : `✓ Master refreshed: four worker submissions confirmed (${check.completeCount}/${check.formCount} visible complete)`);
        if (!check.completeAll) Logger.add('ℹ️ The refreshed page did not expose four explicit completed labels; worker submit states remain the authoritative result.');
        await sleep(PRO_CONFIG.PARALLEL_REFRESH_SETTLE_MS);
        navigateToContractorList(job.contractorListUrl || RunStore.get('CONTRACTOR_LIST_URL', ''));
        updateProUI();
    }
    function requestParallelFormListRefresh(job) {
        if (!job) return;
        job.status = 'refreshing';
        job.refreshRequestedAt = Date.now();
        setParallelJob(job);
        RunStore.set('PARALLEL_REFRESH_PENDING', '1');
        saveCheckpoint('parallel-status-refresh', { jobId: job.id, state: 'refreshing' });
        // Close any controller-held worker handles before the master reloads.
        // Workers also self-close, so this covers both normal and slow redirects.
        closeParallelWorkerWindows();
        if (isTestMode()) return;
        window.__eproParallelRefreshIssued = true;
        try {
            const refreshUrl = String(window.location.href || location.href || '').split('#')[0];
            window.location.assign(refreshUrl);
        } catch (e) {
            try { window.location.reload(); } catch (reloadError) { safeReload(); }
        }
    }
    async function monitorParallelController(jobId) {
        if (window.__eproParallelMonitor) return;
        const poll = async () => {
            const job = getParallelJob(jobId);
            if (!job) return;
            if (job.status === 'refreshing') {
                // The old document must wait for its reload. A new document has a
                // fresh window flag and consumes the pending refresh marker.
                if (!isTestMode() && window.__eproParallelRefreshIssued) return;
                if (RunStore.get('PARALLEL_REFRESH_PENDING', '0') === '1' || isTestMode()) {
                    await finishParallelControllerJob(job);
                }
                return;
            }
            if (job.status === 'paused') {
                Logger.add('⏸ Parallel-4 paused; worker tabs are waiting');
                updateProUI();
                return;
            }
            if (job.status === 'cancelled' || job.status === 'failed') {
                RunStore.set('AUTO_RUN', '0');
                Logger.add(`⛔ Parallel-4 ${job.status}: ${job.error || 'worker failure'}`);
                showFlash(`⛔ LTM Parallel-4 ${job.status}: ${job.error || 'worker failure'}`, 20000);
                updateProUI();
                clearInterval(window.__eproParallelMonitor);
                window.__eproParallelMonitor = null;
                return;
            }
            const workers = Array.from({ length: PRO_CONFIG.MAX_PARALLEL_FORMS }, (_, i) => getParallelWorker(jobId, i + 1));
            const failed = workers.find(worker => worker.state === 'failed');
            if (failed) {
                job.status = 'failed';
                job.error = `Form ${failed.slot}: ${failed.error || 'worker failure'}`;
                setParallelJob(job);
                await poll();
                return;
            }
            const stale = workers.find(worker => {
                if (['done', 'failed', 'cancelled'].includes(worker.state)) return false;
                return worker.heartbeatAt > 0 && Date.now() - worker.heartbeatAt > PRO_CONFIG.PARALLEL_STALE_MS;
            });
            if (stale) {
                job.status = 'failed';
                job.error = `Form ${stale.slot} stopped responding; retry/inspect before continuing`;
                updateParallelWorker(jobId, stale.slot, { state: 'failed', error: job.error });
                setParallelJob(job);
                await poll();
                return;
            }
            if (workers.every(worker => worker.state === 'done')) {
                requestParallelFormListRefresh(job);
                if (isTestMode()) await finishParallelControllerJob(getParallelJob(jobId));
            } else {
                const done = workers.filter(worker => worker.state === 'done').length;
                RunStore.set('f_i', done);
                updateProUI();
            }
        };
        await poll();
        const current = getParallelJob(jobId);
        if (!window.__eproParallelMonitor && current && current.status !== 'done') {
            window.__eproParallelMonitor = setInterval(poll, PRO_CONFIG.PARALLEL_POLL_MS);
        }
    }
    async function parallelFormList() {
        if (!isRunning()) return;
        const existingId = String(RunStore.get('PARALLEL_JOB_ID', '') || '');
        if (existingId && RunStore.get('PARALLEL_ROLE', '') === 'controller') {
            await monitorParallelController(existingId);
            return;
        }
        await sleep(PRO_CONFIG.PARALLEL_TRANSITION_MS);
        const forms = Array.from(document.querySelectorAll('a')).filter(a => normText(a) === 'Evaluate Form');
        if (forms.length !== PRO_CONFIG.MAX_PARALLEL_FORMS) {
            const msg = `LTM Parallel-4 requires exactly ${PRO_CONFIG.MAX_PARALLEL_FORMS} forms; found ${forms.length}.`;
            RunStore.set('AUTO_RUN', '0');
            saveCheckpoint('parallel-form-count', { state: 'stopped', found: forms.length });
            Logger.add(`⛔ ${msg}`);
            showFlash(`⛔ ${msg}<br>চারটির বেশি/কম form এখনো এই mode-এ চালানো হয় না।`, 20000);
            updateProUI();
            return;
        }
        if (SecureStore.get(parallelWindowsReadyKey(), '0') !== '1' && !prepareParallelWindows()) {
            RunStore.set('AUTO_RUN', '0');
            Logger.add('⛔ Four worker tabs could not be opened');
            showFlash('⛔ চারটি worker tab খোলা যায়নি। Chrome popup permission পরীক্ষা করুন।', 20000);
            updateProUI();
            return;
        }
        const job = makeParallelJob(forms);
        const names = getParallelWindowNames();
        RunStore.set('PARALLEL_JOB_ID', job.id);
        RunStore.set('PARALLEL_ROLE', 'controller');
        saveCheckpoint('parallel-dispatch', { jobId: job.id, formCount: forms.length });
        let opened = 0;
        window.__eproParallelWindows = window.__eproParallelWindows || {};
        forms.forEach((form, index) => {
            try {
                const target = window.open(parallelUrl(form.href, job.id, index + 1), names[index]);
                if (target) {
                    window.__eproParallelWindows[names[index]] = target;
                    opened++;
                    updateParallelWorker(job.id, index + 1, { state: 'opened', heartbeatAt: Date.now() });
                }
            } catch (e) {}
        });
        if (opened !== PRO_CONFIG.MAX_PARALLEL_FORMS) {
            job.status = 'failed';
            job.error = `Only ${opened}/${PRO_CONFIG.MAX_PARALLEL_FORMS} worker tabs opened`;
            setParallelJob(job);
            RunStore.set('AUTO_RUN', '0');
            Logger.add(`⛔ ${job.error}`);
            showFlash(`⛔ ${job.error}. Chrome popup blocker/closed tab check করুন।`, 20000);
            updateProUI();
            return;
        }
        Logger.add(`▶ LTM Parallel-4 started for contractor • ${opened} worker tabs`);
        await monitorParallelController(job.id);
    }

    /******************** VERIFY ALL CONTRACTOR EVALUATIONS ********************/
    function isVerifyRunning() {
        return RunStore.get('VERIFY_RUN', '0') === '1';
    }
    function getVerifyTargets() {
        const value = RunStore.get('VERIFY_TARGETS', []);
        return Array.isArray(value) ? value : [];
    }
    function getVerifyResults() {
        const value = RunStore.get('VERIFY_RESULTS', []);
        return Array.isArray(value) ? value : [];
    }
    function finishVerifyAll() {
        const results = getVerifyResults();
        const incomplete = results.filter(result => !result.completeAll);
        const summary = {
            total: results.length,
            complete: results.length - incomplete.length,
            incomplete,
            finishedAt: Date.now()
        };
        RunStore.set('VERIFY_SUMMARY', summary);
        RunStore.set('VERIFY_RUN', '0');
        RunStore.set('VERIFY_PHASE', 'done');
        Logger.add(`✅ Verify All finished: ${summary.complete}/${summary.total} contractor complete`);
        if (incomplete.length) {
            const names = incomplete.slice(0, 6).map(result => {
                const missingForms = Array.isArray(result.forms) ? result.forms.filter(form => !form.complete).slice(0, 4).map(form => form.name).join(', ') : '';
                return `${result.label || `Contractor ${result.index + 1}`}${missingForms ? ` [${missingForms}]` : ''}`;
            }).join('; ');
            showFlash(`⚠️ Verify All: ${summary.complete}/${summary.total} complete<br>Incomplete: ${names}${incomplete.length > 6 ? ' …' : ''}`, 30000);
        } else {
            showFlash(`✅ Verify All complete: all ${summary.total} contractor-এর চারটি form filled`, 30000);
        }
        updateProUI();
    }
    async function fetchVerificationTarget(target) {
        if (typeof window.fetch !== 'function') throw new Error('fetch is unavailable');
        const response = await window.fetch(target.url, { credentials: 'include', cache: 'no-store' });
        if (!response || !response.ok) throw new Error(`HTTP ${response && response.status || 'unknown'}`);
        const html = await response.text();
        const parsed = new DOMParser().parseFromString(html, 'text/html');
        const bodyText = normText(parsed && parsed.body);
        if (!/Company Details/i.test(bodyText) || !/Package Information/i.test(bodyText)) {
            throw new Error('contractor form-list page was not returned');
        }
        return { ...target, ...inspectEvaluationFormList(parsed), verificationMethod: 'authenticated-fetch' };
    }
    async function runFastVerifyAll() {
        const targets = getVerifyTargets();
        if (!targets.length) {
            finishVerifyAll();
            return;
        }
        RunStore.set('VERIFY_ENGINE', 'fetch');
        let cursor = 0;
        let results = [];
        let fetchFailed = false;
        const worker = async () => {
            while (cursor < targets.length) {
                const index = cursor++;
                const target = targets[index];
                try {
                    results[index] = await fetchVerificationTarget(target);
                    Logger.add(results[index].completeAll
                        ? `✓ Verify ${index + 1}/${targets.length}: four forms complete`
                        : `⚠️ Verify ${index + 1}/${targets.length}: form status issue`);
                } catch (e) {
                    fetchFailed = true;
                    results[index] = { ...target, completeAll: false, fetchError: String(e && e.message || e), forms: [], checkedAt: Date.now() };
                    Logger.add(`⚠️ Verify ${index + 1}/${targets.length}: fast page read failed`);
                }
                RunStore.set('VERIFY_RESULTS', results);
                RunStore.set('VERIFY_INDEX', results.filter(Boolean).length);
                updateProUI();
            }
        };
        const concurrency = Math.min(PRO_CONFIG.VERIFY_FETCH_CONCURRENCY, targets.length);
        await Promise.all(Array.from({ length: concurrency }, () => worker()));
        if (fetchFailed) {
            // A login redirect, blocked request, or unusual page wrapper must not
            // produce a false report. Retry the complete set through real page navigation.
            Logger.add('↻ Fast page read was incomplete; falling back to Edit-page navigation');
            RunStore.set('VERIFY_ENGINE', 'navigation');
            RunStore.set('VERIFY_INDEX', 0);
            RunStore.set('VERIFY_RESULTS', []);
            await verifyTendererListPage();
            return;
        }
        RunStore.set('VERIFY_INDEX', targets.length);
        finishVerifyAll();
    }
    function startVerifyAll() {
        if (isRunning() || isFinalRunning() || getParallelContext()) {
            showFlash('⏸ আগে বর্তমান automation Stop করুন, তারপর Verify All চালান।', 12000);
            return;
        }
        const page = detectPage();
        const editLinks = getVerifyEditLinks();
        if ((!page.isTenderList && !editLinks.length) || page.isFormPage) {
            showFlash('⚠️ Verify All চালাতে 1.png-এর contractor list page-এ থাকতে হবে।', 12000);
            Logger.add('Verify All requires the contractor list page');
            return;
        }
        const links = editLinks;
        if (!links.length) {
            showFlash('⚠️ এই list-এ কোনো Edit link পাওয়া যায়নি। আগে অন্তত একটি form শুরু হলে e-GP Edit link দেখাবে।', 12000);
            Logger.add('Verify All found no Edit contractor links');
            return;
        }
        const targets = links.map((link, index) => {
            const row = link.closest('tr');
            const cells = row ? Array.from(row.querySelectorAll('td,th')) : [];
            return {
                index,
                label: normText(cells[1]) || normText(cells[0]) || `Contractor ${index + 1}`,
                url: new URL(link.href || link.getAttribute('href'), location.href).toString()
            };
        });
        RunStore.set('VERIFY_RUN', '1');
        RunStore.set('VERIFY_PHASE', 'list');
        RunStore.set('VERIFY_INDEX', 0);
        RunStore.set('VERIFY_TOTAL', targets.length);
        RunStore.set('VERIFY_TARGETS', targets);
        RunStore.set('VERIFY_RESULTS', []);
        RunStore.set('VERIFY_LIST_URL', String(location.href || ''));
        RunStore.set('VERIFY_SUMMARY', null);
        Logger.add(`▶ Verify All started • ${targets.length} Edit pages • fast verification`);
        void runFastVerifyAll();
        updateProUI();
    }
    async function verifyTendererListPage() {
        const targets = getVerifyTargets();
        const index = Number(RunStore.get('VERIFY_INDEX', 0)) || 0;
        if (!targets.length || index >= targets.length) {
            finishVerifyAll();
            return;
        }
        const target = targets[index];
        RunStore.set('VERIFY_PHASE', 'form');
        RunStore.set('VERIFY_CURRENT_LABEL', target.label);
        Logger.add(`🔎 Verify ${index + 1}/${targets.length}: ${target.label}`);
        await sleep(PRO_CONFIG.VERIFY_TRANSITION_MS);
        requestPageNavigation(target.url);
    }
    async function verifyFormListPage() {
        const targets = getVerifyTargets();
        const index = Number(RunStore.get('VERIFY_INDEX', 0)) || 0;
        const target = targets[index] || { index, label: `Contractor ${index + 1}`, url: String(location.href || '') };
        const check = inspectEvaluationFormList();
        const result = { ...target, ...check, index };
        const results = getVerifyResults();
        results[index] = result;
        RunStore.set('VERIFY_RESULTS', results);
        RunStore.set('VERIFY_INDEX', index + 1);
        RunStore.set('VERIFY_PHASE', 'list');
        Logger.add(check.completeAll
            ? `✓ Verify ${index + 1}/${targets.length}: all four forms complete`
            : `⚠️ Verify ${index + 1}/${targets.length}: ${check.pendingCount || check.unknownCount || check.actionCount} form issue(s)`);
        await sleep(PRO_CONFIG.VERIFY_TRANSITION_MS);
        requestPageNavigation(RunStore.get('VERIFY_LIST_URL', ''), findDashboardLink());
    }
    async function runVerifyAutomation() {
        if (!isVerifyRunning()) return;
        if (RunStore.get('VERIFY_ENGINE', 'navigation') !== 'navigation') return;
        const page = detectPage();
        if (page.isFormPage) await verifyFormListPage();
        else if (page.isTenderList || getVerifyEditLinks().length) await verifyTendererListPage();
        else {
            RunStore.set('VERIFY_RUN', '0');
            RunStore.set('VERIFY_PHASE', 'stopped');
            Logger.add('⛔ Verify All stopped: expected contractor list/form page not found');
            showFlash('⛔ Verify All stopped: expected contractor list/form page not found', 20000);
        }
        updateProUI();
    }

    async function tendererList() {
        if (!isRunning()) return;
        const doneTender = Number(RunStore.get('t_i', 0));
        const limit = getEffectiveLimit();
        if (doneTender >= limit) { RunStore.set('AUTO_RUN', '0'); Logger.add(`✓ Limit reached: ${limit}`); updateProUI(); return; }
        if (doneTender >= PRO_CONFIG.MAX_TENDERS_PER_RUN) { RunStore.set('AUTO_RUN', '0'); Logger.add('Max limit reached'); updateProUI(); return; }
        // Trial limit: 5 evaluations (non-pro only) - counted per tenderer opened
        if (!window.__PRO_LICENSE_ACTIVE) {
            const uses = Number(SecureStore.get('trial_uses', 0));
            if (uses >= PRO_CONFIG.TRIAL_USES) {
                RunStore.set('AUTO_RUN', '0');
                Logger.add('⛔ Trial শেষ — ৫টি evaluation হয়েছে');
                showFlash('⚠️ Trial শেষ — ৫টি evaluation হয়েছে। Lifetime Pro নিন: 📱 01675350306', 20000);
                updateProUI();
                return;
            }
            SecureStore.set('trial_uses', uses + 1);
            Logger.add(`🧪 Trial use ${uses + 1}/${PRO_CONFIG.TRIAL_USES}`);
        }
        if (isLtmParallelEnabled()) await sleep(PRO_CONFIG.PARALLEL_TRANSITION_MS);
        else await randDelay();
        const links = getTendererLinks();
        if (links.length === 0) { RunStore.set('AUTO_RUN','0'); Logger.add('No more tenders'); updateProUI(); return; }
        RunStore.set('CONTRACTOR_LIST_URL', String(location.href || ''));
        RunStore.set('t_i', doneTender + 1); RunStore.set('f_i', 0);
        resetStageRetry('tenderer-list');
        saveCheckpoint('tenderer-open', { tenderIndex: doneTender + 1 });
        Logger.add(`Tender #${doneTender+1}/${limit} opening…`);
        links[0].click();
    }
    async function formList() {
        if (!isRunning()) return;
        if (isLtmParallelEnabled()) {
            await parallelFormList();
            return;
        }
        await randDelay();
        const forms = Array.from(document.querySelectorAll("a")).filter(a => normText(a) === "Evaluate Form");
        if (forms.length === 0) {
            RunStore.set('f_i', 0);
            clearCheckpoint();
            Logger.add('Forms done → contractor list');
            navigateToContractorList();
            return;
        }
        const done = Number(RunStore.get('f_i', 0));
        RunStore.set('f_i', done + 1);
        resetStageRetry('form-list');
        saveCheckpoint('form-list', { formIndex: done + 1 });
        Logger.add(`Form #${done+1} evaluating`);
        forms[0].click();
    }
    async function evaluationPage() {
        if (!isRunning()) return;
        await randDelay();
        const method = getMethodType();
        const mode = SecureStore.get('eval_mode', 'LTM');
        if (method && method !== mode) {
            RunStore.set('AUTO_RUN', '0');
            const msg = `⚠️ ${method} tender detected — but ${mode} mode selected. Automation STOPPED.`;
            Logger.add(msg);
            showFlash(msg, 15000);
            saveCheckpoint('mode-guard', { state: 'stopped', method, mode });
            updateProUI();
            return;
        }
        const reason = document.getElementById("evalNonCompRemarks");
        const accept = document.getElementById("techQualify");
        const submit = document.getElementById("btnPost");
        if (!reason || !submit) {
            scheduleStageRetry('evaluation-page', 'Evaluation controls are not ready');
            return;
        }
        const effReason = getEffectiveReason();
        reason.value = effReason;
        reason.dispatchEvent(new Event("input", { bubbles: true }));
        reason.dispatchEvent(new Event("change", { bubbles: true }));
        if (accept) { accept.checked = true; accept.dispatchEvent(new Event("change", { bubbles: true })); }
        Logger.add(`✓ Clarification: ${effReason}`);
        resetStageRetry('evaluation-page');
        saveCheckpoint('evaluation-submit', { mode, reason: effReason });
        await submitDelay();
        submit.click();
    }
    async function finalizeList() {
        if (!isFinalRunning()) return;
        await randDelay();
        const allLinks = Array.from(document.querySelectorAll("a")).filter(a => normText(a) === "Finalize Responsiveness");
        const pendingLinks = allLinks.filter(a => {
            const row = a.closest("tr"); if (!row) return true;
            const cells = row.querySelectorAll("td");
            if (cells.length < 3) return true;
            const txt = normText(cells[2]);
            return !txt || txt === "-" || txt === "–" || txt === "--";
        });
        if (pendingLinks.length === 0) { RunStore.set('FINAL_RUN','0'); Logger.add('✓ All Finalize completed'); updateProUI(); return; }
        const done = Number(RunStore.get('final_i',0));
        RunStore.set('final_i', done + 1);
        Logger.add(`Finalize #${done+1}`);
        pendingLinks[0].click();
    }
    async function finalizeDetail() {
        if (!isFinalRunning()) return;
        await randDelay();
        let techResRadio = null;
        document.querySelectorAll("input[type='radio']").forEach(r => {
            const txt = (r.closest("td, label")?.innerText || "").toLowerCase();
            if (txt.includes("technically") && txt.includes("responsive") && !txt.includes("non-responsive") && !txt.includes("non responsive")) techResRadio = r;
        });
        if (techResRadio) { techResRadio.checked = true; techResRadio.dispatchEvent(new Event("change", { bubbles: true })); }
        let reason = null;
        const tds = Array.from(document.querySelectorAll("td"));
        const rCell = tds.find(td => /reason\s*:?/i.test(td.innerText));
        if (rCell) reason = rCell.parentElement.querySelector("textarea");
        if (!reason) reason = document.querySelector("textarea");
        const effFinalReason = getEffectiveFinalReason();
        if (!reason) {
            scheduleStageRetry('finalize-detail', 'Finalize reason field is not ready');
            return;
        }
        if (reason) { reason.value = effFinalReason; reason.dispatchEvent(new Event("input", { bubbles: true })); reason.dispatchEvent(new Event("change", { bubbles: true })); }
        resetStageRetry('finalize-detail');
        saveCheckpoint('finalize-submit', { reason: effFinalReason });
        Logger.add(`✓ Technically ${effFinalReason} set`);
        await submitDelay();
        const submit = document.querySelector("input[type='submit'][value='Submit'], button[type='submit']");
        if (submit) { const oldConfirm = window.confirm; window.confirm = () => true; submit.click(); window.confirm = oldConfirm; }
    }

    function detectPage() {
        const pageText = document.body.innerText || "";
        const links = Array.from(document.querySelectorAll("a"));
        return {
            isEvalPage: document.getElementById("btnPost") && document.getElementById("evalNonCompRemarks"),
            isFormPage: pageText.includes("Company Details") && pageText.includes("Package Information") && pageText.includes("Form Name"),
            isTenderList: pageText.includes("List of Tenderers") || getTendererLinks().length > 0,
            isFinalizeList: links.some(a => normText(a) === "Finalize Responsiveness") || pageText.includes("Finalize Evaluation Status"),
            isFinalizeDetail: pageText.includes("Technically Responsive") && pageText.includes("Technically Non-responsive") && !!document.querySelector("input[type='submit'][value='Submit'], button[type='submit']")
        };
    }

    async function runAutomation() {
        hookSubmitInjection();
        injectPermanentCredit();
        const workerContext = getParallelContext();
        if (workerContext) {
            RunStore.set('PARALLEL_JOB_ID', workerContext.jobId);
            RunStore.set('PARALLEL_ROLE', 'worker');
            RunStore.set('PARALLEL_WORKER_SLOT', workerContext.slot);
            if (RunStore.get('AUTO_RUN', '0') !== '0') RunStore.set('AUTO_RUN', '1');
            await runParallelWorker(workerContext);
            updateProUI();
            return;
        }
        const p = detectPage();
        if (isVerifyRunning()) {
            await runVerifyAutomation();
        } else {
        const controllerJob = String(RunStore.get('PARALLEL_JOB_ID', '') || '');
        const controllerState = controllerJob ? getParallelJob(controllerJob) : null;
        if (controllerJob && RunStore.get('PARALLEL_ROLE', '') === 'controller' && (p.isFormPage || controllerState && controllerState.status === 'refreshing')) {
            await monitorParallelController(controllerJob);
        } else if (isFinalRunning() && p.isFinalizeDetail) { Logger.add('▶ Finalize Detail'); await finalizeDetail(); }
        else if (isFinalRunning() && p.isFinalizeList) { Logger.add('▶ Finalize List'); await finalizeList(); }
        else if (isRunning() && p.isEvalPage) { Logger.add('▶ Evaluation Page'); await evaluationPage(); }
        else if (isRunning() && p.isFormPage) { Logger.add('▶ Form List'); await formList(); }
        else if (isRunning() && p.isTenderList) { Logger.add('▶ Tenderer List'); await tendererList(); }
        else { Logger.add(`Ready - Shahin Pro v1.17 • Limit:${getEffectiveLimit()} • ${getEffectiveReason()}`); }
        }
        updateProUI();
    }

    async function initProApp(licenseInfo) {
        window.__PRO_LICENSE_ACTIVE = licenseInfo.pro;
        window.__DEVICE_ID = licenseInfo.deviceId;
        const workerContext = getParallelContext();
        if (workerContext) {
            RunStore.set('PARALLEL_JOB_ID', workerContext.jobId);
            RunStore.set('PARALLEL_ROLE', 'worker');
            RunStore.set('PARALLEL_WORKER_SLOT', workerContext.slot);
            RunStore.set('AUTO_RUN', '1');
        }
        createProPanel(licenseInfo);
        installTabLifecycle();
        Logger.add(`${PRO_CONFIG.PRODUCT_NAME} ${PRO_CONFIG.VERSION}`);
        if (workerContext) Logger.add(`LTM Parallel-4 worker ${workerContext.slot}/${PRO_CONFIG.MAX_PARALLEL_FORMS}`);
        Logger.add(`© ${PRO_CONFIG.CREDIT_NAME}, ${PRO_CONFIG.CREDIT_TITLE}`);
        Logger.add(`📱 ${PRO_CONFIG.CREDIT_PHONE} • ${PRO_CONFIG.CREDIT_EMAIL}`);
        if (licenseInfo.pro) Logger.add(`✓ LIFETIME LICENSE ACTIVE • ${licenseInfo.deviceId} • Limit:${getEffectiveLimit()}`);
        else Logger.add(`Trial: ${licenseInfo.remaining} uses left • Limit:5`);
        if (licenseInfo.remote && licenseInfo.remote.offline) Logger.add('⚠️ Remote license check unavailable; local license allowed');
        setInterval(updateProUI, 1500);
        await runAutomation();
    }

    // BOOT
    (async () => {
        injectStyles();
        injectPermanentCredit();
        const lic = await LicenseEngine.check();
        if (!lic.valid) { createLicenseGate(lic); return; }
        if (!lic.pro && lic.trial) {
            const shown = SecureStore.get('trial_gate_shown', false);
            if (!shown) { SecureStore.set('trial_gate_shown', true); createLicenseGate(lic); return; }
        }
        const remote = await LicenseEngine.checkRemoteLicense(lic);
        if (!remote.allowed) {
            RunStore.set('AUTO_RUN', '0');
            RunStore.set('FINAL_RUN', '0');
            createLicenseGate({ ...lic, valid: false, hasKey: true, reason: remote.reason, remoteMessage: remote.message });
            return;
        }
        lic.remote = remote;
        await initProApp(lic);
    })();

    // Console signature
    console.log('%c Evaluation Pro v1.17 ', 'background:#047857;color:#ecfdf5;font-size:14px;padding:6px 12px;border-radius:6px');
    console.log('%c Developed by: Mohammad Shahin Hossain\n Surveyor, LGED\n 01675350306 | srony25@gmail.com\n https://shrony25.github.io/Shahin_1/ ', 'color:#0d9488;font-size:12px');
    console.log('%c © 2025 Mohammad Shahin Hossain - All Rights Reserved - Lifetime Single-PC License ', 'color:#dc2626');

})();
