/*
 * Evaluation Pro v1.17 validation harness.
 *
 * This file intentionally tests the readable master and the exact obfuscated
 * personal-test artifact separately. It uses deterministic browser-tab ids,
 * a shared GM storage shim, and jsdom to cover license, tab isolation,
 * checkpoints, Smart Fast, and LTM Parallel-4 behavior.
 *
 * Run:
 *   node tests/v117-validation.test.js Evaluation-Pro-v1.17-Master-Source.user.js
 */
const fs = require('fs');
const crypto = require('crypto');
const { JSDOM } = require('jsdom');

const CODE = fs.readFileSync(process.argv[2] || 'Evaluation-Pro-v1.17-Master-Source.user.js', 'utf8');
const P = 'epro_shahin_v51_';
const TAB_KEY = 'epro_shahin_v51_tab_id';
const SALT = 'SHAHIN_LGED_EPROCURE_PRO_V51_LIFETIME_2025_Secure!!';
const SUFFIX = 'LIFETIME_V51_SHAHIN_LGED';
const PRO_ID = 'SHAHIN-ABCD-1234-EF56';
const makeKey = (id) => {
    const h = crypto.createHash('sha256').update(`${id}|${SALT}|${SUFFIX}`).digest('hex');
    return `${h.substring(2, 6)}-${h.substring(10, 14)}-${h.substring(18, 22)}-${h.substring(26, 30)}`.toUpperCase();
};

const PLAIN = '<!doctype html><html><body><h1>e-GP</h1></body></html>';
const TENDER_LIST = `<!doctype html><html><body><div>List of Tenderers</div><table><tbody>
<tr><td>1</td><td>Tenderer 1</td><td><a href="/tenderer/1" id="et1">Evaluate Tenderer</a></td></tr>
</tbody></table></body></html>`;
const FORM_LIST = `<!doctype html><html><body><div>Company Details</div><div>Package Information</div><div>Form Name</div>
<a href="/form/1">Evaluate Form</a><a href="/form/2">Evaluate Form</a><a href="/form/3">Evaluate Form</a><a href="/form/4">Evaluate Form</a>
<a class="action-button-goback" href="/dashboard">Go back to Dashboard</a></body></html>`;
const VERIFY_TENDER_LIST = `<!doctype html><html><body><div>List of Tenderers</div><table><tbody>
<tr><td>1</td><td>Contractor Alpha</td><td><a href="/contractor/1">Seek Clarification from Tenderer</a><br>No Question Posted yet<br><a href="/contractor/1">Edit</a> | <a href="/contractor/1/view">View</a></td></tr>
<tr><td>2</td><td>Contractor Beta</td><td><a href="/contractor/2">Seek Clarification from Tenderer</a><br>No Question Posted yet<br><a href="/contractor/2">Edit</a> | <a href="/contractor/2/view">View</a></td></tr>
</tbody></table></body></html>`;
const EDIT_TENDER_LIST = `<!doctype html><html><body><div>List of Tenderers</div><table><tbody>
<tr><td>14</td><td>Lavi Construction</td><td><a href="/contractor/14">Seek Clarification from Tenderer</a><br>No Question Posted yet<br><a href="/contractor/14">Edit</a> | <a href="/contractor/14/view">View</a></td></tr>
<tr><td>15</td><td>M/S Purnota Enterprise</td><td><a href="/contractor/15">Seek Clarification from Tenderer</a><br>No Question Posted yet<br><a href="/contractor/15">Edit</a> | <a href="/contractor/15/view">View</a></td></tr>
</tbody></table></body></html>`;
const MIXED_TENDER_LIST = `<!doctype html><html><body><div>List of Tenderers</div><table><tbody>
<tr><td>14</td><td>Partly Started Contractor</td><td><a href="/contractor/14">Seek Clarification from Tenderer</a><br>No Question Posted yet<br><a href="/contractor/14">Edit</a> | <a href="/contractor/14/view">View</a></td></tr>
<tr><td>15</td><td>Fresh Contractor</td><td><a href="/contractor/15" id="fresh-evaluate">Evaluate Tenderer</a></td></tr>
</tbody></table></body></html>`;
const VERIFY_COMPLETE_FORM_LIST = `<!doctype html><html><body><div>Company Details</div><div>Package Information</div><div>Form Name</div><table><tbody>
<tr><td>e-Tender Submission Letter (Form e-PW2B-1)</td><td>Evaluated</td><td>View Form</td></tr>
<tr><td>Tenderer Information Form (Form e-PW2B-2)</td><td>Evaluated</td><td>View Form</td></tr>
<tr><td>Activities Form</td><td>Evaluated</td><td>View Form</td></tr>
<tr><td>Personnel Information (Form e-PW2B-3)</td><td>Evaluated</td><td>View Form</td></tr>
</tbody></table><a class="action-button-goback" href="/dashboard">Go back to Dashboard</a></body></html>`;
const VERIFY_PENDING_FORM_LIST = `<!doctype html><html><body><div>Company Details</div><div>Package Information</div><div>Form Name</div><table><tbody>
<tr><td>e-Tender Submission Letter (Form e-PW2B-1)</td><td>Pending</td><td><a href="/form/1">Evaluate Form</a></td></tr>
<tr><td>Tenderer Information Form (Form e-PW2B-2)</td><td>Pending</td><td><a href="/form/2">Evaluate Form</a></td></tr>
<tr><td>Activities Form</td><td>Pending</td><td><a href="/form/3">Evaluate Form</a></td></tr>
<tr><td>Personnel Information (Form e-PW2B-3)</td><td>Pending</td><td><a href="/form/4">Evaluate Form</a></td></tr>
</tbody></table><a class="action-button-goback" href="/dashboard">Go back to Dashboard</a></body></html>`;
const FIVE_FORM_LIST = `<!doctype html><html><body><div>Company Details</div><div>Package Information</div><div>Form Name</div>
<a href="/form/1">Evaluate Form</a><a href="/form/2">Evaluate Form</a><a href="/form/3">Evaluate Form</a><a href="/form/4">Evaluate Form</a><a href="/form/5">Evaluate Form</a>
</body></html>`;
const EVAL_PAGE = `<!doctype html><html><body><div>View Forms / Seek Clarification</div>
<form><input name="methodType" type="hidden" value="LTM"><textarea id="evalNonCompRemarks"></textarea>
<input id="techQualify" type="radio" name="techQualify"><input id="btnPost" type="submit" value="Submit"></form></body></html>`;
const OTM_EVAL_PAGE = EVAL_PAGE.replace('value="LTM"', 'value="OTM"');

let pass = 0;
let fail = 0;
const check = (name, condition, detail = '') => {
    if (condition) { pass++; console.log('  PASS', name); }
    else { fail++; console.log('  FAIL', name, detail ? `-> ${detail}` : ''); }
};
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const runtimeKey = (tab, key) => `${P}tab_${tab}_${key}`;
const sharedKey = (key) => `${P}${key}`;
const raw = (shared, key) => shared[sharedKey(key)];
const runtimeRaw = (shared, tab, key) => shared[runtimeKey(tab, key)];
const parseRaw = (value, fallback = null) => {
    if (value === undefined || value === null) return fallback;
    if (typeof value !== 'string') return value;
    try { return JSON.parse(value); } catch (e) { return value; }
};
const seedPro = (tab, extra = {}) => ({
    [sharedKey('license_key')]: makeKey(PRO_ID),
    [sharedKey('license_device')]: PRO_ID,
    [sharedKey('speed_mode')]: 'fast',
    [sharedKey('eval_mode')]: 'LTM',
    [runtimeKey(tab, 'AUTO_RUN')]: '0',
    ...extra
});

function run(html, shared = {}, options = {}) {
    const tab = options.tab || 'tabA';
    const url = options.url || 'https://www.eprocure.gov.bd/evaluation';
    const dom = new JSDOM(html, { url, runScripts: 'outside-only', pretendToBeVisual: true });
    const w = dom.window;
    w.__EPRO_TEST_MODE = true;
    w.sessionStorage.setItem(TAB_KEY, tab);
    if (options.parallelContext) {
        w.sessionStorage.setItem('epro_shahin_v51_parallel_context', JSON.stringify(options.parallelContext));
    }
    if (options.openedContext) {
        w.sessionStorage.setItem('epro_shahin_v51_parallel_context', JSON.stringify(options.openedContext));
    }
    w.GM_setValue = (key, value) => { shared[key] = value; };
    w.GM_getValue = (key, def) => Object.prototype.hasOwnProperty.call(shared, key) ? shared[key] : def;
    w.GM_registerMenuCommand = () => {};
    w.GM_xmlhttpRequest = (request) => {
        const behavior = options.remote || 'active';
        if (behavior === 'offline') {
            if (request && typeof request.onerror === 'function') request.onerror({});
        } else if (behavior === 'revoked') {
            if (request && typeof request.onload === 'function') request.onload({ status: 200, responseText: JSON.stringify({ status: 'revoked', ok: false }) });
        } else if (request && typeof request.onload === 'function') {
            request.onload({ status: 200, responseText: JSON.stringify({ status: 'active', ok: true }) });
        }
    };
    if (options.fetchPages) {
        w.fetch = async (targetUrl) => {
            const pathname = new URL(String(targetUrl), w.location.href).pathname;
            const html = options.fetchPages[pathname];
            if (!html) return { ok: false, status: 404, text: async () => '' };
            return { ok: true, status: 200, text: async () => html };
        };
    }
    w.alert = (message) => { w.__alerts = w.__alerts || []; w.__alerts.push(String(message)); };
    w.confirm = () => true;
    w.TextEncoder = TextEncoder;
    w.TextDecoder = TextDecoder;
    try { w.crypto.subtle = crypto.webcrypto.subtle; } catch (e) {}
    try { w.navigator.clipboard = { writeText: (text) => { w.__copied = text; return Promise.resolve(); } }; } catch (e) {}
    if (options.hardware) {
        const hw = options.hardware;
        try { Object.defineProperty(w.navigator, 'platform', { value: hw.platform, configurable: true }); } catch (e) {}
        try { Object.defineProperty(w.navigator, 'hardwareConcurrency', { value: hw.cpu, configurable: true }); } catch (e) {}
        try { Object.defineProperty(w.navigator, 'deviceMemory', { value: hw.ram, configurable: true }); } catch (e) {}
        try { Object.defineProperty(w.navigator, 'language', { value: hw.lang, configurable: true }); } catch (e) {}
        try { Object.defineProperty(w.screen, 'width', { value: hw.width, configurable: true }); } catch (e) {}
        try { Object.defineProperty(w.screen, 'height', { value: hw.height, configurable: true }); } catch (e) {}
        try {
            w.HTMLCanvasElement.prototype.getContext = function (type) {
                if (type !== 'webgl' && type !== 'experimental-webgl') return null;
                return {
                    getExtension: () => ({ UNMASKED_RENDERER_WEBGL: 1 }),
                    getParameter: (parameter) => parameter === 1 ? hw.gpu : null
                };
            };
        } catch (e) {}
    }
    try {
        Object.defineProperty(w.HTMLElement.prototype, 'innerText', {
            get() { return this.textContent; },
            set(value) { this.textContent = value; },
            configurable: true
        });
    } catch (e) {}
    // jsdom does not implement real navigation/requestSubmit. Keep the test focused on
    // the userscript's click decisions and prevent environment-only noise.
    const clicks = [];
    w.HTMLAnchorElement.prototype.click = function () {
        w.document.dispatchEvent(new w.CustomEvent('__epro_test_click', {
            detail: { id: this.id || '', text: (this.textContent || '').trim() }
        }));
    };
    const nativeInputClick = w.HTMLInputElement.prototype.click;
    w.HTMLInputElement.prototype.click = function () {
        if (String(this.type || '').toLowerCase() !== 'submit') return nativeInputClick.call(this);
        w.document.dispatchEvent(new w.CustomEvent('__epro_test_click', {
            detail: { id: this.id || '', text: (this.value || '').trim() }
        }));
    };
    w.document.addEventListener('click', event => clicks.push({ id: event.target.id || '', text: (event.target.textContent || '').trim() }));
    w.document.addEventListener('__epro_test_click', event => clicks.push(event.detail));
    const submits = [];
    w.document.addEventListener('submit', () => submits.push(1));
    const openCalls = [];
    w.open = (targetUrl, targetName) => {
        openCalls.push({ url: String(targetUrl || ''), name: String(targetName || '') });
        return { closed: false, focus() {} };
    };
    w.eval(CODE);
    return { w, d: w.document, dom, shared, clicks, submits, openCalls };
}

async function boot(html, shared, options = {}, ms = 350) {
    const result = run(html, shared, options);
    await wait(ms);
    return result;
}
function close(result) { if (result && result.dom) result.dom.window.close(); }

(async () => {
    console.log('\n=== V1.17 smoke and compatibility ===');
    const shared = seedPro('tabA');
    const panel = await boot(PLAIN, shared, { tab: 'tabA' });
    check('panel is available with valid local license', !!panel.d.getElementById('epro-pro-panel'));
    check('v1.17 panel label', panel.d.querySelector('.epro-ver-small')?.textContent === 'v1.17');
    check('v1.17 minimized label', panel.d.getElementById('epro-min')?.textContent.includes('v1.17'));
    const speedValues = Array.from(panel.d.getElementById('epro-speed-select').options).map(option => option.value);
    check('speed modes are Normal/Fast/Smart Fast', speedValues.join(',') === 'normal,fast,smartfast', speedValues.join(','));
    check('obsolete Safe speed mode is absent', !speedValues.includes('safe'));
    check('LTM-only Parallel-4 control visible', panel.d.getElementById('epro-parallel-row').style.display === 'flex');
    check('Verify All button is available', !!panel.d.getElementById('epro-verify-all'));
    panel.d.getElementById('epro-mode-otm').click();
    check('Parallel-4 hidden in OTM', panel.d.getElementById('epro-parallel-row').style.display === 'none');
    check('switching to OTM disables Parallel-4', raw(shared, 'ltm_parallel4') === '0');
    panel.d.getElementById('epro-mode-ltm').click();
    panel.d.getElementById('epro-ltm-parallel4').click();
    check('Parallel-4 can be enabled in LTM', raw(shared, 'ltm_parallel4') === '1');
    close(panel);

    console.log('\n=== Per-tab independent runtime ===');
    const isolated = seedPro('one', { [sharedKey('ltm_parallel4')]: '0', [runtimeKey('one', 'AUTO_RUN')]: '0', [runtimeKey('two', 'AUTO_RUN')]: '0' });
    const one = await boot(PLAIN, isolated, { tab: 'one' });
    const two = await boot(PLAIN, isolated, { tab: 'two' });
    one.d.getElementById('epro-start').click();
    check('first tab starts without a second-tab dependency', runtimeRaw(isolated, 'one', 'AUTO_RUN') === '1');
    check('second tab remains stopped', runtimeRaw(isolated, 'two', 'AUTO_RUN') === '0');
    two.d.getElementById('epro-start').click();
    two.d.getElementById('epro-stop').click();
    check('stopping second tab does not stop first tab', runtimeRaw(isolated, 'one', 'AUTO_RUN') === '1');
    check('second tab has its own stopped state', runtimeRaw(isolated, 'two', 'AUTO_RUN') === '0');
    close(one); close(two);

    console.log('\n=== Single-tab checkpoint/resume path ===');
    const checkpointStore = seedPro('solo', { [sharedKey('ltm_parallel4')]: '0', [runtimeKey('solo', 'AUTO_RUN')]: '1' });
    const solo = await boot(FORM_LIST, checkpointStore, { tab: 'solo' }, 2300);
    const cp = parseRaw(runtimeRaw(checkpointStore, 'solo', 'checkpoint'));
    check('single tab advances without another tab', solo.clicks.some(click => click.text === 'Evaluate Form'));
    check('form counter is tab scoped', parseRaw(runtimeRaw(checkpointStore, 'solo', 'f_i')) === 1, runtimeRaw(checkpointStore, 'solo', 'f_i'));
    check('checkpoint records form-list progress', cp && cp.stage === 'form-list', JSON.stringify(cp));
    close(solo);

    console.log('\n=== Smart Fast and mode guard ===');
    const smartStore = seedPro('smart', { [sharedKey('speed_mode')]: 'smartfast', [runtimeKey('smart', 'AUTO_RUN')]: '1' });
    const smart = await boot(EVAL_PAGE, smartStore, { tab: 'smart' }, 4300);
    check('Smart Fast fills clarification', smart.d.getElementById('evalNonCompRemarks').value === 'Accepted');
    check('Smart Fast checks acceptance', smart.d.getElementById('techQualify').checked === true);
    check('Smart Fast submit delay is non-zero and submits', smart.clicks.some(click => click.id === 'btnPost'), `clicks=${JSON.stringify(smart.clicks)}`);
    close(smart);
    const guardStore = seedPro('guard', { [sharedKey('speed_mode')]: 'fast', [runtimeKey('guard', 'AUTO_RUN')]: '1' });
    const guard = await boot(OTM_EVAL_PAGE, guardStore, { tab: 'guard' }, 2300);
    check('wrong method stops current tab only', runtimeRaw(guardStore, 'guard', 'AUTO_RUN') === '0');
    check('mode guard is visible', guard.d.getElementById('epro-flash').textContent.includes('OTM tender detected'));
    check('mode guard does not submit', guard.submits.length === 0);
    close(guard);

    console.log('\n=== LTM Parallel-4 controller dispatch ===');
    const parentId = 'parent';
    const windowNames = Array.from({ length: 4 }, (_, i) => `epro_shahin_parallel_${parentId}_${i + 1}`);
    const parallelStore = seedPro(parentId, {
        [sharedKey('ltm_parallel4')]: '1',
        [runtimeKey(parentId, 'AUTO_RUN')]: '1',
        [sharedKey(`parallel_window_names_${parentId}`)]: windowNames,
        [sharedKey(`parallel_windows_ready_${parentId}`)]: '1'
    });
    const parent = await boot(FORM_LIST, parallelStore, { tab: parentId }, 2300);
    check('controller opens exactly four worker tabs', parent.openCalls.length === 4, JSON.stringify(parent.openCalls));
    check('worker URLs carry job and slot context', parent.openCalls.every((call, i) => call.url.includes('epro_parallel=1') && call.url.includes(`slot=${i + 1}`)));
    const jobs = Object.keys(parallelStore).filter(key => key.includes('_parallel_job_') && !key.includes('_worker_'));
    check('controller creates one shared parallel job', jobs.length === 1, JSON.stringify(jobs));
    const job = jobs.length ? parseRaw(parallelStore[jobs[0]]) : null;
    check('parallel job requires exactly four forms', job && job.formCount === 4 && job.forms.length === 4);

    console.log('\n=== LTM Parallel-4 worker completion ===');
    let workerContext = null;
    if (job) workerContext = { jobId: job.id, slot: 1, controllerTabId: parentId };
    const workerUrl = job ? `${job.forms[0].url}#epro_parallel=1&job=${encodeURIComponent(job.id)}&slot=1&controller=${parentId}` : 'https://www.eprocure.gov.bd/form/1';
    const worker = await boot(EVAL_PAGE, parallelStore, { tab: 'worker1', url: workerUrl, parallelContext: workerContext }, 4300);
    check('worker fills its assigned form', worker.d.getElementById('evalNonCompRemarks').value === 'Accepted');
    check('worker submits its assigned form', worker.clicks.some(click => click.id === 'btnPost'), `clicks=${JSON.stringify(worker.clicks)}`);
    const workerState = job ? parseRaw(parallelStore[sharedKey(`parallel_worker_${job.id}_1`)]) : null;
    check('worker records submitting checkpoint', workerState && workerState.state === 'submitting', JSON.stringify(workerState));
    close(worker);
    const workerReturn = job ? await boot(FORM_LIST, parallelStore, { tab: 'worker1', url: workerUrl, parallelContext: workerContext }, 450) : null;
    check('completed worker requests its own tab close', workerReturn && workerReturn.w.__EPRO_WORKER_CLOSE_REQUESTED === true);
    close(workerReturn);
    if (job) {
        parallelStore[sharedKey(`parallel_worker_${job.id}_1`)] = { slot: 1, state: 'done', heartbeatAt: Date.now(), updatedAt: Date.now() };
        for (let slot = 2; slot <= 4; slot++) parallelStore[sharedKey(`parallel_worker_${job.id}_${slot}`)] = { slot, state: 'done', heartbeatAt: Date.now(), updatedAt: Date.now() };
        await wait(2300);
        const doneJob = parseRaw(parallelStore[jobs[0]]);
        check('controller waits for all four then marks job done', doneJob && doneJob.status === 'done', JSON.stringify(doneJob));
        check('controller records four completed forms', parseRaw(runtimeRaw(parallelStore, parentId, 'f_i')) === 4, runtimeRaw(parallelStore, parentId, 'f_i'));
        check('controller refreshes form-list state before leaving', doneJob && doneJob.refreshedAt && doneJob.formListCheck);
        check('controller requests contractor-list navigation', parent.w.__EPRO_NAVIGATION_REQUESTED === true);
    }
    close(parent);

    console.log('\n=== Edit-based contractor list compatibility ===');
    const editAutoStore = seedPro('editAuto', { [runtimeKey('editAuto', 'AUTO_RUN')]: '1' });
    const editAuto = await boot(EDIT_TENDER_LIST, editAutoStore, { tab: 'editAuto' }, 2300);
    check('evaluation automation does not use Edit as its contractor action', !editAuto.clicks.some(click => click.text === 'Edit'), JSON.stringify(editAuto.clicks));
    check('Edit-only partial list stops without starting a new evaluation', runtimeRaw(editAutoStore, 'editAuto', 'AUTO_RUN') === '0');
    close(editAuto);
    const mixedAutoStore = seedPro('mixedAuto', { [runtimeKey('mixedAuto', 'AUTO_RUN')]: '1' });
    const mixedAuto = await boot(MIXED_TENDER_LIST, mixedAutoStore, { tab: 'mixedAuto' }, 2300);
    check('evaluation automation selects only the fresh Evaluate Tenderer link', mixedAuto.clicks.some(click => click.id === 'fresh-evaluate') && !mixedAuto.clicks.some(click => click.text === 'Edit'), JSON.stringify(mixedAuto.clicks));
    close(mixedAuto);
    const editVerifyStore = seedPro('editVerify', { [runtimeKey('editVerify', 'AUTO_RUN')]: '0' });
    const editVerify = await boot(EDIT_TENDER_LIST, editVerifyStore, {
        tab: 'editVerify',
        fetchPages: { '/contractor/14': VERIFY_COMPLETE_FORM_LIST, '/contractor/15': VERIFY_COMPLETE_FORM_LIST }
    }, 350);
    editVerify.d.getElementById('epro-verify-all').click();
    await wait(300);
    const editSummary = parseRaw(runtimeRaw(editVerifyStore, 'editVerify', 'VERIFY_SUMMARY'), null);
    check('Verify All recognizes every Edit link', parseRaw(runtimeRaw(editVerifyStore, 'editVerify', 'VERIFY_TOTAL')) === 2);
    check('Verify All fast-fetches Edit pages without navigation delay', editSummary && editSummary.total === 2 && editSummary.complete === 2, JSON.stringify(editSummary));
    check('fast Edit verification stays on the contractor list', editVerify.w.__EPRO_NAVIGATION_REQUESTED !== true);
    close(editVerify);

    console.log('\n=== Verify All fast contractor traversal ===');
    const verifyStore = seedPro('verify', { [runtimeKey('verify', 'AUTO_RUN')]: '0' });
    const verifyList = await boot(VERIFY_TENDER_LIST, verifyStore, { tab: 'verify', url: 'https://www.eprocure.gov.bd/tenderers' }, 350);
    verifyList.d.getElementById('epro-verify-all').click();
    await wait(180);
    const verifyTargets = parseRaw(runtimeRaw(verifyStore, 'verify', 'VERIFY_TARGETS'), []);
    check('Verify All captures every contractor link', verifyTargets.length === 2, JSON.stringify(verifyTargets));
    check('Verify All starts without random delay', runtimeRaw(verifyStore, 'verify', 'VERIFY_RUN') === '1');
    check('Verify All immediately requests first contractor page', verifyList.w.__EPRO_NAVIGATION_URL.includes('/contractor/1'));
    close(verifyList);
    const verifyForm1 = await boot(VERIFY_COMPLETE_FORM_LIST, verifyStore, { tab: 'verify', url: 'https://www.eprocure.gov.bd/contractor/1' }, 350);
    const verifyResults1 = parseRaw(runtimeRaw(verifyStore, 'verify', 'VERIFY_RESULTS'), []);
    check('Verify All marks four completed forms as complete', verifyResults1[0] && verifyResults1[0].completeAll === true, JSON.stringify(verifyResults1[0]));
    check('Verify All returns to contractor list after each page', verifyForm1.w.__EPRO_NAVIGATION_URL.includes('/tenderers'));
    close(verifyForm1);
    const verifyList2 = await boot(VERIFY_TENDER_LIST, verifyStore, { tab: 'verify', url: 'https://www.eprocure.gov.bd/tenderers' }, 350);
    check('Verify All advances to the second contractor', verifyList2.w.__EPRO_NAVIGATION_URL.includes('/contractor/2'));
    close(verifyList2);
    const verifyForm2 = await boot(VERIFY_PENDING_FORM_LIST, verifyStore, { tab: 'verify', url: 'https://www.eprocure.gov.bd/contractor/2' }, 350);
    const verifyResults2 = parseRaw(runtimeRaw(verifyStore, 'verify', 'VERIFY_RESULTS'), []);
    check('Verify All reports pending forms', verifyResults2[1] && verifyResults2[1].completeAll === false && verifyResults2[1].pendingCount === 4, JSON.stringify(verifyResults2[1]));
    close(verifyForm2);
    const verifyFinish = await boot(VERIFY_TENDER_LIST, verifyStore, { tab: 'verify', url: 'https://www.eprocure.gov.bd/tenderers' }, 350);
    const verifySummary = parseRaw(runtimeRaw(verifyStore, 'verify', 'VERIFY_SUMMARY'), null);
    check('Verify All finishes after every contractor page', runtimeRaw(verifyStore, 'verify', 'VERIFY_RUN') === '0' && verifySummary && verifySummary.total === 2);
    check('Verify All summary distinguishes complete and incomplete contractors', verifySummary && verifySummary.complete === 1 && verifySummary.incomplete.length === 1);
    close(verifyFinish);

    console.log('\n=== Parallel-4 exact-four safety gate ===');
    const shapeStore = seedPro('shape', { [sharedKey('ltm_parallel4')]: '1', [runtimeKey('shape', 'AUTO_RUN')]: '1' });
    const shape = await boot(FIVE_FORM_LIST, shapeStore, { tab: 'shape' }, 2300);
    check('more than four forms stops instead of skipping/guessing', runtimeRaw(shapeStore, 'shape', 'AUTO_RUN') === '0');
    check('shape warning is visible', shape.d.getElementById('epro-flash').textContent.includes('requires exactly 4 forms'));
    close(shape);

    console.log('\n=== Hardware fingerprint compatibility ===');
    const hardwareA = { platform: 'Win32', cpu: 8, ram: 8, lang: 'en-US', width: 1920, height: 1080, gpu: 'ANGLE (Intel, Intel(R) UHD Graphics 620 Direct3D11, D3D11-27.20.100.9316)' };
    const hardwareB = { platform: 'Win32', cpu: 8, ram: 8, lang: 'en-US', width: 1920, height: 1080, gpu: 'ANGLE (Intel, Intel(R) UHD Graphics 620 Direct3D11, D3D11-27.20.100.9651)' };
    const hwA1 = await boot(PLAIN, {}, { tab: 'hwA1', hardware: hardwareA });
    const hwAId = hwA1.d.getElementById('epro-device-id')?.textContent.trim() || '';
    const hwA2 = await boot(PLAIN, {}, { tab: 'hwA2', hardware: hardwareA });
    const hwAId2 = hwA2.d.getElementById('epro-device-id')?.textContent.trim() || '';
    const hwB = await boot(PLAIN, {}, { tab: 'hwB', hardware: hardwareB });
    const hwBId = hwB.d.getElementById('epro-device-id')?.textContent.trim() || '';
    check('same hardware produces a stable device id', hwAId && hwAId === hwAId2, `${hwAId} vs ${hwAId2}`);
    check('driver change produces a different device id', hwAId !== hwBId, `${hwAId} vs ${hwBId}`);
    check('device id keeps SHAHIN format', /^SHAHIN-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(hwAId), hwAId);
    check('random legacy device_id is not created', !Object.keys(hwA1.shared).some(key => key === sharedKey('device_id')));
    const sameHardwareLicensed = seedPro('hwLicensed');
    sameHardwareLicensed[sharedKey('license_key')] = makeKey(hwAId);
    sameHardwareLicensed[sharedKey('license_device')] = hwAId;
    const hwLicensed = await boot(PLAIN, sameHardwareLicensed, { tab: 'hwLicensed', hardware: hardwareA });
    check('valid hardware-bound lifetime key opens the panel', !!hwLicensed.d.getElementById('epro-pro-panel'));
    const hwChanged = await boot(PLAIN, {}, { tab: 'hwChanged', hardware: hardwareB });
    hwChanged.d.getElementById('epro-key-input').value = makeKey(hwAId);
    hwChanged.d.getElementById('epro-activate-btn').click();
    await wait(250);
    check('different hardware rejects the old key during activation', !hwChanged.shared[sharedKey('license_key')]);
    close(hwA1); close(hwA2); close(hwB); close(hwLicensed); close(hwChanged);

    console.log('\n=== Remote license policy ===');
    const offlineStore = seedPro('offline');
    const offline = await boot(PLAIN, offlineStore, { tab: 'offline', remote: 'offline' }, 3600);
    check('temporary remote failure keeps local lifetime panel usable', !!offline.d.getElementById('epro-pro-panel'));
    check('offline state is logged', offline.d.getElementById('epro-log').textContent.includes('unavailable'));
    close(offline);
    const revokedStore = seedPro('revoked');
    const revoked = await boot(PLAIN, revokedStore, { tab: 'revoked', remote: 'revoked' }, 350);
    check('confirmed remote revoke blocks with gate', !!revoked.d.getElementById('epro-license-gate'));
    close(revoked);

    console.log(`\n==== V1.17 VALIDATION: ${pass} passed, ${fail} failed ====`);
    process.exit(fail ? 1 : 0);
})().catch(error => {
    console.error('TEST ERROR', error);
    process.exit(1);
});
