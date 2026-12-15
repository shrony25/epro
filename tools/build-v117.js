/*
 * Rebuild the private v1.17 personal-test artifact from the readable master source.
 *
 * Prerequisite:
 *   npm install --no-save javascript-obfuscator@4.1.1
 *
 * Run from the repository root:
 *   node tools/build-v117.js
 *
 * Public v1.16 root/download files are intentionally not touched.
 */
const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');

const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'Evaluation-Pro-v1.17-Master-Source.user.js');
const outputPath = path.join(root, 'Evaluation-Pro-v1.17-Test.user.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const marker = '// ==/UserScript==';
const markerIndex = source.indexOf(marker);
if (markerIndex < 0) throw new Error('Userscript metadata header was not found');

const header = source.slice(0, markerIndex + marker.length);
const body = source.slice(markerIndex + marker.length);
const result = JavaScriptObfuscator.obfuscate(body, {
    compact: true,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.75,
    deadCodeInjection: false,
    debugProtection: false,
    disableConsoleOutput: false,
    identifierNamesGenerator: 'hexadecimal',
    log: false,
    numbersToExpressions: true,
    renameGlobals: false,
    selfDefending: false,
    simplify: true,
    splitStrings: true,
    splitStringsChunkLength: 8,
    stringArray: true,
    stringArrayCallsTransform: true,
    stringArrayEncoding: ['base64'],
    stringArrayIndexShift: true,
    stringArrayRotate: true,
    stringArrayShuffle: true,
    stringArrayWrappersCount: 2,
    stringArrayWrappersChainedCalls: true,
    stringArrayWrappersParametersMaxCount: 4,
    stringArrayThreshold: 0.9,
    transformObjectKeys: true,
    unicodeEscapeSequence: false
});

fs.writeFileSync(outputPath, `${header}\n\n${result.getObfuscatedCode()}\n`);
console.log(`Built ${path.relative(root, outputPath)} (${fs.statSync(outputPath).size} bytes)`);
