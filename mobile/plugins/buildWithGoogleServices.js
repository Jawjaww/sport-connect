const fs = require('fs');
const path = require('path');

function tryParseJsonLike(content) {
  // Try direct parse
  try {
    return JSON.parse(content);
  } catch (e) {}

  // If it's a JSON-encoded string (e.g. '"{...}"'), parse twice
  try {
    const once = JSON.parse(content);
    if (typeof once === 'string') {
      return JSON.parse(once);
    }
  } catch (e) {}

  // Try to extract first {...} block
  const first = content.indexOf('{');
  const last = content.lastIndexOf('}');
  if (first !== -1 && last !== -1 && last > first) {
    const sub = content.slice(first, last + 1);
    try {
      return JSON.parse(sub);
    } catch (e) {}
  }

  // Still failing
  throw new Error('Invalid JSON content');
}

function normalizeAndWriteJson(outPath, rawContent) {
  const obj = tryParseJsonLike(rawContent);
  const pretty = JSON.stringify(obj, null, 2) + '\n';
  fs.writeFileSync(outPath, pretty, { encoding: 'utf8' });
}

function writeFileIfEnv(projectRoot, filename, rawEnvName, b64EnvName) {
  const outPath = path.join(projectRoot, filename);
  try {
    let from = null;
    if (process.env[b64EnvName]) {
      from = Buffer.from(process.env[b64EnvName], 'base64').toString('utf8');
      console.log(`🔐 Found base64 env ${b64EnvName} for ${filename}`);
    } else if (process.env[rawEnvName]) {
      from = process.env[rawEnvName];
      console.log(`🔐 Found raw env ${rawEnvName} for ${filename}`);
    } else {
      console.log(`ℹ️ No env found for ${filename} (${rawEnvName}/${b64EnvName})`);
      return false;
    }

    // Heuristic: if filename ends with .json, validate/pretty-print JSON to avoid malformed issues
    if (filename.toLowerCase().endsWith('.json')) {
      try {
        normalizeAndWriteJson(outPath, from);
        console.log(`✅ Wrote and validated ${filename}`);
        return true;
      } catch (err) {
        console.warn(`⚠️ ${filename} does not contain valid JSON: ${err.message}`);
        // Still write raw content as fallback (so build error will show full content)
        fs.writeFileSync(outPath, from, { encoding: 'utf8' });
        console.log(`✍️ Wrote raw ${filename} for debugging (was invalid JSON)`);
        return true;
      }
    }

    // For plist (xml), just write the content as-is
    fs.writeFileSync(outPath, from, { encoding: 'utf8' });
    console.log(`🔐 Wrote ${filename}`);
    return true;
  } catch (e) {
    console.warn(`⚠️ Failed to write ${filename}: ${e && e.message}`);
    return false;
  }
}

module.exports = config => {
  // This runs at config-evaluation time (before prebuild mods)
  const projectRoot = process.cwd();

  // Android
  writeFileIfEnv(projectRoot, 'google-services.json', 'GOOGLE_SERVICES_JSON', 'GOOGLE_SERVICES_JSON_B64');

  // iOS
  writeFileIfEnv(projectRoot, 'GoogleService-Info.plist', 'GOOGLE_SERVICE_INFO_PLIST', 'GOOGLE_SERVICE_INFO_PLIST_B64');

  return config;
};
