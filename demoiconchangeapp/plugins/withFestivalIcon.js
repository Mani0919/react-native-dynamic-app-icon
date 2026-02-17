const { withAndroidManifest } = require("@expo/config-plugins");

module.exports = function withFestivalIcon(config) {
    return withAndroidManifest(config, async (config) => {
        const manifest = config.modResults;

        const app = manifest.manifest.application[0];

        app["activity-alias"] = app["activity-alias"] || [];

        app["activity-alias"].push({
            $: {
                "android:name": ".FestivalAlias",
                "android:enabled": "false",
                "android:exported": "true",
                "android:icon": "@mipmap/ic_festival",
                "android:targetActivity": ".MainActivity",
            },
            "intent-filter": [
                {
                    action: [{ $: { "android:name": "android.intent.action.MAIN" } }],
                    category: [{ $: { "android:name": "android.intent.category.LAUNCHER" } }],
                },
            ],
        });

        return config;
    });
};
