package com.gom.globalonlinemarket;

import android.app.Activity;
import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Native Capacitor plugin for sharing GOM invitation text links and the installed APK file.
 * Copies context.applicationInfo.sourceDir into cacheDir/apk_share/<APP_NAME>.apk, exposes it
 * via FileProvider, and opens Android's system share sheet with read permission granted.
 * Falls back to plain-text sharing if preparing the APK fails.
 */
@CapacitorPlugin(name = "InviteShare")
public class InviteSharePlugin extends Plugin {

    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    @PluginMethod
    public void shareText(PluginCall call) {
        String text = call.getString("text", "");
        String title = call.getString("title", "Share Invitation");
        if (text == null || text.trim().isEmpty()) {
            call.reject("Share text cannot be empty.");
            return;
        }
        launchTextShare(text, title, call, false);
    }

    @PluginMethod
    public void shareInstalledApk(PluginCall call) {
        String message = call.getString("message", "");
        String apkFileName = call.getString("apkFileName", "GOM.apk");
        String title = call.getString("title", "Share GOM APK");

        if (apkFileName == null || !apkFileName.matches("^[A-Za-z0-9._-]+\\.apk$")) {
            apkFileName = "GOM.apk";
        }
        final String safeFileName = apkFileName;

        executor.execute(() -> {
            Context context = getContext();
            Activity activity = getActivity();
            if (context == null || activity == null) {
                call.reject("Activity unavailable.");
                return;
            }

            try {
                String sourceDir = context.getApplicationInfo().sourceDir;
                if (sourceDir == null || sourceDir.trim().isEmpty()) {
                    throw new IllegalStateException("Installed APK path unavailable.");
                }
                File sourceApk = new File(sourceDir);
                if (!sourceApk.exists() || !sourceApk.canRead()) {
                    throw new IllegalStateException("Installed APK cannot be read.");
                }

                File shareDir = new File(context.getCacheDir(), "apk_share");
                if (!shareDir.exists() && !shareDir.mkdirs()) {
                    throw new IllegalStateException("Unable to create apk_share cache directory.");
                }

                File targetApk = new File(shareDir, safeFileName);
                try (InputStream in = new FileInputStream(sourceApk);
                     OutputStream out = new FileOutputStream(targetApk, false)) {
                    byte[] buffer = new byte[64 * 1024];
                    int bytesRead;
                    while ((bytesRead = in.read(buffer)) != -1) {
                        out.write(buffer, 0, bytesRead);
                    }
                    out.flush();
                }

                String authority = context.getPackageName() + ".fileprovider";
                Uri contentUri = FileProvider.getUriForFile(context, authority, targetApk);

                activity.runOnUiThread(() -> {
                    try {
                        Intent shareIntent = new Intent(Intent.ACTION_SEND);
                        shareIntent.setType("application/vnd.android.package-archive");
                        shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                        if (message != null && !message.isEmpty()) {
                            shareIntent.putExtra(Intent.EXTRA_TEXT, message);
                        }
                        shareIntent.setClipData(ClipData.newRawUri("APK", contentUri));
                        shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                        Intent chooser = Intent.createChooser(shareIntent, title);
                        chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        activity.startActivity(chooser);

                        JSObject result = new JSObject();
                        result.put("shared", true);
                        result.put("usedFallback", false);
                        call.resolve(result);
                    } catch (Exception uiErr) {
                        launchTextShare(message, title, call, true);
                    }
                });
            } catch (Exception prepErr) {
                activity.runOnUiThread(() -> launchTextShare(message, title, call, true));
            }
        });
    }

    private void launchTextShare(String text, String title, PluginCall call, boolean usedFallback) {
        Activity activity = getActivity();
        if (activity == null) {
            call.reject("Activity unavailable.");
            return;
        }
        activity.runOnUiThread(() -> {
            try {
                Intent intent = new Intent(Intent.ACTION_SEND);
                intent.setType("text/plain");
                intent.putExtra(Intent.EXTRA_TEXT, text);
                Intent chooser = Intent.createChooser(intent, title);
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(chooser);

                JSObject result = new JSObject();
                result.put("shared", true);
                result.put("usedFallback", usedFallback);
                call.resolve(result);
            } catch (Exception e) {
                call.reject("Unable to open share sheet.");
            }
        });
    }

    @Override
    protected void handleOnDestroy() {
        super.handleOnDestroy();
        executor.shutdownNow();
    }
}
