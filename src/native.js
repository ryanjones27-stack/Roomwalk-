// The Android app wraps this page in a WebView and offers a few helpers as window.RoomwalkNative.
// In a browser none of this exists and `native` is null.
export const native = typeof window !== 'undefined' && window.RoomwalkNative ? window.RoomwalkNative : null;

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(new Error('The file could not be read.'));
    r.readAsDataURL(blob);
  });
}

/** Save a file through the app. Resolves with where it went, such as "Download/Roomwalk/room.zip". */
export async function nativeSave(filename, data) {
  const blob = data instanceof Blob ? data : new Blob([data]);
  const b64 = await blobToBase64(blob);
  const res = String(native.saveFile(filename, blob.type || '', b64));
  if (!res.startsWith('ok:')) throw new Error(res.replace(/^error:/, '').trim() || 'The file could not be saved.');
  return res.slice(3);
}

/** Keep the screen from turning off while capturing. */
export function keepAwake(on) {
  try { if (native && native.keepScreenOn) native.keepScreenOn(!!on); } catch (e) { /* optional */ }
}
