module.exports=[(()=>{"use strict";return["[project]/src/app/[locale]/neighbors/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NeighborsPage,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2d$CcNV3XAK$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__t__as__hasLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/core-CcNV3XAK.js [app-rsc] (ecmascript) <export t as hasLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/getTranslations.js [app-rsc] (ecmascript) <export default as getTranslations>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$RequestLocaleCache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__setCachedRequestLocale__as__setRequestLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/RequestLocaleCache.js [app-rsc] (ecmascript) <export setCachedRequestLocale as setRequestLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/routing.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/neighbors.json.[json].cjs [app-rsc] (ecmascript)");
;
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
async function NeighborsPage({ params }) {
    const { locale: requestedLocale } = await params;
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
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "section-title",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "section-description",
                        children: t("categories.neighbors.description")
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "neighbor-grid",
                children: neighborRecords.map((neighbor)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: "neighbor-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocalizedText"])(neighbor.name, locale),
                                className: "neighbor-avatar",
                                height: 40,
                                src: neighbor.image,
                                width: 40
                            }, void 0, false, {
                                fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocalizedText"])(neighbor.name, locale)
                            }, void 0, false, {
                                fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                                lineNumber: 77,
                                columnNumber: 13
                            }, this)
                        ]
                    }, neighbor.id, true, {
                        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                        lineNumber: 69,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/[locale]/neighbors/page.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
}),"[project]/src/app/favicon.ico.mjs { IMAGE => \"[project]/src/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/src/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 48,
    height: 48
};
}),"[project]/src/lib/catalog.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getLocalizedText",
    ()=>getLocalizedText,
    "searchCatalog",
    ()=>searchCatalog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fuse$2e$js$2f$dist$2f$fuse$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/fuse.js/dist/fuse.mjs [app-rsc] (ecmascript)");
;
function getLocalizedText(text, locale) {
    return text[locale] || text.en;
}
function searchCatalog(entries, query, limit = 8) {
    const normalizedQuery = query.trim();
    if (!normalizedQuery) return [];
    const exactMatches = entries.filter((entry)=>{
        const searchableText = [
            ...Object.values(entry.name),
            ...(entry.keywords ?? []).flatMap((keywords)=>Object.values(keywords))
        ];
        return searchableText.some((value)=>value.toLocaleLowerCase().includes(normalizedQuery.toLocaleLowerCase()));
    });
    if (exactMatches.length > 0) {
        return exactMatches.slice(0, limit);
    }
    const fuse = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fuse$2e$js$2f$dist$2f$fuse$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"](entries, {
        includeScore: true,
        threshold: 0.38,
        ignoreLocation: true,
        keys: [
            {
                name: "name.en",
                weight: 1
            },
            {
                name: "name.id",
                weight: 1
            },
            {
                name: "name.ja",
                weight: 1
            },
            {
                name: "description.en",
                weight: 0.4
            },
            {
                name: "description.id",
                weight: 0.4
            },
            {
                name: "description.ja",
                weight: 0.4
            },
            {
                name: "keywords.en",
                weight: 0.8
            },
            {
                name: "keywords.id",
                weight: 0.8
            },
            {
                name: "keywords.ja",
                weight: 0.8
            }
        ]
    });
    return fuse.search(normalizedQuery, {
        limit
    }).map(({ item })=>item);
}
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/data/neighbors.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "neighbor-dorjelang",
        "slug": "dorjelang",
        "name": {
            "en": "Dorjelang"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Dorjelang.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-elsasani",
        "slug": "elsasani",
        "name": {
            "en": "Elsasani"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Elsasani.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-frostia",
        "slug": "frostia",
        "name": {
            "en": "Frostia"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Frostia.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-glenn",
        "slug": "glenn",
        "name": {
            "en": "Glenn"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Glenn.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-harpeno",
        "slug": "harpeno",
        "name": {
            "en": "Harpeno"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Harpeno.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-heyu",
        "slug": "heyu",
        "name": {
            "en": "Heyu"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Heyu.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-isaki",
        "slug": "isaki",
        "name": {
            "en": "Isaki"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Isaki.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-manna",
        "slug": "manna",
        "name": {
            "en": "Manna"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Manna.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-medowlyn",
        "slug": "medowlyn",
        "name": {
            "en": "Medowlyn"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Medowlyn.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-mobai",
        "slug": "mobai",
        "name": {
            "en": "Mobai"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Mobai.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-mors",
        "slug": "mors",
        "name": {
            "en": "Mors"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Mors.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-msafiri",
        "slug": "msafiri",
        "name": {
            "en": "Msafiri"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Msafiri.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-nerina",
        "slug": "nerina",
        "name": {
            "en": "Nerina"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Nerina.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-rebella",
        "slug": "rebella",
        "name": {
            "en": "Rebella"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Rebella.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-tika",
        "slug": "tika",
        "name": {
            "en": "Tika"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Tika.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-trixie",
        "slug": "trixie",
        "name": {
            "en": "Trixie"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Trixie.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    },
    {
        "id": "neighbor-yunguo",
        "slug": "yunguo",
        "name": {
            "en": "Yunguo"
        },
        "description": {
            "en": "Neighbor profile details have not been added yet.",
            "id": "Detail profil tetangga belum ditambahkan.",
            "ja": "住民プロフィールの詳細はまだ登録されていません。"
        },
        "image": "/images/neighbors/Yunguo.webp",
        "role": {
            "en": "Profile pending",
            "id": "Profil belum dilengkapi",
            "ja": "プロフィール情報未登録"
        },
        "likedGifts": [],
        "dislikedGifts": []
    }
];
}),"[project]/src/app/[locale]/neighbors/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[locale]/neighbors/page.tsx [app-rsc] (ecmascript)"));
}),"[project]/src/app/favicon.ico (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.117ezoe8m31dk.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0jxne4s2pz6ya._.js.map