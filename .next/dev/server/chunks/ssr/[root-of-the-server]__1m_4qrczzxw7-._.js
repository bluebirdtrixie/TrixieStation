module.exports=[(()=>{"use strict";return["[project]/src/app/[locale]/neighbors/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NeighborsPage,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2d$CcNV3XAK$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__t__as__hasLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/core-CcNV3XAK.js [app-rsc] (ecmascript) <export t as hasLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/getTranslations.js [app-rsc] (ecmascript) <export default as getTranslations>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$RequestLocaleCache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__setCachedRequestLocale__as__setRequestLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/RequestLocaleCache.js [app-rsc] (ecmascript) <export setCachedRequestLocale as setRequestLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbors$2d$directory$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/neighbors-directory.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/routing.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/neighbors.json.[json].cjs [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const neighborRecords = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"];
async function generateMetadata({ params }) {
    const { locale } = await params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2d$CcNV3XAK$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__t__as__hasLocale$3e$__["hasLocale"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["routing"].locales, locale)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__["getTranslations"])({
        locale,
        namespace: "home"
    });
    const title = t("categories.neighbors.title");
    const description = t("categories.neighbors.description");
    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/neighbors`,
            languages: {
                en: "/en/neighbors",
                id: "/id/neighbors",
                ja: "/ja/neighbors"
            }
        },
        openGraph: {
            title,
            description,
            locale,
            type: "website"
        }
    };
}
async function NeighborsPage({ params, searchParams }) {
    const [{ locale: requestedLocale }, queryParams] = await Promise.all([
        params,
        searchParams
    ]);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2d$CcNV3XAK$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__t__as__hasLocale$3e$__["hasLocale"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["routing"].locales, requestedLocale)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const locale = requestedLocale;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$RequestLocaleCache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__setCachedRequestLocale__as__setRequestLocale$3e$__["setRequestLocale"])(locale);
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__["getTranslations"])({
        locale,
        namespace: "home"
    });
    const title = t("categories.neighbors.title");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "neighbors-page page-shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "neighbors-page-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "eyebrow",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "section-title",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "section-description",
                        children: t("categories.neighbors.description")
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbors$2d$directory$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NeighborsDirectory"], {
                initialQuery: typeof queryParams.q === "string" ? queryParams.q : "",
                neighbors: neighborRecords
            }, void 0, false, {
                fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/neighbors-directory.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "NeighborsDirectory",
    ()=>NeighborsDirectory
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const NeighborsDirectory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call NeighborsDirectory() from the server but NeighborsDirectory is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/neighbors-directory.tsx", "NeighborsDirectory");
}),"[project]/src/components/neighbors-directory.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbors$2d$directory$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/neighbors-directory.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbors$2d$directory$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/data/neighbors.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"id\":\"neighbor-dorjelang\",\"slug\":\"dorjelang\",\"name\":{\"en\":\"Dorjelang\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Dorjelang.webp\",\"role\":{\"en\":\"Hatmaker\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":5,\"day\":2,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Caterpillar Fungus Herbal Remedy\"},{\"en\":\"Cloudherder's Hatmaking Chest\"}],\"likes\":[{\"tag\":\"Red\",\"items\":[]},{\"tag\":\"Orange\",\"items\":[]},{\"tag\":\"Natural Fiber\",\"items\":[]},{\"tag\":\"Headwear\",\"items\":[]},{\"tag\":\"Grilled\",\"items\":[]},{\"tag\":\"Romantic\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Beetle\",\"items\":[]},{\"tag\":\"Metal\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-elsasani\",\"slug\":\"elsasani\",\"name\":{\"en\":\"Elsasani\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Elsasani.webp\",\"role\":{\"en\":\"Starsea Racer\"},\"birthday\":{\"month\":2,\"day\":14,\"status\":\"confirmed\"},\"hasGifting\":false,\"alias\":\"Sani\",\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-frostia\",\"slug\":\"frostia\",\"name\":{\"en\":\"Frostia\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Frostia.webp\",\"role\":{\"en\":\"Mystic Scholar\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":9,\"day\":9,\"status\":\"unverified\"},\"hasGifting\":true,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-glenn\",\"slug\":\"glenn\",\"name\":{\"en\":\"Glenn\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Glenn.webp\",\"role\":{\"en\":\"Shopkeeper\"},\"birthday\":{\"month\":5,\"day\":1,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-harpeno\",\"slug\":\"harpeno\",\"name\":{\"en\":\"Harpeno\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Harpeno.webp\",\"role\":{\"en\":\"Starsea Patrol Officer\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":12,\"day\":7,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Harborlight Signal Mood Light\"},{\"en\":\"Carapulcra Stew\"},{\"en\":\"Harborlight Charging Bookcase\"},{\"en\":\"EV Charging Station\"}],\"likes\":[{\"tag\":\"Stew\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Glasses\",\"items\":[]},{\"tag\":\"Multicolor\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Laptop\",\"items\":[]},{\"tag\":\"Glass\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-heyu\",\"slug\":\"heyu\",\"name\":{\"en\":\"Heyu\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Heyu.webp\",\"role\":{\"en\":\"Hot Spring Innkeeper\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":2,\"day\":15,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Crane of Longevity Calligraphy Set\"},{\"en\":\"Di San Xian\"},{\"en\":\"Leisurely Pause Tea Stove\"},{\"en\":\"Welcoming Pine Seed\"}],\"likes\":[{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"Dessert\",\"items\":[]},{\"tag\":\"Bathtub\",\"items\":[]},{\"tag\":\"Water Features\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Fish\",\"items\":[]},{\"tag\":\"Contains Seafood\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-isaki\",\"slug\":\"isaki\",\"name\":{\"en\":\"Isaki\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Isaki.webp\",\"role\":{\"en\":\"Battle Beetle Trainer\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":7,\"day\":22,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Kabuto Beetle\"},{\"en\":\"Rustic Dog House\"},{\"en\":\"Golden Daikabutomaru Statue\"},{\"en\":\"Kabuto Rice Bun\"}],\"likes\":[{\"tag\":\"Beetle\",\"items\":[]},{\"tag\":\"Yellow\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Street Decor\",\"items\":[]},{\"tag\":\"Sporty\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Aquatic Creatures\",\"items\":[]},{\"tag\":\"Classic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-manna\",\"slug\":\"manna\",\"name\":{\"en\":\"Manna\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Manna.webp\",\"role\":{\"en\":\"Action Actor\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":2,\"day\":22,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Peach Grove Master Wooden Dummy\"},{\"en\":\"Peach Grove Master Plum Blossom Poles\"},{\"en\":\"Professional Projector\"}],\"likes\":[{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Contains Fruit\",\"items\":[]},{\"tag\":\"Slippers\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Recycling\",\"items\":[]},{\"tag\":\"Contains Pepper\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-medowlyn\",\"slug\":\"medowlyn\",\"name\":{\"en\":\"Medowlyn\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Medowlyn.webp\",\"role\":{\"en\":\"Plushie Designer\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":7,\"day\":5,\"status\":\"confirmed\"},\"hasGifting\":true,\"alias\":\"Floofie\",\"favoriteGiftNames\":[{\"en\":\"Cloudlet Cookies\"},{\"en\":\"Fluffy Clouds Plushie\"},{\"en\":\"Sleepymoon Nightgown\"},{\"en\":\"Wildgrass\"}],\"likes\":[{\"tag\":\"Plushie\",\"items\":[]},{\"tag\":\"Blue\",\"items\":[]},{\"tag\":\"Dress\",\"items\":[]},{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Flower\",\"items\":[]},{\"tag\":\"Contains Tomato\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Metal\",\"items\":[]},{\"tag\":\"Shore-Dweller\",\"items\":[]},{\"tag\":\"Contains Seafood\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-mobai\",\"slug\":\"mobai\",\"name\":{\"en\":\"Mobai\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Mobai.webp\",\"role\":{\"en\":\"Life Coordinator\"},\"birthday\":{\"month\":2,\"day\":19,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-mors\",\"slug\":\"mors\",\"name\":{\"en\":\"Mors\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Mors.webp\",\"role\":{\"en\":\"Curator of the Omni-Gallery\"},\"birthday\":{\"month\":12,\"day\":8,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-msafiri\",\"slug\":\"msafiri\",\"name\":{\"en\":\"Msafiri\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Msafiri.webp\",\"role\":{\"en\":\"Adventure Guide\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":8,\"day\":8,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Grainharvester's Haystacks\"},{\"en\":\"Yellowbloom Potted Cactus\"},{\"en\":\"Handmade Tabby Cat Plushie\"}],\"likes\":[{\"tag\":\"Brown\",\"items\":[]},{\"tag\":\"Natural Fiber\",\"items\":[]},{\"tag\":\"Grilled\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Field & Orchard Salad\",\"items\":[]},{\"tag\":\"Bathtub\",\"items\":[]},{\"tag\":\"Drinks\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-nerina\",\"slug\":\"nerina\",\"name\":{\"en\":\"Nerina\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Nerina.webp\",\"role\":{\"en\":\"Composer\"},\"galaxy\":\"Pashah\",\"birthday\":{\"month\":6,\"day\":8,\"status\":\"unverified\"},\"hasGifting\":true,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-rebella\",\"slug\":\"rebella\",\"name\":{\"en\":\"Rebella\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Rebella.webp\",\"role\":{\"en\":\"Gemsmith\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":2,\"day\":9,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Goldflux Ore\"},{\"en\":\"BBQ Meatshrooms\"}],\"likes\":[{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Teal\",\"items\":[]},{\"tag\":\"Stone\",\"items\":[]},{\"tag\":\"Meat Dish\",\"items\":[]},{\"tag\":\"Fridge\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Veggies\",\"items\":[]},{\"tag\":\"Plastic\",\"items\":[]},{\"tag\":\"Classic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-tika\",\"slug\":\"tika\",\"name\":{\"en\":\"Tika\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Tika.webp\",\"role\":{\"en\":\"Agriculture Student\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":8,\"day\":16,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Avocado\"}],\"likes\":[{\"tag\":\"Farm Decor\",\"items\":[]},{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Contains Fruit\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Wildgrass\",\"items\":[]},{\"tag\":\"Study Supplies\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-trixie\",\"slug\":\"trixie\",\"name\":{\"en\":\"Trixie\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Trixie.webp\",\"role\":{\"en\":\"Intern Broadcaster\"},\"birthday\":{\"month\":4,\"day\":1,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-yunguo\",\"slug\":\"yunguo\",\"name\":{\"en\":\"Yunguo\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Yunguo.webp\",\"role\":{\"en\":\"Cultivator\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":9,\"day\":19,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Apple\"},{\"en\":\"Bamboo Log\"},{\"en\":\"Bamboo Apple Slushie\"},{\"en\":\"Granny's Veggie Fried Rice\"}],\"likes\":[{\"tag\":\"Farm Decor\",\"items\":[]},{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Red\",\"items\":[]},{\"tag\":\"Bamboo\",\"items\":[]},{\"tag\":\"Fertilizer\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"Plastic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]}]");
}),"[project]/src/app/[locale]/neighbors/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[locale]/neighbors/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1m_4qrczzxw7-._.js.map