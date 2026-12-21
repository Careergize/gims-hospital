import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

export function googleFixture() {
  const properties = new Map([['GIMS_BRIDGE_TOKEN', 'a'.repeat(64)]]), files = new Map(), sheets = new Map(), messages = [];
  let quota = 100, throwMail = false, sharing = false;
  function sheet() {
    const rows = [];
    return { rows, appendRow(values) { rows.push([...values]); }, setFrozenRows() {}, hideColumns() {}, getLastRow() { return rows.length; }, deleteRow(row) { rows.splice(row - 1, 1); },
      getRange(row, column, height, width) { return { getValues: () => rows.slice(row - 1, row - 1 + height).map(value => value.slice(column - 1, column - 1 + width)),
        setValues(values) { values.forEach((value, index) => { rows[row - 1 + index] ||= []; rows[row - 1 + index].splice(column - 1, width, ...value); }); } }; } };
  }
  function blob(bytes, mime = 'application/octet-stream', name = '') {
    return { getBytes: () => [...Buffer.from(bytes)], getContentType: () => mime, getName: () => name };
  }
  function resource(value = blob([])) {
    const id = randomUUID();
    const item = { id, trashed: false, getId: () => id, getBlob: () => value, getSharingAccess: () => sharing ? 'ANYONE' : 'PRIVATE', getEditors: () => [], getViewers: () => [], setTrashed(value) { this.trashed = value; }, createFile: value => resource(value) };
    files.set(id, item); return item;
  }
  const spreadsheetFile = resource();
  const spreadsheet = { getId: spreadsheetFile.getId, getSheetByName: name => sheets.get(name), insertSheet(name) { const result = sheet(); sheets.set(name, result); return result; } };
  const context = vm.createContext({
    console, Buffer, Date, JSON, Math,
    PropertiesService: { getScriptProperties: () => ({ getProperty: key => properties.get(key), setProperty: (key, value) => properties.set(key,value) }) },
    SpreadsheetApp: { create: () => spreadsheet, openById: () => spreadsheet, flush() {} },
    DriveApp: { Access: { PRIVATE: 'PRIVATE' }, createFolder: () => resource(), getFileById: id => { if (!files.has(id)) throw Error('Missing file'); return files.get(id); }, getFolderById: id => files.get(id) },
    ScriptApp: { getProjectTriggers: () => [], newTrigger: () => ({ timeBased: () => ({ everyHours: () => ({ create() {} }) }) }) },
    Utilities: { getUuid: randomUUID, base64Decode: text => [...Buffer.from(text,'base64')], base64Encode: bytes => Buffer.from(bytes).toString('base64'), newBlob: blob },
    ContentService: { MimeType: { JSON: 'JSON' }, createTextOutput: text => ({ text, setMimeType() { return this; } }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    MailApp: { getRemainingDailyQuota: () => quota, sendEmail(message) { if (throwMail) throw Error('Synthetic mail transport failure'); messages.push(message); quota -= message.cc ? 2 : 1; } }
  });
  vm.runInContext(readFileSync(new URL('../../apps-script/Code.gs',import.meta.url),'utf8'), context);
  context.setupGims();
  const envelope = (action, data = {}, token = 'a'.repeat(64)) => JSON.parse(context.doPost({ postData: { contents: JSON.stringify({ version:1, token, action, data }) } }).text);
  const call = async (action, data = {}) => {
    const result = envelope(action,data);
    if (!result.ok) { const error = new Error('Synthetic Google backend error'); error.status = result.status; throw error; }
    return result.data;
  };
  const records = name => (sheets.get(name)?.rows || []).slice(1).map(row=>JSON.parse(row[1]));
  return { context, call, envelope, records, files, sheets, messages, properties, setQuota(value) { quota=value; }, failMail(value) { throwMail=value; }, setSharing(value) { sharing=value; } };
}
