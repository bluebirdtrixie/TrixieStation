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
}),"[project]/src/components/search-box.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchBox",
    ()=>SearchBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$ADPMk5LB$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__useLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/react-ADPMk5LB.js [app-client] (ecmascript) <export o as useLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/navigation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$shortcut$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search-shortcut.ts [app-client] (ecmascript)");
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
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SearchBox.useMemo[results]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchCatalog"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchEntries"], query, 6)
    }["SearchBox.useMemo[results]"], [
        query
    ]);
    const hasQuery = query.trim().length > 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchBox.useEffect": ()=>{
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
                "SearchBox.useEffect": ()=>window.removeEventListener("keydown", handleKeyDown)
            })["SearchBox.useEffect"];
        }
    }["SearchBox.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "search-wrap",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "sr-only",
                htmlFor: "planet-search",
                children: t("searchLabel")
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "search-box",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        "aria-hidden": "true",
                        size: 18,
                        strokeWidth: 1.8
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-box.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        "aria-keyshortcuts": "/",
                        autoComplete: "off",
                        className: "search-input",
                        id: "planet-search",
                        onChange: (event)=>setQuery(event.currentTarget.value),
                        placeholder: t("searchPlaceholder"),
                        ref: inputRef,
                        type: "search",
                        value: query
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-box.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                        "aria-hidden": "true",
                        className: "search-shortcut",
                        children: "/"
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-box.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 66,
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
                lineNumber: 83,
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
                            href: `${categoryRoutes[entry.category]}/${entry.slug}`,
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
                                    lineNumber: 105,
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
                                            lineNumber: 113,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "search-result-category",
                                            children: tNavigation(categoryKey)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/search-box.tsx",
                                            lineNumber: 116,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 112,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    "aria-hidden": "true",
                                    className: "search-result-arrow",
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 120,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/search-box.tsx",
                            lineNumber: 96,
                            columnNumber: 17
                        }, this)
                    }, `${entry.category}-${entry.id}`, false, {
                        fileName: "[project]/src/components/search-box.tsx",
                        lineNumber: 95,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 91,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/search-box.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(SearchBox, "zcDehnIhRYws+kc+JD/kK/jUHwU=", false, function() {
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
        "id": "code-01",
        "slug": "demo-reward-code",
        "name": {
            "en": "Demo reward code",
            "id": "Kode reward demo",
            "ja": "デモ報酬コード"
        },
        "description": {
            "en": "This sample code is not redeemable. Replace it with a verified active code.",
            "id": "Kode contoh ini tidak dapat ditukarkan. Ganti dengan kode aktif yang terverifikasi.",
            "ja": "このサンプルコードは使用できません。確認済みの有効なコードに置き換えてください。"
        },
        "code": "DEMO-NOT-REDEEMABLE",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": true
    },
    {
        "id": "code-02",
        "slug": "sample-code-two",
        "name": {
            "en": "Sample code two",
            "id": "Kode contoh dua",
            "ja": "サンプルコード 2"
        },
        "description": {
            "en": "Placeholder only; no real reward is attached.",
            "id": "Hanya contoh; tidak ada hadiah sungguhan.",
            "ja": "仮データです。実際の報酬はありません。"
        },
        "code": "SAMPLE-EXPIRED-02",
        "status": "expired",
        "endsAt": "2025-01-01",
        "isPlaceholder": true
    },
    {
        "id": "code-03",
        "slug": "sample-code-three",
        "name": {
            "en": "Sample code three",
            "id": "Kode contoh tiga",
            "ja": "サンプルコード 3"
        },
        "description": {
            "en": "Placeholder only; no real reward is attached.",
            "id": "Hanya contoh; tidak ada hadiah sungguhan.",
            "ja": "仮データです。実際の報酬はありません。"
        },
        "code": "SAMPLE-EXPIRED-03",
        "status": "expired",
        "endsAt": "2025-02-01",
        "isPlaceholder": true
    },
    {
        "id": "code-04",
        "slug": "sample-code-four",
        "name": {
            "en": "Sample code four",
            "id": "Kode contoh empat",
            "ja": "サンプルコード 4"
        },
        "description": {
            "en": "Placeholder only; no real reward is attached.",
            "id": "Hanya contoh; tidak ada hadiah sungguhan.",
            "ja": "仮データです。実際の報酬はありません。"
        },
        "code": "SAMPLE-EXPIRED-04",
        "status": "expired",
        "endsAt": "2025-03-01",
        "isPlaceholder": true
    },
    {
        "id": "code-05",
        "slug": "sample-code-five",
        "name": {
            "en": "Sample code five",
            "id": "Kode contoh lima",
            "ja": "サンプルコード 5"
        },
        "description": {
            "en": "Placeholder only; no real reward is attached.",
            "id": "Hanya contoh; tidak ada hadiah sungguhan.",
            "ja": "仮データです。実際の報酬はありません。"
        },
        "code": "SAMPLE-EXPIRED-05",
        "status": "expired",
        "endsAt": "2025-04-01",
        "isPlaceholder": true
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
        "id": "neighbor-01",
        "slug": "luma",
        "name": {
            "en": "Luma",
            "id": "Luma",
            "ja": "ルマ"
        },
        "description": {
            "en": "Placeholder neighbor profile. Replace with verified game data.",
            "id": "Contoh profil tetangga. Ganti dengan data game yang terverifikasi.",
            "ja": "住民プロフィールの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "role": {
            "en": "Garden dreamer",
            "id": "Pencinta kebun",
            "ja": "庭づくりが好き"
        },
        "likedGifts": [
            "item-cloudberry",
            "item-lantern-leaf"
        ],
        "dislikedGifts": [
            "item-stardust"
        ]
    },
    {
        "id": "neighbor-02",
        "slug": "mori",
        "name": {
            "en": "Mori",
            "id": "Mori",
            "ja": "モリ"
        },
        "description": {
            "en": "Placeholder neighbor profile. Replace with verified game data.",
            "id": "Contoh profil tetangga. Ganti dengan data game yang terverifikasi.",
            "ja": "住民プロフィールの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "role": {
            "en": "Tea enthusiast",
            "id": "Penggemar teh",
            "ja": "お茶好き"
        },
        "likedGifts": [
            "item-moonmilk",
            "item-lantern-leaf"
        ],
        "dislikedGifts": [
            "item-flour"
        ]
    },
    {
        "id": "neighbor-03",
        "slug": "piko",
        "name": {
            "en": "Piko",
            "id": "Piko",
            "ja": "ピコ"
        },
        "description": {
            "en": "Placeholder neighbor profile. Replace with verified game data.",
            "id": "Contoh profil tetangga. Ganti dengan data game yang terverifikasi.",
            "ja": "住民プロフィールの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "role": {
            "en": "Curious stargazer",
            "id": "Pengamat bintang",
            "ja": "星に興味津々"
        },
        "likedGifts": [
            "item-stardust",
            "item-cloudberry"
        ],
        "dislikedGifts": [
            "item-moonmilk"
        ]
    },
    {
        "id": "neighbor-04",
        "slug": "sora",
        "name": {
            "en": "Sora",
            "id": "Sora",
            "ja": "ソラ"
        },
        "description": {
            "en": "Placeholder neighbor profile. Replace with verified game data.",
            "id": "Contoh profil tetangga. Ganti dengan data game yang terverifikasi.",
            "ja": "住民プロフィールの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "role": {
            "en": "Quiet cook",
            "id": "Koki yang tenang",
            "ja": "おだやかな料理人"
        },
        "likedGifts": [
            "item-cloudberry",
            "item-moonmilk"
        ],
        "dislikedGifts": [
            "item-lantern-leaf"
        ]
    },
    {
        "id": "neighbor-05",
        "slug": "nini",
        "name": {
            "en": "Nini",
            "id": "Nini",
            "ja": "ニニ"
        },
        "description": {
            "en": "Placeholder neighbor profile. Replace with verified game data.",
            "id": "Contoh profil tetangga. Ganti dengan data game yang terverifikasi.",
            "ja": "住民プロフィールの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "role": {
            "en": "Collector of small things",
            "id": "Kolektor benda kecil",
            "ja": "小さなものを集める人"
        },
        "likedGifts": [
            "item-flour",
            "item-stardust"
        ],
        "dislikedGifts": [
            "item-cloudberry"
        ]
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

//# sourceMappingURL=_0i-iyoz3tuz01._.js.map