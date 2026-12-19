(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/src/components/copy-code-button.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CopyCodeButton",
    ()=>CopyCodeButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function CopyCodeButton({ code }) {
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"])("home");
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    async function copyCode() {
        try {
            await navigator.clipboard.writeText(code);
            setStatus("success");
        } catch  {
            setStatus("error");
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                "aria-label": t("copyCode"),
                className: "h-10 gap-2 px-3",
                onClick: copyCode,
                size: "sm",
                variant: "secondary",
                children: [
                    status === "success" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        "aria-hidden": "true",
                        size: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/copy-code-button.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                        "aria-hidden": "true",
                        size: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/copy-code-button.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    t("copyCode")
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/copy-code-button.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "aria-live": "polite",
                className: "copy-status",
                role: "status",
                children: status === "success" ? t("copySuccess") : status === "error" ? t("copyError") : ""
            }, void 0, false, {
                fileName: "[project]/src/components/copy-code-button.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/copy-code-button.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(CopyCodeButton, "SzizV8f2iZ/X6oVnaAs4k9hls6Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"]
    ];
});
_c = CopyCodeButton;
var _c;
__turbopack_context__.k.register(_c, "CopyCodeButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/reveal-grid.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "RevealGrid",
    ()=>RevealGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function RevealGrid({ children, className }) {
    _s();
    const gridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RevealGrid.useEffect": ()=>{
            const grid = gridRef.current;
            if (!grid || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return;
            }
            grid.classList.add("reveal-ready");
            const observer = new IntersectionObserver({
                "RevealGrid.useEffect": (entries)=>{
                    if (entries.some({
                        "RevealGrid.useEffect": (entry)=>entry.isIntersecting
                    }["RevealGrid.useEffect"])) {
                        grid.classList.add("is-visible");
                        observer.disconnect();
                    }
                }
            }["RevealGrid.useEffect"], {
                threshold: 0.12
            });
            observer.observe(grid);
            return ({
                "RevealGrid.useEffect": ()=>observer.disconnect()
            })["RevealGrid.useEffect"];
        }
    }["RevealGrid.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        ref: gridRef,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/reveal-grid.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(RevealGrid, "6IkscvtsCtgQtCC3YQqzNlV0IN8=");
_c = RevealGrid;
var _c;
__turbopack_context__.k.register(_c, "RevealGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/search-box.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchBox",
    ()=>SearchBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$ADPMk5LB$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__useLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/react-ADPMk5LB.js [app-client] (ecmascript) <export o as useLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/navigation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$search$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/search-input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const categoryRoutes = {
    recipes: "/recipes",
    fish: "/animals",
    bugs: "/animals",
    "shore-dwellers": "/animals",
    items: "/items",
    furniture: "/furniture",
    neighbors: "/neighbors",
    codes: "/codes"
};
function getCategoryKey(category) {
    if (category === "fish" || category === "bugs" || category === "shore-dwellers") {
        return "animals";
    }
    return category;
}
function SearchBox() {
    _s();
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$ADPMk5LB$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__useLocale$3e$__["useLocale"])();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"])("home");
    const tNavigation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"])("navigation");
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SearchBox.useMemo[results]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchCatalog"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchEntries"], query, 6)
    }["SearchBox.useMemo[results]"], [
        query
    ]);
    const hasQuery = query.trim().length > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "search-wrap",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$search$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SearchInput"], {
                clearLabel: tNavigation("clearSearch"),
                id: "planet-search",
                label: t("searchLabel"),
                onQueryChange: setQuery,
                placeholder: t("searchPlaceholder"),
                query: query
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "aria-live": "polite",
                className: "search-feedback",
                role: "status",
                children: hasQuery ? results.length > 0 ? t("searchCount", {
                    count: results.length
                }) : t("searchNoResults") : t("searchEmpty")
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            hasQuery && results.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                "aria-label": t("searchLabel"),
                className: "search-results",
                children: results.map((entry)=>{
                    const categoryKey = getCategoryKey(entry.category);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                            "aria-label": t("searchOpenResult", {
                                name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalizedText"])(entry.name, locale),
                                category: tNavigation(categoryKey)
                            }),
                            className: "search-result",
                            href: entry.category === "codes" ? categoryRoutes.codes : `${categoryRoutes[entry.category]}/${entry.slug}`,
                            onClick: ()=>setQuery(""),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalizedText"])(entry.name, locale),
                                    className: "search-result-image",
                                    height: 40,
                                    src: entry.image,
                                    width: 40
                                }, void 0, false, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 79,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "search-result-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "search-result-name",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalizedText"])(entry.name, locale)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/search-box.tsx",
                                            lineNumber: 87,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "search-result-category",
                                            children: tNavigation(categoryKey)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/search-box.tsx",
                                            lineNumber: 90,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 86,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    "aria-hidden": "true",
                                    className: "search-result-arrow",
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 94,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/search-box.tsx",
                            lineNumber: 66,
                            columnNumber: 17
                        }, this)
                    }, `${entry.category}-${entry.id}`, false, {
                        fileName: "[project]/src/components/search-box.tsx",
                        lineNumber: 65,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 61,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/search-box.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(SearchBox, "4KvjlqaGL/5sgSYMdHvAHq5D3Rg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$ADPMk5LB$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__useLocale$3e$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"]
    ];
});
_c = SearchBox;
var _c;
__turbopack_context__.k.register(_c, "SearchBox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/search-input.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchInput",
    ()=>SearchInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$shortcut$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search-shortcut.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function SearchInput({ id, label, placeholder, clearLabel, query, onQueryChange }) {
    _s();
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isFocused, setIsFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchInput.useEffect": ()=>{
            function handleKeyDown(event) {
                const target = event.target;
                const targetIsEditable = target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"));
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$shortcut$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldFocusSearch"])(event, targetIsEditable)) {
                    event.preventDefault();
                    inputRef.current?.focus();
                }
            }
            window.addEventListener("keydown", handleKeyDown);
            return ({
                "SearchInput.useEffect": ()=>window.removeEventListener("keydown", handleKeyDown)
            })["SearchInput.useEffect"];
        }
    }["SearchInput.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "sr-only",
                htmlFor: id,
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/search-input.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-label": label,
                className: "search-box",
                onBlur: (event)=>{
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setIsFocused(false);
                    }
                },
                onFocus: ()=>setIsFocused(true),
                role: "search",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        "aria-hidden": "true",
                        size: 18,
                        strokeWidth: 1.8
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        "aria-keyshortcuts": "/",
                        autoComplete: "off",
                        className: "search-input",
                        id: id,
                        onChange: (event)=>onQueryChange(event.currentTarget.value),
                        onKeyDown: (event)=>{
                            if (event.key === "Escape") {
                                event.preventDefault();
                                onQueryChange("");
                            }
                        },
                        placeholder: placeholder,
                        ref: inputRef,
                        type: "search",
                        value: query
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    query ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "aria-label": clearLabel,
                        className: "search-clear",
                        onClick: ()=>onQueryChange(""),
                        type: "button",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            "aria-hidden": "true",
                            size: 16
                        }, void 0, false, {
                            fileName: "[project]/src/components/search-input.tsx",
                            lineNumber: 85,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this) : !isFocused && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                        "aria-hidden": "true",
                        className: "search-shortcut",
                        children: "/"
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 89,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/search-input.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/search-input.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(SearchInput, "6EGGX1jjH+Ll0nEJ2OXOKJuoU3M=");
_c = SearchInput;
var _c;
__turbopack_context__.k.register(_c, "SearchInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/catalog.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getLocalizedText",
    ()=>getLocalizedText,
    "searchCatalog",
    ()=>searchCatalog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fuse$2e$js$2f$dist$2f$fuse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/fuse.js/dist/fuse.mjs [app-client] (ecmascript)");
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
    const fuse = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fuse$2e$js$2f$dist$2f$fuse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](entries, {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search-data.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "searchEntries",
    ()=>searchEntries
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$bugs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/bugs.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$codes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/codes.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$fish$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/fish.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$furniture$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/furniture.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/items.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/neighbors.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$recipes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/recipes.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$shore$2d$dwellers$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/shore-dwellers.json.[json].cjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
const image = "/images/placeholder.svg";
const itemNames = new Map(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>[
        entry.id,
        entry.name
    ]));
const searchEntries = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$recipes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "recipes",
            keywords: entry.ingredients.flatMap(({ itemId })=>{
                const itemName = itemNames.get(itemId);
                return itemName ? [
                    itemName
                ] : [];
            })
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$fish$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "fish"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$bugs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "bugs"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$shore$2d$dwellers$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "shore-dwellers"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "items"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$furniture$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "furniture"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "neighbors"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$codes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "codes",
            image,
            keywords: [
                {
                    en: entry.code,
                    id: entry.code,
                    ja: entry.code
                }
            ]
        }))
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search-shortcut.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "shouldFocusSearch",
    ()=>shouldFocusSearch
]);
function shouldFocusSearch(event, targetIsEditable) {
    return event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey && !targetIsEditable;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/data/bugs.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "bug-01",
        "slug": "lantern-moth",
        "name": {
            "en": "Lantern Moth",
            "id": "Ngengat Lentera",
            "ja": "ランタンガ"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "common",
        "habitat": [
            "glowgrove"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "clear"
        ],
        "sellPrice": 8
    },
    {
        "id": "bug-02",
        "slug": "comet-beetle",
        "name": {
            "en": "Comet Beetle",
            "id": "Kumbang Komet",
            "ja": "彗星コガネムシ"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "uncommon",
        "habitat": [
            "windy-bluff"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "sunny"
        ],
        "sellPrice": 19
    },
    {
        "id": "bug-03",
        "slug": "dewwing",
        "name": {
            "en": "Dewwing",
            "id": "Sayap Embun",
            "ja": "しずくばね"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "rare",
        "habitat": [
            "cloud-meadow"
        ],
        "timeOfDay": [
            "morning"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 42
    },
    {
        "id": "bug-04",
        "slug": "tiny-starhopper",
        "name": {
            "en": "Tiny Starhopper",
            "id": "Pelompat Bintang Mini",
            "ja": "ちいさな星とび"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "common",
        "habitat": [
            "cloud-meadow"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 6
    },
    {
        "id": "bug-05",
        "slug": "prism-dragonfly",
        "name": {
            "en": "Prism Dragonfly",
            "id": "Capung Prisma",
            "ja": "プリズムトンボ"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "epic",
        "habitat": [
            "glowgrove"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 75
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/codes.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "code-ptpl1204",
        "slug": "ptpl1204",
        "name": {
            "en": "PTPL1204",
            "id": "PTPL1204",
            "ja": "PTPL1204"
        },
        "description": {
            "en": "10 Curio Whistles (Limited Banner Currency)",
            "id": "10 Curio Whistles (Mata Uang Banner Terbatas)",
            "ja": "Curio Whistle ×10（限定バナー通貨）"
        },
        "code": "PTPL1204",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-cuptpl1204",
        "slug": "cuptpl1204",
        "name": {
            "en": "CUPTPL1204",
            "id": "CUPTPL1204",
            "ja": "CUPTPL1204"
        },
        "description": {
            "en": "1 Quartz, 10 Stone & 100 Dough",
            "id": "1 Quartz, 10 Stone, dan 100 Dough",
            "ja": "Quartz ×1、Stone ×10、Dough ×100"
        },
        "code": "CUPTPL1204",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-eb6bzw2fk4yv",
        "slug": "eb6bzw2fk4yv",
        "name": {
            "en": "EB6BZW2FK4YV",
            "id": "EB6BZW2FK4YV",
            "ja": "EB6BZW2FK4YV"
        },
        "description": {
            "en": "1 Sea Whistle (Standard Banner Currency) & 60 Lucasprout",
            "id": "1 Sea Whistle (Mata Uang Banner Standar) dan 60 Lucasprout",
            "ja": "Sea Whistle ×1（通常バナー通貨）とLucasprout ×60"
        },
        "code": "EB6BZW2FK4YV",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204cozy",
        "slug": "ptpl1204cozy",
        "name": {
            "en": "PTPL1204COZY",
            "id": "PTPL1204COZY",
            "ja": "PTPL1204COZY"
        },
        "description": {
            "en": "60 Lucasprout",
            "id": "60 Lucasprout",
            "ja": "Lucasprout ×60"
        },
        "code": "PTPL1204COZY",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204smurfs",
        "slug": "ptpl1204smurfs",
        "name": {
            "en": "PTPL1204SMURFS",
            "id": "PTPL1204SMURFS",
            "ja": "PTPL1204SMURFS"
        },
        "description": {
            "en": "100 Dough & 10 Flamewood",
            "id": "100 Dough dan 10 Flamewood",
            "ja": "Dough ×100、Flamewood ×10"
        },
        "code": "PTPL1204SMURFS",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204lifesim",
        "slug": "ptpl1204lifesim",
        "name": {
            "en": "PTPL1204LIFESIM",
            "id": "PTPL1204LIFESIM",
            "ja": "PTPL1204LIFESIM"
        },
        "description": {
            "en": "100 Dough, 10 Broken Wood & 8 Stone",
            "id": "100 Dough, 10 Broken Wood, dan 8 Stone",
            "ja": "Dough ×100、Broken Wood ×10、Stone ×8"
        },
        "code": "PTPL1204LIFESIM",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204chiitan",
        "slug": "ptpl1204chiitan",
        "name": {
            "en": "PTPL1204CHIITAN",
            "id": "PTPL1204CHIITAN",
            "ja": "PTPL1204CHIITAN"
        },
        "description": {
            "en": "2 Quartz & 100 Dough",
            "id": "2 Quartz dan 100 Dough",
            "ja": "Quartz ×2、Dough ×100"
        },
        "code": "PTPL1204CHIITAN",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204muffin",
        "slug": "ptpl1204muffin",
        "name": {
            "en": "PTPL1204MUFFIN",
            "id": "PTPL1204MUFFIN",
            "ja": "PTPL1204MUFFIN"
        },
        "description": {
            "en": "100 Dough & 10 Broken Wood",
            "id": "100 Dough dan 10 Broken Wood",
            "ja": "Dough ×100、Broken Wood ×10"
        },
        "code": "PTPL1204MUFFIN",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204winx",
        "slug": "ptpl1204winx",
        "name": {
            "en": "PTPL1204WINX",
            "id": "PTPL1204WINX",
            "ja": "PTPL1204WINX"
        },
        "description": {
            "en": "100 Dough & 10 Raw Timber",
            "id": "100 Dough dan 10 Raw Timber",
            "ja": "Dough ×100、Raw Timber ×10"
        },
        "code": "PTPL1204WINX",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204loopy",
        "slug": "ptpl1204loopy",
        "name": {
            "en": "PTPL1204LOOPY",
            "id": "PTPL1204LOOPY",
            "ja": "PTPL1204LOOPY"
        },
        "description": {
            "en": "100 Dough & 2 Iron Ore",
            "id": "100 Dough dan 2 Iron Ore",
            "ja": "Dough ×100、Iron Ore ×2"
        },
        "code": "PTPL1204LOOPY",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204mirala",
        "slug": "ptpl1204mirala",
        "name": {
            "en": "PTPL1204MIRALA",
            "id": "PTPL1204MIRALA",
            "ja": "PTPL1204MIRALA"
        },
        "description": {
            "en": "100 Dough & 10 Broken Wood",
            "id": "100 Dough dan 10 Broken Wood",
            "ja": "Dough ×100、Broken Wood ×10"
        },
        "code": "PTPL1204MIRALA",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204planet",
        "slug": "ptpl1204planet",
        "name": {
            "en": "PTPL1204PLANET",
            "id": "PTPL1204PLANET",
            "ja": "PTPL1204PLANET"
        },
        "description": {
            "en": "100 Dough & 10 Broken Seashell",
            "id": "100 Dough dan 10 Broken Seashell",
            "ja": "Dough ×100、Broken Seashell ×10"
        },
        "code": "PTPL1204PLANET",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204ga",
        "slug": "ptpl1204ga",
        "name": {
            "en": "PTPL1204GA",
            "id": "PTPL1204GA",
            "ja": "PTPL1204GA"
        },
        "description": {
            "en": "100 Dough, 10 Broken Wood & 8 Stone",
            "id": "100 Dough, 10 Broken Wood, dan 8 Stone",
            "ja": "Dough ×100、Broken Wood ×10、Stone ×8"
        },
        "code": "PTPL1204GA",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204life3",
        "slug": "ptpl1204life3",
        "name": {
            "en": "PTPL1204LIFE3",
            "id": "PTPL1204LIFE3",
            "ja": "PTPL1204LIFE3"
        },
        "description": {
            "en": "3 Quartz",
            "id": "3 Quartz",
            "ja": "Quartz ×3"
        },
        "code": "PTPL1204LIFE3",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptplcozygift",
        "slug": "ptplcozygift",
        "name": {
            "en": "PTPLCOZYGIFT",
            "id": "PTPLCOZYGIFT",
            "ja": "PTPLCOZYGIFT"
        },
        "description": {
            "en": "5 Curio Whistles (Limited Banner Currency)",
            "id": "5 Curio Whistles (Mata Uang Banner Terbatas)",
            "ja": "Curio Whistle ×5（限定バナー通貨）"
        },
        "code": "PTPLCOZYGIFT",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-9t7bhky6wlqd",
        "slug": "9t7bhky6wlqd",
        "name": {
            "en": "9T7BHKY6WLQD",
            "id": "9T7BHKY6WLQD",
            "ja": "9T7BHKY6WLQD"
        },
        "description": {
            "en": "50 Dough",
            "id": "50 Dough",
            "ja": "Dough ×50"
        },
        "code": "9T7BHKY6WLQD",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/fish.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "fish-01",
        "slug": "moonfish",
        "name": {
            "en": "Moonfish",
            "id": "Ikan Bulan",
            "ja": "月魚"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "common",
        "habitat": [
            "moonlit-lake"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "clear"
        ],
        "sellPrice": 12
    },
    {
        "id": "fish-02",
        "slug": "glassfin",
        "name": {
            "en": "Glassfin",
            "id": "Sirip Kaca",
            "ja": "ガラスヒレウオ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "uncommon",
        "habitat": [
            "crystal-cove"
        ],
        "timeOfDay": [
            "morning",
            "afternoon"
        ],
        "weather": [
            "sunny"
        ],
        "sellPrice": 24
    },
    {
        "id": "fish-03",
        "slug": "comet-koi",
        "name": {
            "en": "Comet Koi",
            "id": "Koi Komet",
            "ja": "彗星コイ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "rare",
        "habitat": [
            "moonlit-lake"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 46
    },
    {
        "id": "fish-04",
        "slug": "prism-goby",
        "name": {
            "en": "Prism Goby",
            "id": "Goby Prisma",
            "ja": "プリズムハゼ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "common",
        "habitat": [
            "crystal-cove"
        ],
        "timeOfDay": [
            "morning"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 9
    },
    {
        "id": "fish-05",
        "slug": "orbit-ray",
        "name": {
            "en": "Orbit Ray",
            "id": "Pari Orbit",
            "ja": "オービットエイ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "epic",
        "habitat": [
            "starlight-bay"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 88
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/furniture.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "furniture-01",
        "slug": "cloud-window-seat",
        "name": {
            "en": "Cloud Window Seat",
            "id": "Kursi Jendela Awan",
            "ja": "くも窓のベンチ"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "style": "cozy",
        "colors": [
            "cream",
            "blue"
        ],
        "source": {
            "en": "Sample home catalog",
            "id": "Katalog rumah contoh",
            "ja": "サンプル家具カタログ"
        }
    },
    {
        "id": "furniture-02",
        "slug": "moon-phase-lamp",
        "name": {
            "en": "Moon Phase Lamp",
            "id": "Lampu Fase Bulan",
            "ja": "月相ランプ"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "uncommon",
        "style": "celestial",
        "colors": [
            "violet",
            "silver"
        ],
        "source": {
            "en": "Sample traveling trader",
            "id": "Pedagang keliling contoh",
            "ja": "サンプル旅商人"
        }
    },
    {
        "id": "furniture-03",
        "slug": "orbit-bookshelf",
        "name": {
            "en": "Orbit Bookshelf",
            "id": "Rak Buku Orbit",
            "ja": "オービット本棚"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "rare",
        "style": "modern",
        "colors": [
            "wood",
            "violet"
        ],
        "source": {
            "en": "Sample crafting bench",
            "id": "Meja kerajinan contoh",
            "ja": "サンプル工作台"
        }
    },
    {
        "id": "furniture-04",
        "slug": "stardust-rug",
        "name": {
            "en": "Stardust Rug",
            "id": "Karpet Debu Bintang",
            "ja": "星くずのラグ"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "style": "cozy",
        "colors": [
            "blue",
            "cream"
        ],
        "source": {
            "en": "Sample seasonal event",
            "id": "Acara musiman contoh",
            "ja": "サンプル季節イベント"
        }
    },
    {
        "id": "furniture-05",
        "slug": "little-planet-globe",
        "name": {
            "en": "Little Planet Globe",
            "id": "Bola Planet Mini",
            "ja": "ちいさな惑星儀"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "epic",
        "style": "celestial",
        "colors": [
            "violet",
            "blue"
        ],
        "source": {
            "en": "Sample milestone reward",
            "id": "Hadiah pencapaian contoh",
            "ja": "サンプル達成報酬"
        }
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/items.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/neighbors.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/recipes.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "recipe-01",
        "slug": "cloudlet-cookies",
        "name": {
            "en": "Cloudlet Cookies",
            "id": "Kue Awan",
            "ja": "クラウドクッキー"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "cuisine": "baked",
        "ingredients": [
            {
                "itemId": "item-flour",
                "qty": 2
            },
            {
                "itemId": "item-cloudberry",
                "qty": 1
            }
        ],
        "kitchenware": "oven",
        "likedBy": [
            "neighbor-01"
        ]
    },
    {
        "id": "recipe-02",
        "slug": "moonmilk-tea",
        "name": {
            "en": "Moonmilk Tea",
            "id": "Teh Susu Bulan",
            "ja": "ムーンミルクティー"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "uncommon",
        "cuisine": "drink",
        "ingredients": [
            {
                "itemId": "item-moonmilk",
                "qty": 1
            },
            {
                "itemId": "item-lantern-leaf",
                "qty": 1
            }
        ],
        "kitchenware": "kettle",
        "likedBy": [
            "neighbor-02"
        ]
    },
    {
        "id": "recipe-03",
        "slug": "starlight-tart",
        "name": {
            "en": "Starlight Tart",
            "id": "Pai Cahaya Bintang",
            "ja": "星明かりのタルト"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "rare",
        "cuisine": "dessert",
        "ingredients": [
            {
                "itemId": "item-flour",
                "qty": 1
            },
            {
                "itemId": "item-stardust",
                "qty": 2
            }
        ],
        "kitchenware": "oven",
        "likedBy": [
            "neighbor-03"
        ]
    },
    {
        "id": "recipe-04",
        "slug": "sunset-garden-soup",
        "name": {
            "en": "Sunset Garden Soup",
            "id": "Sup Kebun Senja",
            "ja": "夕暮れガーデンスープ"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "uncommon",
        "cuisine": "soup",
        "ingredients": [
            {
                "itemId": "item-cloudberry",
                "qty": 1
            },
            {
                "itemId": "item-lantern-leaf",
                "qty": 2
            }
        ],
        "kitchenware": "pot",
        "likedBy": [
            "neighbor-04"
        ]
    },
    {
        "id": "recipe-05",
        "slug": "pebble-pudding",
        "name": {
            "en": "Pebble Pudding",
            "id": "Puding Kerikil",
            "ja": "こいしプリン"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "cuisine": "dessert",
        "ingredients": [
            {
                "itemId": "item-moonmilk",
                "qty": 1
            },
            {
                "itemId": "item-flour",
                "qty": 1
            }
        ],
        "kitchenware": "stove",
        "likedBy": [
            "neighbor-05"
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/shore-dwellers.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "shore-01",
        "slug": "pebble-crab",
        "name": {
            "en": "Pebble Crab",
            "id": "Kepiting Kerikil",
            "ja": "こいしガニ"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "common",
        "habitat": [
            "quiet-shore"
        ],
        "timeOfDay": [
            "morning",
            "afternoon"
        ],
        "weather": [
            "sunny"
        ],
        "sellPrice": 11
    },
    {
        "id": "shore-02",
        "slug": "tidepool-snail",
        "name": {
            "en": "Tidepool Snail",
            "id": "Siput Kolam Pasang",
            "ja": "潮だまりのカタツムリ"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "uncommon",
        "habitat": [
            "quiet-shore"
        ],
        "timeOfDay": [
            "morning"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 17
    },
    {
        "id": "shore-03",
        "slug": "star-sand-dollar",
        "name": {
            "en": "Star Sand Dollar",
            "id": "Koin Pasir Bintang",
            "ja": "星砂カシパン"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "rare",
        "habitat": [
            "starlight-bay"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "clear"
        ],
        "sellPrice": 39
    },
    {
        "id": "shore-04",
        "slug": "driftwood-sprite",
        "name": {
            "en": "Driftwood Sprite",
            "id": "Peri Kayu Apung",
            "ja": "流木のこびと"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "common",
        "habitat": [
            "driftwood-cove"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 7
    },
    {
        "id": "shore-05",
        "slug": "moon-shell",
        "name": {
            "en": "Moon Shell",
            "id": "Cangkang Bulan",
            "ja": "月の貝がら"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "epic",
        "habitat": [
            "driftwood-cove"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 67
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=_19k_ceu59geu1._.js.map