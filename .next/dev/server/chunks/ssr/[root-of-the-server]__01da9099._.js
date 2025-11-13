module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Downloads/next_migrated_project_final/lib/db.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Migrated from src/utils/db.js
__turbopack_context__.s([
    "createAd",
    ()=>createAd,
    "deleteAd",
    ()=>deleteAd,
    "getCurrentUser",
    ()=>getCurrentUser,
    "getUserAds",
    ()=>getUserAds,
    "initDemoDB",
    ()=>initDemoDB,
    "listAds",
    ()=>listAds,
    "loginUser",
    ()=>loginUser,
    "logout",
    ()=>logout,
    "registerUser",
    ()=>registerUser,
    "updateAd",
    ()=>updateAd
]);
function initDemoDB() {
    // Initialize separate persistent stores: one for ads/session, one for users
    const DB_KEY = "tf_db_remote";
    const USERS_KEY = "tf_users";
    if (!localStorage.getItem(DB_KEY)) {
        const demo = {
            ads: [],
            session: null
        };
        localStorage.setItem(DB_KEY, JSON.stringify(demo));
    }
    if (!localStorage.getItem(USERS_KEY)) {
        const usersDemo = [];
        localStorage.setItem(USERS_KEY, JSON.stringify(usersDemo));
    }
}
function readDB() {
    return JSON.parse(localStorage.getItem("tf_db_remote") || "{}");
}
function writeDB(db) {
    localStorage.setItem("tf_db_remote", JSON.stringify(db));
    window.dispatchEvent(new Event("storage"));
}
// New helpers for separate users store
function readUsers() {
    return JSON.parse(localStorage.getItem("tf_users") || "[]");
}
function writeUsers(users) {
    localStorage.setItem("tf_users", JSON.stringify(users));
    window.dispatchEvent(new Event("storage"));
}
function registerUser({ username, password, tg }) {
    const users = readUsers();
    if (users.find((u)=>u.username === username)) return false;
    users.push({
        username,
        password,
        tg
    });
    writeUsers(users);
    // also set session in main DB
    const db = readDB();
    db.session = {
        username
    };
    writeDB(db);
    return true;
}
function loginUser({ username, password }) {
    const users = readUsers();
    const u = users.find((x)=>x.username === username && x.password === password);
    if (!u) return false;
    const db = readDB();
    db.session = {
        username
    };
    writeDB(db);
    return true;
}
function logout() {
    const db = readDB();
    db.session = null;
    writeDB(db);
}
function getCurrentUser() {
    const db = readDB();
    if (!db.session) return null;
    const users = readUsers();
    const u = users.find((x)=>x.username === db.session.username);
    return u ? {
        username: u.username,
        tg: u.tg
    } : null;
}
function listAds() {
    const db = readDB();
    return (db.ads || []).slice().reverse();
}
function createAd(ad) {
    const db = readDB();
    db.ads = db.ads || [];
    db.ads.push(ad);
    writeDB(db);
    return ad;
}
function updateAd(id, patch) {
    const db = readDB();
    db.ads = (db.ads || []).map((a)=>a.id === id ? {
            ...a,
            ...patch
        } : a);
    writeDB(db);
}
function deleteAd(id) {
    const db = readDB();
    db.ads = (db.ads || []).filter((a)=>a.id !== id);
    writeDB(db);
}
function getUserAds(username) {
    const db = readDB();
    return (db.ads || []).filter((a)=>a.owner === username).slice().reverse();
}
}),
"[project]/Downloads/next_migrated_project_final/app/admin/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/next_migrated_project_final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/next_migrated_project_final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$lib$2f$db$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/next_migrated_project_final/lib/db.js [app-ssr] (ecmascript)");
"use client";
;
;
;
// Безопасное чтение переменных окружения с fallback
const ADMIN_LOGIN = process.env.NEXT_PUBLIC_ADMIN_LOGIN || "";
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "";
function AdminPanel() {
    const [ads, setAds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [auth, setAuth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editing, setEditing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        username: "",
        password: ""
    });
    const [editData, setEditData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // Загружаем объявления при авторизации
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (auth) {
            const fetchAds = async ()=>{
                const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$lib$2f$db$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["listAds"])();
                setAds(data);
            };
            fetchAds();
        }
    }, [
        auth
    ]);
    const handleLogin = (e)=>{
        e.preventDefault();
        if (form.username === ADMIN_LOGIN && form.password === ADMIN_PASSWORD) {
            setAuth(true);
        } else {
            alert("Неверный логин или пароль");
        }
    };
    const handleEditClick = (ad)=>{
        setEditing(ad.id);
        setEditData({
            title: ad.title || "",
            description: ad.description || "",
            author: ad.author || ""
        });
    };
    const handleEditChange = (e)=>{
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };
    // Мгновенное обновление конкретного объявления
    const handleUpdate = async (id)=>{
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$lib$2f$db$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["updateAd"])(id, editData);
        setAds((prevAds)=>prevAds.map((ad)=>ad.id === id ? {
                    ...ad,
                    ...editData
                } : ad));
        setEditing(null);
    };
    // Мгновенное удаление объявления
    const handleDelete = async (id)=>{
        if (confirm("Удалить объявление?")) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$lib$2f$db$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteAd"])(id);
            setAds((prevAds)=>prevAds.filter((ad)=>ad.id !== id));
        }
    };
    // Фильтр объявлений по поиску
    const filteredAds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const q = searchQuery.toLowerCase();
        return ads.filter((ad)=>ad.title.toLowerCase().includes(q) || ad.author.toLowerCase().includes(q));
    }, [
        ads,
        searchQuery
    ]);
    if (!auth) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                maxWidth: 300,
                margin: "40px auto"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Вход в админ-панель"
                }, void 0, false, {
                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                    lineNumber: 99,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleLogin,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            placeholder: "Логин",
                            name: "username",
                            value: form.username,
                            onChange: (e)=>setForm({
                                    ...form,
                                    username: e.target.value
                                }),
                            required: true,
                            style: {
                                width: "100%",
                                marginBottom: 8
                            }
                        }, void 0, false, {
                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "password",
                            placeholder: "Пароль",
                            name: "password",
                            value: form.password,
                            onChange: (e)=>setForm({
                                    ...form,
                                    password: e.target.value
                                }),
                            required: true,
                            style: {
                                width: "100%",
                                marginBottom: 8
                            }
                        }, void 0, false, {
                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            style: {
                                width: "100%"
                            },
                            children: "Войти"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                            lineNumber: 119,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                    lineNumber: 100,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
            lineNumber: 98,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            padding: 40,
            maxWidth: 900,
            margin: "0 auto"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: "Админ-панель: объявления"
            }, void 0, false, {
                fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "text",
                placeholder: "Поиск по заголовку или автору...",
                value: searchQuery,
                onChange: (e)=>setSearchQuery(e.target.value),
                style: {
                    width: "100%",
                    padding: 8,
                    marginTop: 20,
                    marginBottom: 20,
                    borderRadius: 4,
                    border: "1px solid #ccc"
                }
            }, void 0, false, {
                fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                style: {
                    width: "100%",
                    borderCollapse: "collapse"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    style: {
                                        border: "1px solid #eee",
                                        padding: 8
                                    },
                                    children: "ID"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 150,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    style: {
                                        border: "1px solid #eee",
                                        padding: 8
                                    },
                                    children: "Заголовок"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 151,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    style: {
                                        border: "1px solid #eee",
                                        padding: 8
                                    },
                                    children: "Описание"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 152,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    style: {
                                        border: "1px solid #eee",
                                        padding: 8
                                    },
                                    children: "Автор"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 153,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    style: {
                                        border: "1px solid #eee",
                                        padding: 8
                                    },
                                    children: "Действия"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 154,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                            lineNumber: 149,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                        lineNumber: 148,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        children: [
                            filteredAds.map((ad)=>editing === ad.id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    style: {
                                        background: "#f9f9f9"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: ad.id
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 161,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "title",
                                                placeholder: "Заголовок",
                                                value: editData.title,
                                                onChange: handleEditChange,
                                                style: {
                                                    width: "100%"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                                lineNumber: 163,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 162,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                name: "description",
                                                placeholder: "Описание",
                                                value: editData.description,
                                                onChange: handleEditChange,
                                                style: {
                                                    width: "100%"
                                                },
                                                rows: 2
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                                lineNumber: 172,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 171,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                name: "author",
                                                placeholder: "Автор",
                                                value: editData.author,
                                                onChange: handleEditChange,
                                                style: {
                                                    width: "100%"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                                lineNumber: 182,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 181,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>handleUpdate(ad.id),
                                                    style: {
                                                        marginRight: 8
                                                    },
                                                    children: "Сохранить"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                                    lineNumber: 191,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setEditing(null),
                                                    children: "Отмена"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                                    lineNumber: 194,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 190,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, ad.id, true, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 160,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: ad.id
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 199,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: ad.title
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 200,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: ad.description
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 201,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: ad.author
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 202,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            style: {
                                                border: "1px solid #eee",
                                                padding: 8
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>handleEditClick(ad),
                                                    style: {
                                                        marginRight: 8
                                                    },
                                                    children: "Редактировать"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>handleDelete(ad.id),
                                                    children: "Удалить"
                                                }, void 0, false, {
                                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                            lineNumber: 203,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, ad.id, true, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 198,
                                    columnNumber: 15
                                }, this)),
                            filteredAds.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    colSpan: 5,
                                    style: {
                                        textAlign: "center",
                                        padding: 20
                                    },
                                    children: "Объявления не найдены"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                    lineNumber: 214,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                                lineNumber: 213,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
        lineNumber: 128,
        columnNumber: 5
    }, this);
}
function AdminPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$next_migrated_project_final$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AdminPanel, {}, void 0, false, {
        fileName: "[project]/Downloads/next_migrated_project_final/app/admin/page.tsx",
        lineNumber: 226,
        columnNumber: 10
    }, this);
}
}),
"[project]/Downloads/next_migrated_project_final/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/Downloads/next_migrated_project_final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Downloads/next_migrated_project_final/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/Downloads/next_migrated_project_final/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Downloads/next_migrated_project_final/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__01da9099._.js.map