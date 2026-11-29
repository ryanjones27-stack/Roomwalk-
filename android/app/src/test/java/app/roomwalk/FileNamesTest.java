package app.roomwalk;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class FileNamesTest {
    @Test public void ordinaryNamesPassThrough() {
        assertEquals("sample-room.zip", FileNames.sanitize("sample-room.zip"));
        assertEquals("sample-room-panorama.jpg", FileNames.sanitize("sample-room-panorama.jpg"));
        assertEquals("My room.zip", FileNames.sanitize("My room.zip"));
        assertEquals("room_2.svg", FileNames.sanitize("room_2.svg"));
    }

    @Test public void foldersAndTraversalAreRemoved() {
        assertEquals("passwd.zip", FileNames.sanitize("../../etc/passwd.zip"));
        assertEquals("evil.jpg", FileNames.sanitize("..\\..\\evil.jpg"));
        assertEquals("a.png", FileNames.sanitize("/sdcard/Download/a.png"));
        assertFalse(FileNames.sanitize("a/b/c.zip").contains("/"));
        assertEquals("roomwalk-file", FileNames.sanitize("../"));
    }

    @Test public void oddCharactersBecomeDashes() {
        assertEquals("room -1-.zip", FileNames.sanitize("room (1).zip"));
        String s = FileNames.sanitize("café\u0000\n<>:\"|?*.zip");
        assertEquals("caf----------.zip", s);
        for (char c : FileNames.sanitize("你好 😀.png").toCharArray()) {
            assertTrue("unexpected character " + (int) c, c < 128);
        }
    }

    @Test public void hiddenAndEmptyNamesAreFixed() {
        assertEquals("hidden.zip", FileNames.sanitize(".hidden.zip"));
        assertEquals("roomwalk-file", FileNames.sanitize(""));
        assertEquals("roomwalk-file", FileNames.sanitize(null));
        assertEquals("roomwalk-file", FileNames.sanitize("..."));
        assertEquals("roomwalk-file.zip", FileNames.sanitize(".zip"));
        assertEquals("roomwalk-file.jpg", FileNames.sanitize("***.jpg"));
        assertEquals("a.zip", FileNames.sanitize("a..zip"));
        assertEquals("noext", FileNames.sanitize("noext."));
    }

    @Test public void extensionIsLowerCasedAndLongNamesAreCut() {
        assertEquals("room.zip", FileNames.sanitize("room.ZIP"));
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < 400; i++) b.append('a');
        String s = FileNames.sanitize(b + ".zip");
        assertEquals(FileNames.MAX_BASE_LENGTH + 4, s.length());
        assertTrue(s.endsWith(".zip"));
    }

    @Test public void onlyTheFilesRoomwalkMakesAreAccepted() {
        assertEquals("application/zip", FileNames.mimeFor("a.zip"));
        assertEquals("image/jpeg", FileNames.mimeFor("a.jpg"));
        assertEquals("image/jpeg", FileNames.mimeFor("a.JPEG"));
        assertEquals("image/png", FileNames.mimeFor("a.png"));
        assertEquals("image/svg+xml", FileNames.mimeFor("a.svg"));
        assertEquals("text/plain", FileNames.mimeFor("README.txt"));
        assertNull(FileNames.mimeFor("run.apk"));
        assertNull(FileNames.mimeFor("script.sh"));
        assertNull(FileNames.mimeFor("noextension"));
        assertNull(FileNames.mimeFor("trailing."));
        assertNull(FileNames.mimeFor(FileNames.sanitize("../evil.apk")));
        assertNull(FileNames.mimeFor(FileNames.sanitize("evil.zip.exe")));
        assertNull(FileNames.mimeFor(FileNames.sanitize("evil.<>")));
    }
}
