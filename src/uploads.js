let backendPromise;
async function usesChunkedUploads() {
  backendPromise ||= fetch('/api/backend', { credentials: 'same-origin' }).then(async response => {
    if (!response.ok) return false;
    return (await response.json()).chunkedUploads === true;
  });
  return backendPromise;
}

export async function prepareSubmission(formData, kind, onProgress = () => {}) {
  const key = kind === 'cv' ? 'cv' : 'prescription';
  const file = formData.get(key);
  if (!(file instanceof File) || !file.size || !await usesChunkedUploads()) return { body: formData, headers: {} };
  const maximum = kind === 'cv' ? 5 * 1024 * 1024 : 8 * 1024 * 1024;
  if (file.size > maximum) throw new Error(`The file must be ${kind === 'cv' ? 5 : 8} MiB or smaller.`);
  const request = async (path, options) => {
    const response = await fetch(path, { credentials: 'same-origin', ...options, headers: { 'X-GIMS-Request': '1', ...options.headers } });
    let result;
    try { result = await response.json(); } catch { throw new Error('The upload service did not respond correctly. Please try again.'); }
    if (!response.ok) throw new Error(result.error || 'The private upload could not be completed.');
    return result;
  };
  onProgress('Preparing private upload…');
  const { token, chunkBytes } = await request('/api/uploads/start', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, filename: file.name, size: file.size })
  });
  if (!/^[a-f0-9]{64}$/.test(token || '') || chunkBytes !== 512 * 1024) throw new Error('Invalid upload service response.');
  for (let index = 0, offset = 0; offset < file.size; index++, offset += chunkBytes) {
    onProgress(`Uploading private file… ${Math.round(offset / file.size * 100)}%`);
    const chunk = file.slice(offset, offset + chunkBytes);
    // One safe retry of the same indexed chunk; backend rejects different content.
    try { await request(`/api/uploads/${token}/chunks/${index}`, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: chunk }); }
    catch { await request(`/api/uploads/${token}/chunks/${index}`, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: chunk }); }
  }
  const fields = Object.fromEntries([...formData.entries()].filter(([, value]) => typeof value === 'string'));
  fields.uploadToken = token;
  onProgress('Recording your submission…');
  return { body: JSON.stringify(fields), headers: { 'Content-Type': 'application/json' } };
}
