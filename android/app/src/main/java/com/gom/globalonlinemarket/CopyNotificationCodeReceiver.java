package com.gom.globalonlinemarket;

import android.content.BroadcastReceiver;
import android.content.ClipData;
import android.content.ClipDescription;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.PersistableBundle;
import android.widget.Toast;

/**
 * BroadcastReceiver invoked when the user taps the "Copy Code" action button
 * on a GOM notification (e.g., temporary recovery password).
 */
public class CopyNotificationCodeReceiver extends BroadcastReceiver {

    public static final String EXTRA_COPY_TEXT = "copy_text";
    public static final String EXTRA_NOTIFICATION_ID = "notification_id";
    public static final String EXTRA_NOTIFICATION_TAG = "notification_tag";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) {
            return;
        }

        String copyText = intent.getStringExtra(EXTRA_COPY_TEXT);
        if (copyText == null || copyText.trim().isEmpty()) {
            return;
        }

        try {
            ClipboardManager clipboard =
                    (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
            if (clipboard != null) {
                ClipData clip = ClipData.newPlainText("GOM Code", copyText.trim());
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    PersistableBundle extras = new PersistableBundle();
                    extras.putBoolean(ClipDescription.EXTRA_IS_SENSITIVE, true);
                    clip.getDescription().setExtras(extras);
                }
                clipboard.setPrimaryClip(clip);
                Toast.makeText(context, "Code copied to clipboard", Toast.LENGTH_SHORT).show();
            }
        } catch (Exception ignored) {
            Toast.makeText(context, "Unable to copy code", Toast.LENGTH_SHORT).show();
        }
    }
}
