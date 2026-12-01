const fs = require('node:fs');

function configureReleaseSigning(source) {
  if (typeof source !== 'string' || !source.trim()) {
    throw new Error('Android app/build.gradle is empty or unreadable');
  }

  const buildTypesMatches = [...source.matchAll(/buildTypes\\s*\\{/g)];
  if (buildTypesMatches.length !== 1) {
    throw new Error('Expected exactly one Android buildTypes block');
  }

  if (source.includes('signingConfig signingConfigs.release')) {
    return source;
  }
  if (/signingConfigs\\s*\\{/.test(source)) {
    throw new Error('An existing signingConfigs block needs manual review');
  }

  const buildTypesMatch = buildTypesMatches[0];
  const lineStart = source.lastIndexOf('\\n', buildTypesMatch.index) + 1;
  const indent = source.slice(lineStart, buildTypesMatch.index);
  const signingBlock = [
    'signingConfigs {',
    '    release {',
    '        storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))',
    '        storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")',
    '        keyAlias System.getenv("ANDROID_KEY_ALIAS")',
    '        keyPassword System.getenv("ANDROID_KEY_PASSWORD")',
    '    }',
    '}',
    ''
  ].map((line, index) => index === 0 || index === 8 ? indent + line : indent + '    ' + line).join('\\n');

  let configured = source.slice(0, buildTypesMatch.index) + signingBlock + source.slice(buildTypesMatch.index);
  const releasePattern = /(buildTypes\\s*\\{\\s*release\\s*\\{)/;
  const releaseMatches = [...configured.matchAll(new RegExp(releasePattern.source, 'g'))];
  if (releaseMatches.length !== 1) {
    throw new Error('Expected exactly one release build type inside buildTypes');
  }
  configured = configured.replace(releasePattern, '$1\\n            signingConfig signingConfigs.release');
  return configured;
}

if (require.main === module) {
  const gradlePath = process.argv[2] || 'android/app/build.gradle';
  const original = fs.readFileSync(gradlePath, 'utf8');
  const configured = configureReleaseSigning(original);
  fs.writeFileSync(gradlePath, configured);
}

module.exports = { configureReleaseSigning };
