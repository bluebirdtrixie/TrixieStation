module.exports=[(()=>{"use strict";return["[project]/src/app/[locale]/neighbors/[slug]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>NeighborDetailPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2d$CcNV3XAK$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__t__as__hasLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/core-CcNV3XAK.js [app-rsc] (ecmascript) <export t as hasLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/getTranslations.js [app-rsc] (ecmascript) <export default as getTranslations>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$RequestLocaleCache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__setCachedRequestLocale__as__setRequestLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/RequestLocaleCache.js [app-rsc] (ecmascript) <export setCachedRequestLocale as setRequestLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbor$2d$profile$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/neighbor-profile.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$neighbor$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/neighbor-profile.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/navigation.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/routing.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/neighbors.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/items.json.[json].cjs [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
const neighbors = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"];
const itemsById = new Map(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].map((item)=>[
        item.id,
        item
    ]));
const revalidate = 3600;
function generateStaticParams() {
    return neighbors.map(({ slug })=>({
            slug
        }));
}
function getNeighbor(slug) {
    return neighbors.find((neighbor)=>neighbor.slug === slug);
}
function formatBirthdayDate(month, day, locale, monthFormat) {
    return new Intl.DateTimeFormat(locale, {
        month: monthFormat,
        day: "numeric",
        timeZone: "UTC"
    }).format(new Date(Date.UTC(2024, month - 1, day)));
}
async function generateMetadata({ params }) {
    const { locale: requestedLocale, slug } = await params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2d$CcNV3XAK$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__t__as__hasLocale$3e$__["hasLocale"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["routing"].locales, requestedLocale)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const neighbor = getNeighbor(slug);
    if (!neighbor) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const locale = requestedLocale;
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocalizedText"])(neighbor.name, locale);
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__["getTranslations"])({
        locale,
        namespace: "neighborProfile"
    });
    const title = t("metadataTitle", {
        name
    });
    const details = [];
    if (neighbor.birthday) {
        details.push(t(neighbor.birthday.status === "unverified" ? "metadataBirthdayUnverifiedSummary" : "metadataBirthdaySummary", {
            date: formatBirthdayDate(neighbor.birthday.month, neighbor.birthday.day, locale, "long")
        }));
    }
    const favorites = [
        ...(neighbor.favoriteGifts ?? []).map((id)=>{
            const item = itemsById.get(id);
            if (!item) {
                throw new Error(`Neighbor "${neighbor.slug}" references unknown item "${id}".`);
            }
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocalizedText"])(item.name, locale);
        }),
        ...(neighbor.favoriteGiftNames ?? []).map((gift)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocalizedText"])(gift, locale))
    ];
    if (favorites.length > 0) {
        details.push(t("metadataFavoritesSummary", {
            favorites: favorites.join(", ")
        }));
    }
    const description = details.join(" ") || t("metadataDescriptionEmpty", {
        name
    });
    const path = `/neighbors/${neighbor.slug}`;
    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}${path}`,
            languages: {
                en: `/en${path}`,
                id: `/id${path}`,
                ja: `/ja${path}`
            }
        },
        openGraph: {
            title,
            description,
            locale,
            type: "profile",
            images: [
                {
                    url: neighbor.portrait ?? neighbor.image,
                    alt: name
                }
            ]
        }
    };
}
async function NeighborDetailPage({ params }) {
    const { locale: requestedLocale, slug } = await params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$core$2d$CcNV3XAK$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__t__as__hasLocale$3e$__["hasLocale"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["routing"].locales, requestedLocale)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const neighbor = getNeighbor(slug);
    if (!neighbor) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const locale = requestedLocale;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$RequestLocaleCache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__setCachedRequestLocale__as__setRequestLocale$3e$__["setRequestLocale"])(locale);
    const birthday = neighbor.birthday;
    const birthdayDateShort = birthday ? formatBirthdayDate(birthday.month, birthday.day, locale, "short") : null;
    const birthdayDateLong = birthday ? formatBirthdayDate(birthday.month, birthday.day, locale, "long") : null;
    const daysUntilBirthday = birthday ? birthday.status === "unverified" ? null : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$neighbor$2d$profile$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDaysUntilBirthday"])(birthday.month, birthday.day) : null;
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__["getTranslations"])({
        locale,
        namespace: "neighborProfile"
    });
    const tNavigation = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__["getTranslations"])({
        locale,
        namespace: "navigation"
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "neighbor-profile-page",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "page-shell",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": t("breadcrumbLabel"),
                    className: "neighbor-breadcrumbs",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Link"], {
                            href: "/neighbors",
                            children: tNavigation("neighbors")
                        }, void 0, false, {
                            fileName: "[project]/src/app/[locale]/neighbors/[slug]/page.tsx",
                            lineNumber: 170,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            children: "/"
                        }, void 0, false, {
                            fileName: "[project]/src/app/[locale]/neighbors/[slug]/page.tsx",
                            lineNumber: 171,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-current": "page",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocalizedText"])(neighbor.name, locale)
                        }, void 0, false, {
                            fileName: "[project]/src/app/[locale]/neighbors/[slug]/page.tsx",
                            lineNumber: 172,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/[locale]/neighbors/[slug]/page.tsx",
                    lineNumber: 166,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbor$2d$profile$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NeighborProfile"], {
                    birthdayDateLong: birthdayDateLong,
                    birthdayDateShort: birthdayDateShort,
                    daysUntilBirthday: daysUntilBirthday,
                    locale: locale,
                    neighbor: neighbor
                }, void 0, false, {
                    fileName: "[project]/src/app/[locale]/neighbors/[slug]/page.tsx",
                    lineNumber: 176,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/[locale]/neighbors/[slug]/page.tsx",
            lineNumber: 165,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/[locale]/neighbors/[slug]/page.tsx",
        lineNumber: 164,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/neighbor-profile.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "NeighborProfile",
    ()=>NeighborProfile
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const NeighborProfile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call NeighborProfile() from the server but NeighborProfile is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/neighbor-profile.tsx", "NeighborProfile");
}),"[project]/src/components/neighbor-profile.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbor$2d$profile$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/neighbor-profile.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$neighbor$2d$profile$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/i18n/navigation.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Link",
    ()=>Link,
    "getPathname",
    ()=>getPathname,
    "redirect",
    ()=>redirect,
    "usePathname",
    ()=>usePathname,
    "useRouter",
    ()=>useRouter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$navigation$2f$react$2d$server$2f$createNavigation$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__createNavigation$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/navigation/react-server/createNavigation.js [app-rsc] (ecmascript) <export default as createNavigation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/routing.ts [app-rsc] (ecmascript)");
;
;
const { Link, redirect, usePathname, useRouter, getPathname } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$navigation$2f$react$2d$server$2f$createNavigation$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__createNavigation$3e$__["createNavigation"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$routing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["routing"]);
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
}),"[project]/src/lib/neighbor-profile.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getDaysUntilBirthday",
    ()=>getDaysUntilBirthday
]);
const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;
function isLeapYear(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
function getDaysUntilBirthday(month, day, today = new Date()) {
    if (!Number.isInteger(month) || month < 1 || month > 12) {
        throw new RangeError("Birthday month must be an integer from 1 to 12.");
    }
    const maxDay = month === 2 ? 29 : new Date(Date.UTC(2000, month, 0)).getUTCDate();
    if (!Number.isInteger(day) || day < 1 || day > maxDay) {
        throw new RangeError("Birthday day is invalid for the selected month.");
    }
    if (Number.isNaN(today.getTime())) {
        throw new RangeError("Today must be a valid date.");
    }
    const year = today.getUTCFullYear();
    const todayAtUtcMidnight = Date.UTC(year, today.getUTCMonth(), today.getUTCDate());
    const birthdayIn = (candidateYear)=>{
        const observedDay = month === 2 && day === 29 && !isLeapYear(candidateYear) ? 28 : day;
        return Date.UTC(candidateYear, month - 1, observedDay);
    };
    let nextBirthday = birthdayIn(year);
    if (nextBirthday < todayAtUtcMidnight) {
        nextBirthday = birthdayIn(year + 1);
    }
    return (nextBirthday - todayAtUtcMidnight) / DAY_IN_MILLISECONDS;
}
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/data/items.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "item-flour",
        "slug": "cloud-flour",
        "name": {
            "en": "Cloud Flour",
            "id": "Tepung Awan",
            "ja": "くものこな"
        },
        "description": {
            "en": "Placeholder material. Replace with verified game data.",
            "id": "Contoh bahan. Ganti dengan data game yang terverifikasi.",
            "ja": "素材の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "material",
        "uses": {
            "en": "Used in sample baking recipes.",
            "id": "Dipakai dalam contoh resep panggang.",
            "ja": "サンプルの焼き菓子レシピに使います。"
        },
        "sources": [
            {
                "en": "Sample market stall",
                "id": "Kios contoh",
                "ja": "サンプル市場の屋台"
            }
        ],
        "usedIn": [
            "recipe-01",
            "recipe-03",
            "recipe-05"
        ]
    },
    {
        "id": "item-moonmilk",
        "slug": "moonmilk",
        "name": {
            "en": "Moonmilk",
            "id": "Susu Bulan",
            "ja": "ムーンミルク"
        },
        "description": {
            "en": "Placeholder material. Replace with verified game data.",
            "id": "Contoh bahan. Ganti dengan data game yang terverifikasi.",
            "ja": "素材の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "material",
        "uses": {
            "en": "Used in sample drinks and desserts.",
            "id": "Dipakai dalam contoh minuman dan pencuci mulut.",
            "ja": "サンプルの飲み物やデザートに使います。"
        },
        "sources": [
            {
                "en": "Sample garden plot",
                "id": "Kebun contoh",
                "ja": "サンプル菜園"
            }
        ],
        "usedIn": [
            "recipe-02",
            "recipe-05"
        ]
    },
    {
        "id": "item-cloudberry",
        "slug": "cloudberry",
        "name": {
            "en": "Cloudberry",
            "id": "Buah Awan",
            "ja": "クラウドベリー"
        },
        "description": {
            "en": "Placeholder plant. Replace with verified game data.",
            "id": "Contoh tanaman. Ganti dengan data game yang terverifikasi.",
            "ja": "植物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "plant",
        "uses": {
            "en": "Used in sample desserts and meals.",
            "id": "Dipakai dalam contoh hidangan dan pencuci mulut.",
            "ja": "サンプルの料理やデザートに使います。"
        },
        "sources": [
            {
                "en": "Sample meadow",
                "id": "Padang rumput contoh",
                "ja": "サンプル草原"
            }
        ],
        "usedIn": [
            "recipe-01",
            "recipe-04"
        ]
    },
    {
        "id": "item-lantern-leaf",
        "slug": "lantern-leaf",
        "name": {
            "en": "Lantern Leaf",
            "id": "Daun Lentera",
            "ja": "ランタンリーフ"
        },
        "description": {
            "en": "Placeholder plant. Replace with verified game data.",
            "id": "Contoh tanaman. Ganti dengan data game yang terverifikasi.",
            "ja": "植物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "plant",
        "uses": {
            "en": "Used in sample drinks and soups.",
            "id": "Dipakai dalam contoh minuman dan sup.",
            "ja": "サンプルの飲み物やスープに使います。"
        },
        "sources": [
            {
                "en": "Sample garden plot",
                "id": "Kebun contoh",
                "ja": "サンプル菜園"
            }
        ],
        "usedIn": [
            "recipe-02",
            "recipe-04"
        ]
    },
    {
        "id": "item-stardust",
        "slug": "stardust",
        "name": {
            "en": "Stardust",
            "id": "Debu Bintang",
            "ja": "星のかけら"
        },
        "description": {
            "en": "Placeholder material. Replace with verified game data.",
            "id": "Contoh bahan. Ganti dengan data game yang terverifikasi.",
            "ja": "素材の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "material",
        "uses": {
            "en": "Used in a sample special recipe.",
            "id": "Dipakai dalam contoh resep spesial.",
            "ja": "サンプルの特別なレシピに使います。"
        },
        "sources": [
            {
                "en": "Sample night market",
                "id": "Pasar malam contoh",
                "ja": "サンプル夜市"
            }
        ],
        "usedIn": [
            "recipe-03"
        ]
    }
];
}),"[project]/data/neighbors.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"id\":\"neighbor-dorjelang\",\"slug\":\"dorjelang\",\"name\":{\"en\":\"Dorjelang\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Dorjelang.webp\",\"role\":{\"en\":\"Hatmaker\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":5,\"day\":2,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Caterpillar Fungus Herbal Remedy\"},{\"en\":\"Cloudherder's Hatmaking Chest\"}],\"likes\":[{\"tag\":\"Red\",\"items\":[]},{\"tag\":\"Orange\",\"items\":[]},{\"tag\":\"Natural Fiber\",\"items\":[]},{\"tag\":\"Headwear\",\"items\":[]},{\"tag\":\"Grilled\",\"items\":[]},{\"tag\":\"Romantic\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Beetle\",\"items\":[]},{\"tag\":\"Metal\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-elsasani\",\"slug\":\"elsasani\",\"name\":{\"en\":\"Elsasani\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Elsasani.webp\",\"role\":{\"en\":\"Starsea Racer\"},\"birthday\":{\"month\":2,\"day\":14,\"status\":\"confirmed\"},\"hasGifting\":false,\"alias\":\"Sani\",\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-frostia\",\"slug\":\"frostia\",\"name\":{\"en\":\"Frostia\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Frostia.webp\",\"role\":{\"en\":\"Mystic Scholar\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":9,\"day\":9,\"status\":\"unverified\"},\"hasGifting\":true,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-glenn\",\"slug\":\"glenn\",\"name\":{\"en\":\"Glenn\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Glenn.webp\",\"role\":{\"en\":\"Shopkeeper\"},\"birthday\":{\"month\":5,\"day\":1,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-harpeno\",\"slug\":\"harpeno\",\"name\":{\"en\":\"Harpeno\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Harpeno.webp\",\"role\":{\"en\":\"Starsea Patrol Officer\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":12,\"day\":7,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Harborlight Signal Mood Light\"},{\"en\":\"Carapulcra Stew\"},{\"en\":\"Harborlight Charging Bookcase\"},{\"en\":\"EV Charging Station\"}],\"likes\":[{\"tag\":\"Stew\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Glasses\",\"items\":[]},{\"tag\":\"Multicolor\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Laptop\",\"items\":[]},{\"tag\":\"Glass\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-heyu\",\"slug\":\"heyu\",\"name\":{\"en\":\"Heyu\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Heyu.webp\",\"role\":{\"en\":\"Hot Spring Innkeeper\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":2,\"day\":15,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Crane of Longevity Calligraphy Set\"},{\"en\":\"Di San Xian\"},{\"en\":\"Leisurely Pause Tea Stove\"},{\"en\":\"Welcoming Pine Seed\"}],\"likes\":[{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"Dessert\",\"items\":[]},{\"tag\":\"Bathtub\",\"items\":[]},{\"tag\":\"Water Features\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Fish\",\"items\":[]},{\"tag\":\"Contains Seafood\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-isaki\",\"slug\":\"isaki\",\"name\":{\"en\":\"Isaki\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Isaki.webp\",\"role\":{\"en\":\"Battle Beetle Trainer\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":7,\"day\":22,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Kabuto Beetle\"},{\"en\":\"Rustic Dog House\"},{\"en\":\"Golden Daikabutomaru Statue\"},{\"en\":\"Kabuto Rice Bun\"}],\"likes\":[{\"tag\":\"Beetle\",\"items\":[]},{\"tag\":\"Yellow\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Street Decor\",\"items\":[]},{\"tag\":\"Sporty\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Aquatic Creatures\",\"items\":[]},{\"tag\":\"Classic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-manna\",\"slug\":\"manna\",\"name\":{\"en\":\"Manna\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Manna.webp\",\"role\":{\"en\":\"Action Actor\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":2,\"day\":22,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Peach Grove Master Wooden Dummy\"},{\"en\":\"Peach Grove Master Plum Blossom Poles\"},{\"en\":\"Professional Projector\"}],\"likes\":[{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Contains Fruit\",\"items\":[]},{\"tag\":\"Slippers\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Recycling\",\"items\":[]},{\"tag\":\"Contains Pepper\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-medowlyn\",\"slug\":\"medowlyn\",\"name\":{\"en\":\"Medowlyn\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Medowlyn.webp\",\"role\":{\"en\":\"Plushie Designer\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":7,\"day\":5,\"status\":\"confirmed\"},\"hasGifting\":true,\"alias\":\"Floofie\",\"favoriteGiftNames\":[{\"en\":\"Cloudlet Cookies\"},{\"en\":\"Fluffy Clouds Plushie\"},{\"en\":\"Sleepymoon Nightgown\"},{\"en\":\"Wildgrass\"}],\"likes\":[{\"tag\":\"Plushie\",\"items\":[]},{\"tag\":\"Blue\",\"items\":[]},{\"tag\":\"Dress\",\"items\":[]},{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Flower\",\"items\":[]},{\"tag\":\"Contains Tomato\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Metal\",\"items\":[]},{\"tag\":\"Shore-Dweller\",\"items\":[]},{\"tag\":\"Contains Seafood\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-mobai\",\"slug\":\"mobai\",\"name\":{\"en\":\"Mobai\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Mobai.webp\",\"role\":{\"en\":\"Life Coordinator\"},\"birthday\":{\"month\":2,\"day\":19,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-mors\",\"slug\":\"mors\",\"name\":{\"en\":\"Mors\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Mors.webp\",\"role\":{\"en\":\"Curator of the Omni-Gallery\"},\"birthday\":{\"month\":12,\"day\":8,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-msafiri\",\"slug\":\"msafiri\",\"name\":{\"en\":\"Msafiri\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Msafiri.webp\",\"role\":{\"en\":\"Adventure Guide\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":8,\"day\":8,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Grainharvester's Haystacks\"},{\"en\":\"Yellowbloom Potted Cactus\"},{\"en\":\"Handmade Tabby Cat Plushie\"}],\"likes\":[{\"tag\":\"Brown\",\"items\":[]},{\"tag\":\"Natural Fiber\",\"items\":[]},{\"tag\":\"Grilled\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Field & Orchard Salad\",\"items\":[]},{\"tag\":\"Bathtub\",\"items\":[]},{\"tag\":\"Drinks\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-nerina\",\"slug\":\"nerina\",\"name\":{\"en\":\"Nerina\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Nerina.webp\",\"role\":{\"en\":\"Composer\"},\"galaxy\":\"Pashah\",\"birthday\":{\"month\":6,\"day\":8,\"status\":\"unverified\"},\"hasGifting\":true,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-rebella\",\"slug\":\"rebella\",\"name\":{\"en\":\"Rebella\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Rebella.webp\",\"role\":{\"en\":\"Gemsmith\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":2,\"day\":9,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Goldflux Ore\"},{\"en\":\"BBQ Meatshrooms\"}],\"likes\":[{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Teal\",\"items\":[]},{\"tag\":\"Stone\",\"items\":[]},{\"tag\":\"Meat Dish\",\"items\":[]},{\"tag\":\"Fridge\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Veggies\",\"items\":[]},{\"tag\":\"Plastic\",\"items\":[]},{\"tag\":\"Classic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-tika\",\"slug\":\"tika\",\"name\":{\"en\":\"Tika\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Tika.webp\",\"role\":{\"en\":\"Agriculture Student\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":8,\"day\":16,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Avocado\"}],\"likes\":[{\"tag\":\"Farm Decor\",\"items\":[]},{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Contains Fruit\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Wildgrass\",\"items\":[]},{\"tag\":\"Study Supplies\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-trixie\",\"slug\":\"trixie\",\"name\":{\"en\":\"Trixie\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Trixie.webp\",\"role\":{\"en\":\"Intern Broadcaster\"},\"birthday\":{\"month\":4,\"day\":1,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-yunguo\",\"slug\":\"yunguo\",\"name\":{\"en\":\"Yunguo\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Yunguo.webp\",\"role\":{\"en\":\"Cultivator\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":9,\"day\":19,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Apple\"},{\"en\":\"Bamboo Log\"},{\"en\":\"Bamboo Apple Slushie\"},{\"en\":\"Granny's Veggie Fried Rice\"}],\"likes\":[{\"tag\":\"Farm Decor\",\"items\":[]},{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Red\",\"items\":[]},{\"tag\":\"Bamboo\",\"items\":[]},{\"tag\":\"Fertilizer\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"Plastic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]}]");
}),"[project]/src/app/[locale]/neighbors/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[locale]/neighbors/[slug]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0fc36x2hl3i2p._.js.map