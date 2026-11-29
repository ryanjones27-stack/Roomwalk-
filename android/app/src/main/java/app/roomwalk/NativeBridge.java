package app.roomwalk;

import android.app.Activity;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;

import java.io.IOException;
import java.util.Base64;

/**
 * What the page can ask the app to do, as window.RoomwalkNative. The WebView only ever loads the app's own files,
 * and the file types and names accepted here are restricted anyway.
 * These methods run on a background thread, which is what we want for writing files.
 */
final class NativeBridge {
    private final Activity activity;

    NativeBridge(Activity activity) {
        this.activity = activity;
    }

    /** Saves base64 data under Downloads/Roomwalk. Returns "ok:<where>" or "error:<reason>". */
    @JavascriptInterface
    public String saveFile(String filename, String mimeHint, String base64) {
        try {
            String name = FileNames.sanitize(filename);
            String mime = FileNames.mimeFor(name);
            if (mime == null) return "error:This kind of file cannot be saved.";
            byte[] bytes = Base64.getDecoder().decode(base64 == null ? "" : base64);
            if (bytes.length == 0) return "error:The file is empty.";
            return "ok:" + FileSaver.saveToDownloads(activity, name, mime, bytes);
        } catch (IllegalArgumentException e) {
            return "error:The file data was damaged.";
        } catch (IOException e) {
            return "error:" + (e.getMessage() == null ? "The file could not be saved." : e.getMessage());
        } catch (RuntimeException e) {
            return "error:The file could not be saved.";
        }
    }

    /** Stops the screen turning off while a capture is under way. */
    @JavascriptInterface
    public void keepScreenOn(final boolean on) {
        activity.runOnUiThread(() -> {
            Window w = activity.getWindow();
            if (on) w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else w.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        });
    }
}
