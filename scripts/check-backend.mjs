import { backendName } from '../server.mjs';
import { callAppsScript, appsScriptConfigured } from '../server/apps-script-client.mjs';
if (backendName() !== 'apps-script') {
  console.log(JSON.stringify({ ready: false, code: 'LEGACY_BACKEND_SELECTED', backend: backendName() }));
  process.exitCode = 2;
} else if (!appsScriptConfigured()) {
  console.log(JSON.stringify({ ready: false, code: 'GOOGLE_BACKEND_NOT_CONFIGURED' }));
  process.exitCode = 2;
} else {
  try {
    const result = await callAppsScript('health');
    console.log(JSON.stringify({ ready: result.ready === true, backend: 'apps-script', remainingEmailRecipients: result.remainingEmailRecipients }, null, 2));
    if (!result.ready) process.exitCode = 2;
  } catch { console.log(JSON.stringify({ ready: false, code: 'GOOGLE_BACKEND_UNAVAILABLE' })); process.exitCode = 2; }
}
