const test = require('node:test');
const assert = require('node:assert/strict');
const { configureReleaseSigning } = require('../scripts/configure-android-release-signing.cjs');

const sample = [
  'apply plugin: "com.android.application"',
  '',
  'android {',
  '    namespace "com.example.app"',
  '    buildTypes {',
  '        release {',
  '            minifyEnabled false',
  '        }',
  '        debug {',
  '        }',
  '    }',
  '}',
  ''
].join('\n');

test('release signing helper inserts a release config and attaches it to release only', () => {
  const result = configureReleaseSigning(sample);
  assert.match(result, /signingConfigs\s*\{\s*release\s*\{/);
  assert.match(result, /release\s*\{\s*signingConfig signingConfigs\.release/);
  assert.match(result, /debug\s*\{\s*\}/);
  assert.match(result, /ANDROID_KEYSTORE_PATH/);
});

test('release signing helper is idempotent', () => {
  const once = configureReleaseSigning(sample);
  const twice = configureReleaseSigning(once);
  assert.equal(twice, once);
});

test('release signing helper rejects missing or ambiguous buildTypes blocks', () => {
  assert.throws(() => configureReleaseSigning('android { }'), /exactly one Android buildTypes block/);
  assert.throws(() => configureReleaseSigning(sample.replace('    buildTypes {', '    buildTypes {\n    buildTypes {')), /exactly one Android buildTypes block/);
});

test('release signing helper refuses to overwrite an existing signing configuration', () => {
  const existing = sample.replace('    buildTypes {', '    signingConfigs { release { } }\n    buildTypes {');
  assert.throws(() => configureReleaseSigning(existing), /existing signingConfigs block/);
});
