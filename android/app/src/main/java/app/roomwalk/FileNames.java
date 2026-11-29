package app.roomwalk;

import java.util.Locale;

/**
 * Turns whatever the page asks to save into a safe file name and a MIME type.
 * Plain Java with no Android classes, so it is unit tested on the JVM.
 */
final class FileNames {
    static final int MAX_BASE_LENGTH = 100;

    private FileNames() {}

    /** A plain file name: no folders, no odd characters, never empty, extension in lower case. */
    static String sanitize(String raw) {
        String s = raw == null ? "" : raw;
        int cut = Math.max(s.lastIndexOf('/'), s.lastIndexOf('\\'));
        if (cut >= 0) s = s.substring(cut + 1);

        StringBuilder b = new StringBuilder(s.length());
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            boolean ok = (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9')
                    || c == '.' || c == '-' || c == '_' || c == ' ';
            b.append(ok ? c : '-');
        }
        s = b.toString().trim();

        String ext = extensionOf(s);
        String base = ext.isEmpty() ? s : s.substring(0, s.length() - ext.length() - 1);
        base = base.replaceAll("^[ .]+|[ .]+$", ""); // no hidden files, no trailing dots or spaces
        if (base.length() > MAX_BASE_LENGTH) base = base.substring(0, MAX_BASE_LENGTH).replaceAll("[ .]+$", "");
        if (base.replace("-", "").replace("_", "").trim().isEmpty()) base = "roomwalk-file";
        return ext.isEmpty() ? base : base + "." + ext;
    }

    /** Lower-case extension without the dot, or "" when there is none. */
    static String extensionOf(String name) {
        int dot = name.lastIndexOf('.');
        if (dot < 0 || dot == name.length() - 1) return "";
        return name.substring(dot + 1).toLowerCase(Locale.ROOT);
    }

    /** MIME type for the kinds of file Roomwalk produces, or null for anything else (which is refused). */
    static String mimeFor(String name) {
        switch (extensionOf(name)) {
            case "zip": return "application/zip";
            case "jpg":
            case "jpeg": return "image/jpeg";
            case "png": return "image/png";
            case "svg": return "image/svg+xml";
            case "txt": return "text/plain";
            default: return null;
        }
    }
}
