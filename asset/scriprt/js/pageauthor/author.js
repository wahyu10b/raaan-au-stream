var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _a, _b;
var STORE_KEY = "raaan_au_projects";
var ACCOUNT_KEY = "raaan_au_accounts";
var SESSION_KEY = "raaan_au_session";
var FAVORITE_KEY = "raaan_au_favorites";
var HISTORY_KEY = "raaan_au_history";
var PROGRESS_KEY = "raaan_au_progress";
var DISCLAIMER_KEY = "raaan_au_disclaimer_ok";
var ASSET_KEY = "raaan_au_assets";
var APP_VERSION = "1.0.0.0.14";
var STORAGE_PREFIX = "raaan_au_";
var SESSION_IDLE_MS = 5 * 24 * 60 * 60 * 1000;
var page = document.body.dataset.page;
var ROOT = document.body.dataset.root || "";
var READER_ROOT = "".concat(ROOT, "public/page/pagereader/");
var AUTHOR_ROOT = "".concat(ROOT, "public/page/pageauthor/");
var STYLE_ROOT = "".concat(ROOT, "public/page/styleau/");
var $ = function (id) { return document.getElementById(id); };
var q = function (sel, root) {
    if (root === void 0) { root = document; }
    return root.querySelector(sel);
};
var qa = function (sel, root) {
    if (root === void 0) { root = document; }
    return __spreadArray([], root.querySelectorAll(sel), true);
};
var BUNDLED_PROJECTS = [];
var state = {
    projects: [],
    accounts: [],
    selectedGenre: "Semua",
    inputCover: "",
    inputTab: "paste",
    libraryTab: ((_b = (_a = document.body) === null || _a === void 0 ? void 0 : _a.dataset) === null || _b === void 0 ? void 0 : _b.libraryTab) || new URLSearchParams(location.search).get("tab") || "favorite",
    workspaceTab: "editor",
    editorTab: "characters",
    sceneTab: "tweet",
    mediaTab: "image",
    scriptTab: "editor",
    mergeTab: "file",
    imageTab: "link",
    imageTarget: null,
    homeSearchKey: "",
    chapterSortDesc: true
};
function uid(prefix) {
    if (prefix === void 0) { prefix = "id"; }
    return "".concat(prefix, "_").concat(Date.now().toString(36), "_").concat(Math.random().toString(36).slice(2, 8));
}
function esc(v) {
    return String(v !== null && v !== void 0 ? v : "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
function clone(v) {
    return JSON.parse(JSON.stringify(v));
}
function toast(text, type) {
    if (type === void 0) { type = "info"; }
    var layer = $("toastLayer");
    if (!layer)
        return;
    var el = document.createElement("div");
    el.className = "toast ".concat(type);
    el.textContent = text;
    layer.appendChild(el);
    setTimeout(function () { return el.remove(); }, 2500);
}
function nowMs() {
    return Date.now();
}
function params() {
    return new URLSearchParams(location.search);
}
function saveProjects() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state.projects));
}
function saveAccounts() {
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(state.accounts));
}
function session() {
    try {
        var acc = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
        if (!acc)
            return null;
        var last = Number(acc.lastUsed || acc.loginAt || 0);
        if (last && nowMs() - last > SESSION_IDLE_MS) {
            localStorage.removeItem(SESSION_KEY);
            return null;
        }
        acc.lastUsed = nowMs();
        localStorage.setItem(SESSION_KEY, JSON.stringify(acc));
        return acc;
    }
    catch (_a) {
        return null;
    }
}
function setSession(acc) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(__assign(__assign({}, acc), { loginAt: nowMs(), lastUsed: nowMs() })));
}
function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}
function favorites() {
    try {
        return JSON.parse(localStorage.getItem(FAVORITE_KEY) || "[]");
    }
    catch (_a) {
        return [];
    }
}
function setFavorites(list) {
    localStorage.setItem(FAVORITE_KEY, JSON.stringify(list));
}
function historyList() {
    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    }
    catch (_a) {
        return [];
    }
}
function progressStore() {
    try {
        return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
    }
    catch (_a) {
        return {};
    }
}
function saveProgressStore(data) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
}
function pid(p) {
    return (p === null || p === void 0 ? void 0 : p.id) || (p === null || p === void 0 ? void 0 : p.storyId) || "";
}
function storyIdOf(p) {
    return (p === null || p === void 0 ? void 0 : p.storyId) || (p === null || p === void 0 ? void 0 : p.id) || "";
}
function seasonIdOf(p) {
    var _a, _b;
    return (p === null || p === void 0 ? void 0 : p.seasonId) || ((_a = p === null || p === void 0 ? void 0 : p.meta) === null || _a === void 0 ? void 0 : _a.seasonId) || ((_b = p === null || p === void 0 ? void 0 : p.meta) === null || _b === void 0 ? void 0 : _b.subtitle) || "season_1";
}
function storyKey(p) {
    return "".concat(storyIdOf(p), ":").concat(seasonIdOf(p));
}
function cid(ch) {
    return (ch === null || ch === void 0 ? void 0 : ch.id) || (ch === null || ch === void 0 ? void 0 : ch.chapterId) || "";
}
function chapterNumber(ch) {
    var _a, _b;
    return (_b = (_a = ch === null || ch === void 0 ? void 0 : ch.number) !== null && _a !== void 0 ? _a : ch === null || ch === void 0 ? void 0 : ch.chapterNumber) !== null && _b !== void 0 ? _b : 1;
}
function sid(scene) {
    return (scene === null || scene === void 0 ? void 0 : scene.id) || (scene === null || scene === void 0 ? void 0 : scene.sceneId) || "";
}
function mid(msg) {
    return (msg === null || msg === void 0 ? void 0 : msg.id) || (msg === null || msg === void 0 ? void 0 : msg.messageId) || "";
}
function bid(block) {
    return (block === null || block === void 0 ? void 0 : block.id) || (block === null || block === void 0 ? void 0 : block.blockId) || "";
}
function sceneType(scene) {
    return (scene === null || scene === void 0 ? void 0 : scene.type) || (scene === null || scene === void 0 ? void 0 : scene.mode) || "";
}
function storyProgressKey(p, ch) {
    return "".concat(storyKey(p), ":").concat(cid(ch));
}
function chapterProgress(p, ch) {
    var _a, _b, _c, _d, _e, _f, _g;
    var data = progressStore();
    var fromNew = (_c = (_b = (_a = data[storyKey(p)]) === null || _a === void 0 ? void 0 : _a.chapters) === null || _b === void 0 ? void 0 : _b[cid(ch)]) === null || _c === void 0 ? void 0 : _c.percent;
    var fromFlat = (_d = data[storyProgressKey(p, ch)]) === null || _d === void 0 ? void 0 : _d.percent;
    return Math.max(0, Math.min(100, Number((_g = (_f = (_e = fromNew !== null && fromNew !== void 0 ? fromNew : fromFlat) !== null && _e !== void 0 ? _e : ch === null || ch === void 0 ? void 0 : ch.progress) !== null && _f !== void 0 ? _f : ch === null || ch === void 0 ? void 0 : ch.readingProgressDefault) !== null && _g !== void 0 ? _g : 0)));
}
function setChapterProgress(p, ch, sceneIndex, total) {
    var _a, _b;
    if (!p || !ch || !total)
        return;
    var percent = sceneIndex >= total - 1 ? 100 : Math.round((sceneIndex / Math.max(total - 1, 1)) * 100);
    var data = progressStore();
    var key = storyKey(p);
    data[key] = data[key] || {
        projectId: pid(p),
        storyId: storyIdOf(p),
        seasonId: seasonIdOf(p),
        chapters: {}
    };
    var prev = Number(((_b = (_a = data[key].chapters) === null || _a === void 0 ? void 0 : _a[cid(ch)]) === null || _b === void 0 ? void 0 : _b.percent) || 0);
    data[key].chapters[cid(ch)] = {
        percent: Math.max(prev, percent),
        lastSceneIndex: sceneIndex,
        readAt: Date.now()
    };
    saveProgressStore(data);
}
function pushHistory(projectId, chapterId) {
    var p = state.projects.find(function (item) { return pid(item) === projectId || storyIdOf(item) === projectId; });
    var realProjectId = p ? pid(p) : projectId;
    var realStoryId = p ? storyIdOf(p) : projectId;
    var realSeasonId = p ? seasonIdOf(p) : "season_1";
    var list = historyList().filter(function (item) { return !(item.projectId === realProjectId && item.chapterId === chapterId); });
    list.unshift({
        projectId: realProjectId,
        storyId: realStoryId,
        seasonId: realSeasonId,
        chapterId: chapterId,
        at: Date.now()
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 60)));
}
function readerHash(value) {
    return String(value || "reader").split("").reduce(function (acc, ch) { return ((acc << 5) - acc + ch.charCodeAt(0)) >>> 0; }, 0);
}
function defaultCoverUrl(seed) {
    if (seed === void 0) { seed = ""; }
    return "".concat(ROOT, "asset/img/home/bannerhome.png");
}
function defaultHeroUrl(seed) {
    if (seed === void 0) { seed = ""; }
    return "".concat(ROOT, "asset/img/home/bannerhome.png");
}
function coverStyle(v, seed) {
    if (seed === void 0) { seed = ""; }
    var url = normalizeAssetUrl(v || defaultCoverUrl(seed));
    return "style=\"background-image:url('" + esc(url) + "')\"";
}
function ensureAuthorWorkspaceStructure() {
    var tabsWrap = document.querySelector("#workspaceEditorPanel > .tabs.scroll-tabs");
    if (tabsWrap && !tabsWrap.querySelector("[data-editor-tab='metadata']")) {
        var btn = document.createElement("button");
        btn.className = "tab";
        btn.dataset.editorTab = "metadata";
        btn.textContent = "Metadata AU";
        tabsWrap.insertBefore(btn, tabsWrap.firstChild);
    }
    var editorPanel = $("workspaceEditorPanel");
    if (editorPanel && !$("metaEditor")) {
        var section = document.createElement("section");
        section.className = "panel hidden";
        section.id = "metaEditor";
        editorPanel.insertBefore(section, $("charactersEditor"));
    }
}
function removeProjectData(projectId) {
    state.projects = state.projects.filter(function(p){ return pid(p) !== projectId && storyIdOf(p) !== projectId; });
    saveProjects();
    try {
        setFavorites(favoriteIds().filter(function(item){ return item !== projectId; }));
        var history = historyList().filter(function(item){ return String(item.projectId || item.storyId || "") !== String(projectId); });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
        var progress = progressStore();
        Object.keys(progress).forEach(function(key){ if (String(key).indexOf(projectId) === 0 || String((progress[key] || {}).projectId || "") === String(projectId)) delete progress[key]; });
        saveProgressStore(progress);
    } catch (_a) {}
}
function removeChapterFromProject(p, chapterId) {
    if (!p) return;
    p.chapters = (p.chapters || []).filter(function(ch){ return cid(ch) !== chapterId; });
    p.updatedAt = new Date().toISOString();
    saveProjects();
}

function normalizeAssetUrl(value) {
    var v = String(value || "").trim();
    if (!v) return "";
    if (/^(data:|blob:|https?:|file:|\/)/i.test(v)) return v;
    if (v.indexOf("../") === 0 || v.indexOf("./") === 0) return v;
    if (/^(asset|public|uploads|upload|img|images|media|storage)\//i.test(v)) return ROOT + v.replace(/^\.\//, "");
    if (/^[\w\-./%]+\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(v)) return ROOT + v.replace(/^\.\//, "");
    return v;
}
function firstCoverValue(list) {
    for (var i = 0; i < list.length; i++) {
        var raw = list[i];
        if (!raw) continue;
        if (typeof raw === "string" && raw.trim()) return raw.trim();
        if (typeof raw === "object") {
            var obj = raw;
            var nested = obj.url || obj.src || obj.path || obj.image || obj.cover || obj.data || obj.href;
            if (typeof nested === "string" && nested.trim()) return nested.trim();
        }
    }
    return "";
}
function projectCover(p, seed) {
    var meta = (p && p.meta) || {};
    var author = meta.author || p && p.author || {};
    var chapters = ((p && p.chapters) || []).slice();
    var firstChapter = chapters[0] || {};
    var raw = firstCoverValue([
        meta.cover, meta.coverUrl, meta.coverImage, meta.thumbnail, meta.poster, meta.banner, meta.background, meta.bg, meta.image,
        p && p.cover, p && p.coverUrl, p && p.coverImage, p && p.thumbnail, p && p.poster, p && p.banner, p && p.background, p && p.image,
        author.cover, author.avatar, firstChapter.cover, firstChapter.coverUrl, firstChapter.image, firstChapter.thumbnail
    ]);
    return normalizeAssetUrl(raw || defaultCoverUrl(seed || (p ? pid(p) : "cover")));
}
function syncProjectCover(p, value) {
    if (!p) return;
    var next = normalizeAssetUrl(value || projectCover(p, pid(p)) || "");
    p.meta = p.meta || {};
    if (next) {
        p.meta.cover = next;
        p.cover = next;
    }
}
function coverImageTag(p, alt, cls) {
    var url = projectCover(p, pid(p));
    return "<img class=\"" + esc(cls || "cover-img") + "\" src=\"" + esc(url) + "\" alt=\"" + esc(alt || ((p && p.meta && p.meta.title) || "Cover AU")) + "\" loading=\"lazy\" onerror=\"this.onerror=null;this.src='" + esc(defaultCoverUrl(p ? pid(p) : "cover")) + "';\" />";
}
function latestChapterByNumber(p) {
    var arr = ((p && p.chapters) || []).slice();
    arr.sort(function(a,b){ return Number(chapterNumber(b)) - Number(chapterNumber(a)); });
    return arr[0] || null;
}
function orderedChapters(p) {
    return ((p && p.chapters) || []).slice().sort(function(a,b){ return Number(chapterNumber(a)) - Number(chapterNumber(b)); });
}
function favoriteIds() {
    return favorites().map(function(item){
        if (typeof item === "string") return item;
        return String((item && (item.projectId || item.storyId || item.id || item.key)) || "");
    }).filter(Boolean);
}
function historyMatchesProject(h, p) {
    if (!h || !p) return false;
    var ids = [h.projectId, h.storyId, h.id, h.project_id, h.story_id].map(function(x){ return String(x || ""); });
    return ids.indexOf(String(pid(p))) >= 0 || ids.indexOf(String(storyIdOf(p))) >= 0 || ids.indexOf(String(storyKey(p))) >= 0;
}
function historyChapterId(h) {
    return String((h && (h.chapterId || h.chapter || h.chapter_id || h.cid)) || "");
}
function collectHistoryItems() {
    var rows = [];
    var raw = historyList();
    for (var i = 0; i < raw.length; i++) {
        var h = raw[i];
        for (var j = 0; j < state.projects.length; j++) {
            var p = state.projects[j];
            if (!historyMatchesProject(h, p)) continue;
            var hcid = historyChapterId(h);
            var ch = (p.chapters || []).find(function(item){ return cid(item) === hcid || String(chapterNumber(item)) === hcid; });
            if (ch) rows.push({ p: p, ch: ch, at: h.at || h.readAt || h.updatedAt || Date.now() });
            break;
        }
    }
    return rows;
}
function projectStatusLabel(p) {
    var meta = (p && p.meta) || {};
    var raw = String(meta.status || p.status || p.progressStatus || "Sedang berlangsung").trim().toLowerCase();
    if (/tamat|selesai|complete|completed|end/.test(raw)) return "Tamat";
    return "Sedang berlangsung";
}
function projectViews(p) {
    var meta = (p && p.meta) || {};
    return Number(meta.views || p.views || 0) || 0;
}
function nextReadChapter(p) {
    var ordered = orderedChapters(p);
    if (!ordered.length) return null;
    var rows = collectHistoryItems().filter(function(item){ return pid(item.p) === pid(p); }).sort(function(a,b){ return Number(b.at||0) - Number(a.at||0); });
    if (!rows.length) return ordered[0];
    var last = rows[0].ch;
    if (chapterProgress(p, last) < 100) return last;
    for (var i = 0; i < ordered.length; i++) {
        if (cid(ordered[i]) === cid(last) && ordered[i + 1]) return ordered[i + 1];
    }
    return last;
}
function emptyState(title, note) {
    return "<div class=\"empty-state rich-empty\"><strong>" + esc(title) + "</strong><span>" + esc(note || "") + "</span></div>";
}


function avatarStyle(v) {
    return v ? "style=\"background-image:url('".concat(esc(v), "')\"") : "";
}
function avatarText(name) {
    return esc(String(name || "?").slice(0, 1).toUpperCase());
}
function authorAccount(p) {
    var _a;
    var owner = (p === null || p === void 0 ? void 0 : p.owner) || ((_a = p === null || p === void 0 ? void 0 : p.meta) === null || _a === void 0 ? void 0 : _a.owner) || (p === null || p === void 0 ? void 0 : p.createdBy) || "";
    return state.accounts.find(function (x) { return x.username === owner; }) || null;
}
function authorName(p) {
    var acc = authorAccount(p);
    return (acc === null || acc === void 0 ? void 0 : acc.displayName) || (acc === null || acc === void 0 ? void 0 : acc.username) || (p === null || p === void 0 ? void 0 : p.owner) || "Author";
}
function authorUsername(p) {
    var acc = authorAccount(p);
    return (acc === null || acc === void 0 ? void 0 : acc.username) || (p === null || p === void 0 ? void 0 : p.owner) || "author";
}
function authorAvatar(p) {
    var acc = authorAccount(p);
    return (acc === null || acc === void 0 ? void 0 : acc.avatar) || "";
}
function authorLabel(p) {
    var name = authorName(p);
    var username = authorUsername(p);
    return username ? "".concat(name, " \u2022 @").concat(username) : name;
}
function timeAgo(ts) {
    var t = Number(new Date(ts || Date.now()).getTime());
    var diff = Math.max(0, Date.now() - t);
    var minute = Math.floor(diff / 60000);
    var hour = Math.floor(diff / 3600000);
    var day = Math.floor(diff / 86400000);
    if (minute < 1)
        return "baru saja";
    if (minute < 60)
        return "".concat(minute, " menit yang lalu");
    if (hour < 24)
        return "".concat(hour, " jam yang lalu");
    if (day === 1)
        return "kemarin";
    if (day < 7)
        return "".concat(day, " hari yang lalu");
    var week = Math.floor(day / 7);
    if (week < 5)
        return "".concat(week, " minggu yang lalu");
    var month = Math.floor(day / 30);
    if (month < 12)
        return "".concat(month, " bulan yang lalu");
    var year = Math.floor(day / 365);
    return "".concat(year, " tahun yang lalu");
}
function chapterDateLabel(p, ch) {
    return timeAgo((ch === null || ch === void 0 ? void 0 : ch.updatedAt) || (p === null || p === void 0 ? void 0 : p.updatedAt) || (p === null || p === void 0 ? void 0 : p.createdAt) || Date.now());
}
function projectGenres(p) {
    var _a;
    return ((_a = p === null || p === void 0 ? void 0 : p.meta) === null || _a === void 0 ? void 0 : _a.genres) || (p === null || p === void 0 ? void 0 : p.theme) || (p === null || p === void 0 ? void 0 : p.genre) || [];
}
function currentProject() {
    var id = params().get("id");
    return state.projects.find(function (p) { return pid(p) === id || storyIdOf(p) === id; });
}
function currentAuthorProjects() {
    var acc = session();
    if (!acc)
        return [];
    if (acc.role === "admin")
        return state.projects;
    return state.projects.filter(function (p) { return p.owner === acc.username; });
}
function mainCharacterId(p) {
    var _a, _b, _c, _d;
    return ((_b = (_a = p === null || p === void 0 ? void 0 : p.characters) === null || _a === void 0 ? void 0 : _a.find(function (c) { return c.role === "main" || c.isMain; })) === null || _b === void 0 ? void 0 : _b.id) || ((_d = (_c = p === null || p === void 0 ? void 0 : p.characters) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.id) || "";
}
function character(p, id) {
    var _a;
    return ((_a = p === null || p === void 0 ? void 0 : p.characters) === null || _a === void 0 ? void 0 : _a.find(function (c) { return c.id === id; })) || null;
}
function characterName(p, id) {
    var c = character(p, id);
    return (c === null || c === void 0 ? void 0 : c.displayName) || (c === null || c === void 0 ? void 0 : c.name) || id || "";
}
function uiOf(p, type) {
    p.ui = p.ui || {};
    var defaults = {
        chat: {
            theme: "dark",
            background: "",
            rightBubbleColor: "#087f5b",
            leftBubbleColor: "#272b34",
            accent: "#1f95ff"
        },
        group: {
            theme: "dark",
            background: "",
            rightBubbleColor: "#087f5b",
            leftBubbleColor: "#272b34",
            accent: "#1f95ff"
        },
        reallife: {
            theme: "dark",
            background: "",
            rightBubbleColor: "#70f26f",
            leftBubbleColor: "#ffffff",
            accent: "#ffffff"
        }
    };
    p.ui[type] = Object.assign({}, defaults[type], p.ui[type] || {});
    return p.ui[type];
}
function normalizeProject(raw, owner) {
    var _a, _b, _c, _d, _e, _f, _g;
    var p = clone(raw || {});
    p.schemaVersion = p.schemaVersion || "AU_STREAM_V12_5_FORMAT";
    p.id = p.id || p.storyId || uid("story");
    p.storyId = p.storyId || p.id;
    p.seasonId = p.seasonId || ((_a = p.meta) === null || _a === void 0 ? void 0 : _a.seasonId) || ((_b = p.meta) === null || _b === void 0 ? void 0 : _b.subtitle) || "season_1";
    p.owner = p.owner || owner || ((_c = session()) === null || _c === void 0 ? void 0 : _c.username) || ((_e = (_d = p.meta) === null || _d === void 0 ? void 0 : _d.author) === null || _e === void 0 ? void 0 : _e.username) || "raaan";
    p.createdAt = p.createdAt || ((_f = p.meta) === null || _f === void 0 ? void 0 : _f.createdAt) || new Date().toISOString();
    p.updatedAt = p.updatedAt || ((_g = p.meta) === null || _g === void 0 ? void 0 : _g.updatedAt) || p.createdAt;
    p.meta = p.meta || {};
    p.meta.title = p.meta.title || p.title || "Tanpa Judul";
    p.meta.subtitle = p.meta.subtitle || p.seasonId || "Season 1";
    p.meta.seasonTitle = p.meta.seasonTitle || p.meta.subtitle || p.seasonId || "Season 1";
    p.meta.description = p.meta.description || p.description || "";
    p.meta.cover = p.meta.cover || p.cover || "";
    p.meta.genres = p.meta.genres || p.theme || p.genre || [];
    p.meta.author = p.meta.author || p.author || {
        displayName: p.owner || "Author",
        username: p.owner || "author",
        avatar: ""
    };
    p.characters = Array.isArray(p.characters) ? p.characters : [];
    p.sceneProfiles = p.sceneProfiles || {};
    p.sceneProfiles.tweets = Array.isArray(p.sceneProfiles.tweets) ? p.sceneProfiles.tweets : [];
    p.sceneProfiles.chats = Array.isArray(p.sceneProfiles.chats) ? p.sceneProfiles.chats : [];
    p.sceneProfiles.groups = Array.isArray(p.sceneProfiles.groups) ? p.sceneProfiles.groups : [];
    p.sceneProfiles.reallife = Array.isArray(p.sceneProfiles.reallife) ? p.sceneProfiles.reallife : [];
    p.ui = p.ui || {};
    uiOf(p, "chat");
    uiOf(p, "group");
    uiOf(p, "reallife");
    p.chapters = Array.isArray(p.chapters) ? p.chapters : [];
    p.chapters.forEach(function (ch, chIndex) {
        var _a, _b, _c, _d, _e;
        ch.id = ch.id || ch.chapterId || uid("chapter_".concat(chIndex + 1));
        ch.chapterId = ch.chapterId || ch.id;
        ch.number = (_b = (_a = ch.number) !== null && _a !== void 0 ? _a : ch.chapterNumber) !== null && _b !== void 0 ? _b : chIndex + 1;
        ch.chapterNumber = (_c = ch.chapterNumber) !== null && _c !== void 0 ? _c : ch.number;
        ch.title = ch.title || "Chapter ".concat(ch.number);
        ch.createdAt = ch.createdAt || p.createdAt;
        ch.updatedAt = ch.updatedAt || p.updatedAt || ch.createdAt;
        ch.readingProgressDefault = (_e = (_d = ch.readingProgressDefault) !== null && _d !== void 0 ? _d : ch.progress) !== null && _e !== void 0 ? _e : 0;
        ch.progress = 0;
        ch.scenes = Array.isArray(ch.scenes) ? ch.scenes : [];
        ch.scenes.forEach(function (scene, sceneIndex) {
            var _a, _b;
            scene.id = scene.id || scene.sceneId || uid("scene_".concat(chIndex + 1, "_").concat(sceneIndex + 1));
            scene.sceneId = scene.sceneId || scene.id;
            scene.conversationId = scene.conversationId || "CV-".concat(ch.number, "-").concat(sceneIndex + 1);
            scene.type = scene.type || scene.mode || "chat";
            scene.mode = scene.mode || scene.type;
            scene.order = Number((_a = scene.order) !== null && _a !== void 0 ? _a : sceneIndex + 1);
            if (Array.isArray(scene.messages)) {
                scene.messages.forEach(function (msg, msgIndex) {
                    msg.id = msg.id || msg.messageId || uid("msg_".concat(chIndex + 1, "_").concat(sceneIndex + 1, "_").concat(msgIndex + 1));
                    msg.messageId = msg.messageId || msg.id;
                });
            }
            if (Array.isArray(scene.blocks)) {
                scene.blocks.forEach(function (block, blockIndex) {
                    block.id = block.id || block.blockId || uid("block_".concat(chIndex + 1, "_").concat(sceneIndex + 1, "_").concat(blockIndex + 1));
                    block.blockId = block.blockId || block.id;
                });
            }
            if (scene.type === "tweet" || scene.mode === "tweet") {
                var replies = Array.isArray(scene.replies) ? scene.replies.length : Number(((_b = scene.stats) === null || _b === void 0 ? void 0 : _b.replies) || 0) || 0;
                scene.stats = Object.assign({
                    replies: replies,
                    reposts: "auto",
                    likes: "auto",
                    bookmarks: "auto"
                }, scene.stats || {});
            }
        });
        ch.scenes.sort(function (a, b) { return Number(a.order || 0) - Number(b.order || 0); });
    });
    return p;
}
function normalizeUsername(value) {
    return String(value || "").trim().toLowerCase();
}
function defaultAccounts() {
    return [
        {
            username: "admin",
            password: "admin123",
            displayName: "Administrator",
            role: "admin",
            avatar: "",
            systemSeed: true,
            createdAt: 1710000000000,
            updatedAt: nowMs()
        },
        {
            username: "raaan",
            password: "raaan123",
            displayName: "RAAAN",
            role: "author",
            avatar: "",
            systemSeed: true,
            createdAt: 1710000000001,
            updatedAt: nowMs()
        },
        {
            username: "author",
            password: "author123",
            displayName: "Author Demo",
            role: "author",
            avatar: "",
            systemSeed: true,
            createdAt: 1710000000002,
            updatedAt: nowMs()
        }
    ];
}
function normalizeAccount(acc) {
    acc = acc || {};
    var username = normalizeUsername(acc.username);
    if (!username)
        return null;
    return {
        username: username,
        password: String(acc.password || ""),
        displayName: String(acc.displayName || acc.name || username),
        role: acc.role || "author",
        avatar: acc.avatar || "",
        systemSeed: !!acc.systemSeed,
        createdAt: Number(acc.createdAt || nowMs()),
        updatedAt: Number(acc.updatedAt || nowMs())
    };
}
function findAccount(username) {
    var key = normalizeUsername(username);
    return state.accounts.find(function (x) { return normalizeUsername(x.username) === key; }) || null;
}
function upsertDefaultAccounts() {
    var map = {};
    var normalized = [];
    (Array.isArray(state.accounts) ? state.accounts : []).forEach(function (acc) {
        var next = normalizeAccount(acc);
        if (!next || map[next.username])
            return;
        map[next.username] = true;
        normalized.push(next);
    });
    state.accounts = normalized;
    defaultAccounts().forEach(function (seedAcc) {
        var existing = findAccount(seedAcc.username);
        if (!existing) {
            state.accounts.push(seedAcc);
            return;
        }
        existing.displayName = existing.displayName || seedAcc.displayName;
        existing.role = existing.role || seedAcc.role;
        existing.avatar = existing.avatar || seedAcc.avatar;
        existing.systemSeed = true;
        existing.password = seedAcc.password;
        existing.updatedAt = nowMs();
    });
    saveAccounts();
}
function ensureAccountPanel() {
    var modal = $("accountModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.className = "modal hidden";
        modal.id = "accountModal";
        modal.innerHTML = "<div class=\"sheet\"><div class=\"sheet-head\"><h3>Login Author</h3><button class=\"icon-btn ghost\" data-close=\"accountModal\" aria-label=\"Tutup\"><i class=\"fa-solid fa-xmark\"></i></button></div><div class=\"tabs\"><button class=\"tab active\" data-auth-tab=\"login\">Login</button><button class=\"tab\" data-auth-tab=\"register\">Buat Akun</button></div><div id=\"loginPanel\"></div><div id=\"registerPanel\" class=\"hidden\"></div></div>";
        document.body.appendChild(modal);
    }
    var sheet = q(".sheet", modal) || modal;
    var tabs = q(".tabs", modal);
    if (!tabs) {
        tabs = document.createElement("div");
        tabs.className = "tabs";
        var head = q(".sheet-head", modal);
        if (head && head.nextSibling)
            sheet.insertBefore(tabs, head.nextSibling);
        else
            sheet.appendChild(tabs);
    }
    if (!q("[data-auth-tab='login']", modal) || !q("[data-auth-tab='register']", modal)) {
        tabs.innerHTML = "<button class=\"tab active\" data-auth-tab=\"login\">Login</button><button class=\"tab\" data-auth-tab=\"register\">Buat Akun</button>";
    }
    var loginPanel = $("loginPanel") || $("loginAuthPanel");
    if (!loginPanel) {
        loginPanel = document.createElement("div");
        loginPanel.id = "loginPanel";
        if (tabs && tabs.nextSibling)
            sheet.insertBefore(loginPanel, tabs.nextSibling);
        else
            sheet.appendChild(loginPanel);
    }
    if (!$("loginUsername") || !$("loginPassword") || !$("loginBtn")) {
        loginPanel.innerHTML = "<div class=\"input-grid\"><label class=\"field\"><span>Username</span><input class=\"input\" id=\"loginUsername\" autocomplete=\"username\" /></label><label class=\"field\"><span>Password</span><input class=\"input\" id=\"loginPassword\" type=\"password\" autocomplete=\"current-password\" /></label></div><button class=\"primary-wide\" id=\"loginBtn\">Login</button>";
    }
    var registerPanel = $("registerPanel") || $("registerAuthPanel");
    if (!registerPanel) {
        registerPanel = document.createElement("div");
        registerPanel.id = "registerPanel";
        registerPanel.className = "hidden";
        sheet.appendChild(registerPanel);
    }
    if (!$("registerDisplayName") || !$("registerUsername") || !$("registerPassword") || !$("registerConfirmPassword") || !$("registerBtn")) {
        registerPanel.innerHTML = "<div class=\"input-grid\"><label class=\"field\"><span>Nama Author</span><input class=\"input\" id=\"registerDisplayName\" autocomplete=\"name\" placeholder=\"Contoh: RAAAN\" /></label><label class=\"field\"><span>Username</span><input class=\"input\" id=\"registerUsername\" autocomplete=\"username\" placeholder=\"contoh: raaan\" /></label><label class=\"field\"><span>Password</span><input class=\"input\" id=\"registerPassword\" type=\"password\" autocomplete=\"new-password\" /></label><label class=\"field\"><span>Ulangi Password</span><input class=\"input\" id=\"registerConfirmPassword\" type=\"password\" autocomplete=\"new-password\" /></label></div><button class=\"secondary-wide\" id=\"registerBtn\">Buat Akun</button>";
    }
}
function seed() {
    upsertDefaultAccounts();
}
function load() {
    try {
        state.accounts = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "[]");
    }
    catch (_a) {
        state.accounts = [];
    }
    try {
        var raw = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
        var fromStorage = Array.isArray(raw) ? raw : [];
        var base = fromStorage.length ? fromStorage : (Array.isArray(BUNDLED_PROJECTS) ? BUNDLED_PROJECTS : []);
        state.projects = base.map(function (p) { return normalizeProject(p, p.owner); });
        if (!fromStorage.length && state.projects.length)
            saveProjects();
    }
    catch (_b) {
        state.projects = (Array.isArray(BUNDLED_PROJECTS) ? BUNDLED_PROJECTS : []).map(function (p) { return normalizeProject(p, p.owner); });
    }
    seed();
}
function isFavorite(p) {
    var ids = favoriteIds();
    return ids.indexOf(pid(p)) >= 0 || ids.indexOf(storyKey(p)) >= 0 || ids.indexOf(storyIdOf(p)) >= 0;
}

function favBadge(p) {
    return isFavorite(p) ? "<span class=\"fav-badge\"><i class=\"fa-solid fa-star\"></i></span>" : "";
}
function projectCard(p, linkPrefix) {
    if (linkPrefix === void 0) { linkPrefix = READER_ROOT; }
    syncProjectCover(p);
    var ch = latestChapterByNumber(p) || latestChapterOf(p) || (p.chapters || [])[0] || {};
    var cover = projectCover(p, pid(p));
    return "\n    <a class=\"latest-card\" href=\"" + linkPrefix + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\">\n      <div class=\"latest-cover\" " + coverStyle(cover, pid(p)) + ">\n        " + favBadge(p) + "\n      </div>\n      <div class=\"latest-title\"><span>" + esc(p.meta.title) + "</span><small>" + (cid(ch) ? "Chapter " + esc(chapterNumber(ch)) : "Belum ada chapter") + "</small></div>\n    </a>\n  ";
}

function chapterCard(p, ch, linkPrefix) {
    if (linkPrefix === void 0) { linkPrefix = READER_ROOT; }
    syncProjectCover(p);
    var href = linkPrefix + "deskripsi.html?id=" + encodeURIComponent(pid(p));
    var cover = projectCover(p, String(pid(p)) + "_" + String(cid(ch)));
    return "\n    <a class=\"latest-card\" href=\"" + href + "\">\n      <div class=\"latest-cover\" " + coverStyle(cover, String(pid(p)) + "_" + String(cid(ch))) + ">\n        " + favBadge(p) + "\n      </div>\n      <div class=\"latest-title\"><span>" + esc(p.meta.title) + "</span><small>Chapter " + esc(chapterNumber(ch)) + "</small></div>\n    </a>\n  ";
}

function latestChapterOf(p) {
    return __spreadArray([], (p.chapters || []), true).sort(function (a, b) {
        var da = new Date(a.updatedAt || p.updatedAt || p.createdAt || 0).getTime();
        var db = new Date(b.updatedAt || p.updatedAt || p.createdAt || 0).getTime();
        return db - da;
    })[0];
}
function recentLatestChapters(projects) {
    return (projects || [])
        .map(function (p) {
        var ch = latestChapterByNumber(p) || latestChapterOf(p);
        if (!ch) return null;
        return { p: p, ch: ch, date: new Date(ch.updatedAt || p.updatedAt || p.createdAt || 0).getTime() };
    })
        .filter(Boolean)
        .sort(function (a, b) { return b.date - a.date || Number(chapterNumber(b.ch)) - Number(chapterNumber(a.ch)); });
}

function renderHome() {
    var genreBox = $("genreChips");
    if (!genreBox) return;
    var homeSearch = $("homeSearchInput");
    var searchKey = ((homeSearch && homeSearch.value) || state.homeSearchKey || "").trim().toLowerCase();
    state.homeSearchKey = searchKey;
    var allGenres = ["Semua"].concat(Array.from(new Set(state.projects.flatMap(projectGenres))));
    genreBox.innerHTML = allGenres.map(function(g){ return "<button class=\"chip " + (state.selectedGenre === g ? "active" : "") + "\" data-genre=\"" + esc(g) + "\">" + esc(g) + "</button>"; }).join("");
    var projects = state.selectedGenre === "Semua" ? state.projects.slice() : state.projects.filter(function(p){ return projectGenres(p).includes(state.selectedGenre); });
    if (searchKey) projects = projects.filter(function(p){ return [p.meta.title, p.meta.description, authorName(p), authorUsername(p), p.owner].concat(projectGenres(p)).join(" ").toLowerCase().includes(searchKey); });
    var spotlight = $("homeSpotlight");
    if (spotlight) {
        var sp = projects[0] || state.projects[0];
        if (sp) {
            syncProjectCover(sp);
            var cover = projectCover(sp, pid(sp));
            spotlight.classList.remove("home-spotlight-empty");
            spotlight.style.backgroundImage = "url(" + JSON.stringify(cover) + ")";
            spotlight.innerHTML = "\n        <a class=\"home-spotlight-inner\" href=\"" + READER_ROOT + "deskripsi.html?id=" + encodeURIComponent(pid(sp)) + "\">\n          <div class=\"home-spotlight-copy\">\n            <div class=\"home-spotlight-kicker\">#1 Sorotan</div>\n            <div class=\"home-spotlight-title\">" + esc(sp.meta.title) + "</div>\n            <div class=\"home-spotlight-desc\">" + esc(sp.meta.description || ("oleh " + authorLabel(sp))) + "</div>\n          </div>\n        </a>";
        } else {
            spotlight.classList.add("home-spotlight-empty");
            spotlight.style.backgroundImage = "";
            spotlight.innerHTML = "<div class=\"home-empty-hero\"><b>Belum ada AU</b><span>Login sebagai author, lalu upload script JSON untuk menghidupkan beranda.</span></div>";
        }
    }
    var seenProjects = new Set();
    var historyRows = collectHistoryItems().filter(function(item){ return !searchKey || [item.p.meta.title, item.ch.title, authorName(item.p)].join(" ").toLowerCase().includes(searchKey); }).filter(function(item){ var key = pid(item.p); if (seenProjects.has(key)) return false; seenProjects.add(key); return true; }).slice(0,5);
    var continueTarget = $("continueStrip") || $("continueList");
    if (continueTarget) {
        var continueRow = continueTarget.previousElementSibling;
        continueTarget.classList.toggle("reader-hidden", !historyRows.length);
        if (continueRow && continueRow.classList && continueRow.classList.contains("section-row")) continueRow.classList.toggle("reader-hidden", !historyRows.length);
        continueTarget.innerHTML = historyRows.length ? historyRows.map(function(item){
            var p = item.p, ch = item.ch, at = item.at;
            return "\n              <a class=\"continue-card\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\">\n                <div class=\"card-cover\" " + coverStyle(projectCover(p, pid(p)), pid(p)) + ">" + favBadge(p) + "<span class=\"continue-chapter-badge\">Chapter " + esc(chapterNumber(ch)) + "</span></div>\n                <div class=\"card-title\"><span>" + esc(p.meta.title) + "</span><small>" + esc(timeAgo(at)) + "</small></div>\n              </a>";
        }).join("") : "";
    }
    var updateGrid = $("recommendedGrid") || $("updateGrid");
    if (updateGrid) updateGrid.innerHTML = recentLatestChapters(projects).slice(0, 12).map(function(item){ return chapterCard(item.p, item.ch); }).join("") || emptyState("Belum ada update", "Upload AU lewat panel author dulu.");
    var popularGrid = $("latestChapterGrid") || $("popularGrid");
    if (popularGrid) popularGrid.innerHTML = projects.slice(0, 12).map(function(p){ return projectCard(p); }).join("") || emptyState("Belum ada popular", "Data akan muncul setelah ada project.");
    var forYouGrid = $("forYouGrid");
    if (forYouGrid) forYouGrid.innerHTML = projects.slice().reverse().slice(0, 12).map(function(p){ return projectCard(p); }).join("") || emptyState("Belum ada rekomendasi", "Beranda masih kosong, bukan error.");
    qa("[data-genre]").forEach(function(btn){ btn.onclick = function(){ state.selectedGenre = btn.dataset.genre || "Semua"; renderHome(); }; });
    if (homeSearch && !homeSearch.dataset.bound) {
        homeSearch.dataset.bound = "1";
        var run = function(){ state.homeSearchKey = (homeSearch.value || "").trim().toLowerCase(); renderHome(); };
        homeSearch.addEventListener("input", run);
        homeSearch.addEventListener("keydown", function(e){ if (e.key === "Enter") run(); });
        var hsBtn = $("homeSearchBtn");
        if (hsBtn) hsBtn.addEventListener("click", run);
    }
}

function renderSearch() {
    var result = $("searchResult") || $("searchGrid");
    if (!result) return;
    var input = $("searchInput");
    var type = (params().get("type") || params().get("section") || "all").toLowerCase();
    var titleMap = { update: "Update", popular: "Popular", foryou: "For You", "for-you": "For You", all: "Jelajah" };
    var title = titleMap[type] || "Jelajah";
    var h1 = $("browseTitle") || document.querySelector(".sub-header h1");
    if (h1) h1.textContent = title;
    document.title = title + " - RAAAN AU";
    var draw = function () {
        var key = input ? input.value.trim().toLowerCase() : "";
        var rows = [];
        if (type === "update") {
            rows = recentLatestChapters(state.projects).map(function (item) { return { p: item.p, ch: item.ch, mode: "chapter" }; });
        } else if (type === "popular") {
            rows = state.projects.map(function (p) { return { p: p, ch: latestChapterByNumber(p), mode: "project" }; });
        } else if (type === "foryou" || type === "for-you") {
            rows = state.projects.slice().reverse().map(function (p) { return { p: p, ch: latestChapterByNumber(p), mode: "project" }; });
        } else {
            rows = state.projects.map(function (p) { return { p: p, ch: latestChapterByNumber(p), mode: "project" }; });
        }
        if (key) {
            rows = rows.filter(function (item) {
                var p = item.p;
                var hay = [p.meta.title, p.meta.description, authorName(p), authorUsername(p), p.owner].concat(projectGenres(p)).join(" ").toLowerCase();
                return hay.includes(key);
            });
        }
        result.innerHTML = rows.map(function (item) {
            return item.mode === "chapter" ? chapterCard(item.p, item.ch, READER_ROOT) : projectCard(item.p, READER_ROOT);
        }).join("") || "<div class=\"empty-state\">Belum ada data<br><span>Tambahkan AU dari panel author.</span></div>";
    };
    if (input) {
        var initial = params().get("q");
        if (initial && !input.value) input.value = initial;
        if (!input.dataset.boundSearch) {
            input.dataset.boundSearch = "1";
            input.addEventListener("input", draw);
        }
    }
    draw();
}

function renderLibrary() {
    var list = $("libraryList");
    if (!list) return;
    if (state.libraryTab === "download") state.libraryTab = "favorite";
    var search = $("librarySearchInput");
    var key = ((search && search.value) || "").trim().toLowerCase();
    qa("[data-library-tab]").forEach(function(btn){
        var tab = btn.dataset.libraryTab;
        btn.classList.toggle("reader-hidden", tab === "download");
        btn.classList.toggle("active", tab === state.libraryTab);
        btn.onclick = function(){
            if (tab === "download") return;
            state.libraryTab = tab;
            qa("[data-library-tab]").forEach(function(x){ x.classList.toggle("active", x.dataset.libraryTab === state.libraryTab); });
            renderLibrary();
        };
    });
    if (search && !search.dataset.bound) {
        search.dataset.bound = "1";
        search.addEventListener("input", renderLibrary);
        var sb = $("librarySearchBtn");
        if (sb) sb.onclick = renderLibrary;
    }
    if (state.libraryTab === "favorite") {
        var ids = favoriteIds();
        var rows = state.projects.filter(function(p){ return ids.indexOf(pid(p)) >= 0 || ids.indexOf(storyIdOf(p)) >= 0 || ids.indexOf(storyKey(p)) >= 0; });
        if (key) rows = rows.filter(function(p){ return [p.meta.title, p.meta.description, authorName(p)].concat(projectGenres(p)).join(" ").toLowerCase().includes(key); });
        list.className = "library-list favorite-list";
        list.innerHTML = rows.map(function(p){ return projectCard(p, READER_ROOT); }).join("") || emptyState("Belum ada favorit", "Tab tetap aktif. Tambahkan dari halaman deskripsi.");
        return;
    }
    var historyItems = collectHistoryItems();
    var byProject = new Map();
    for (var i = 0; i < historyItems.length; i++) {
        var item = historyItems[i];
        var keyId = pid(item.p);
        if (!byProject.has(keyId)) byProject.set(keyId, { p: item.p, latest: item, chapters: [] });
        var g = byProject.get(keyId);
        if (Number(item.at || 0) > Number(g.latest.at || 0)) g.latest = item;
        if (!g.chapters.some(function(x){ return cid(x.ch) === cid(item.ch); })) g.chapters.push(item);
    }
    var groups = Array.from(byProject.values()).sort(function(a,b){ return Number(b.latest.at || 0) - Number(a.latest.at || 0); });
    if (key) groups = groups.filter(function(g){ return [g.p.meta.title, authorName(g.p)].concat(g.chapters.map(function(x){ return x.ch.title || ("Chapter " + chapterNumber(x.ch)); })).join(" ").toLowerCase().includes(key); });
    list.className = "library-list history-list";
    list.innerHTML = groups.map(function(g){
        var p = g.p, latest = g.latest, chapters = g.chapters.slice().sort(function(a,b){ return Number(chapterNumber(b.ch)) - Number(chapterNumber(a.ch)); });
        var rows = chapters.map(function(item){
            var ch = item.ch, at = item.at;
            var pct = chapterProgress(p, ch);
            return "\n          <a class=\"history-chapter-row\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\">\n            <div><b>Chapter " + esc(chapterNumber(ch)) + "</b><span>" + esc(ch.title || "Tanpa judul") + "</span></div>\n            <small>" + esc(timeAgo(at)) + "</small>\n            <em>" + pct + "%</em>\n          </a>";
        }).join("");
        return "\n    <div class=\"history-reading-card history-group\">\n      <div class=\"history-main\">\n        <a class=\"history-cover\" href=\"" + READER_ROOT + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\" " + coverStyle(projectCover(p), pid(p)) + "></a>\n        <a class=\"history-info\" href=\"" + READER_ROOT + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\">\n          <strong>" + esc(p.meta.title) + "</strong>\n          <span>Chapter " + esc(chapterNumber(latest.ch)) + "</span>\n          <small>" + esc(timeAgo(latest.at)) + "</small>\n        </a>\n        <button class=\"history-toggle\" type=\"button\" aria-label=\"Tampilkan chapter\"><i class=\"fa-solid fa-chevron-down\"></i></button>\n      </div>\n      <div class=\"history-progress\">" + rows + "</div>\n    </div>";
    }).join("") || emptyState("Belum ada riwayat", "Tab tetap bisa dipindah walau data kosong.");
    qa(".history-toggle", list).forEach(function(btn){ btn.onclick = function(){ var node = btn.closest(".history-group"); if (node) node.classList.toggle("open"); }; });
}

function showDisclaimer(next) {
    if (localStorage.getItem(DISCLAIMER_KEY) === "1") {
        next();
        return;
    }
    var wrap = document.createElement("div");
    wrap.className = "modal";
    wrap.innerHTML = "\n    <div class=\"sheet\">\n      <div class=\"sheet-head\">\n        <h3>Disclaimer</h3>\n        <button class=\"icon-btn ghost\" data-x><i class=\"fa-solid fa-xmark\"></i></button>\n      </div>\n      <div class=\"empty-state\" style=\"line-height:1.6\">\n        Cerita ini fiksi. Nama, kejadian, konflik, dan percakapan dibuat untuk hiburan. Jangan jadikan dinamika toxic sebagai standar hubungan, manusia sudah cukup absurd tanpa perlu tutorial tambahan.\n      </div>\n      <button class=\"primary-wide\" data-ok>Lanjut Baca</button>\n    </div>\n  ";
    document.body.appendChild(wrap);
    wrap.querySelector("[data-x]").onclick = function () { return wrap.remove(); };
    wrap.querySelector("[data-ok]").onclick = function () {
        localStorage.setItem(DISCLAIMER_KEY, "1");
        wrap.remove();
        next();
    };
}
function chapterSceneInfo(ch) {
    var scenes = (ch === null || ch === void 0 ? void 0 : ch.scenes) || [];
    var total = scenes.length;
    var counts = scenes.reduce(function (acc, scene) {
        var type = sceneType(scene) || "scene";
        acc[type] = (acc[type] || 0) + 1;
        return acc;
    }, {});
    var parts = [
        counts.chat ? "".concat(counts.chat, " chat") : "",
        counts.group ? "".concat(counts.group, " grup") : "",
        counts.tweet ? "".concat(counts.tweet, " tweet") : "",
        (counts.reallife || counts.rl) ? "".concat(counts.reallife || counts.rl, " real life") : ""
    ].filter(Boolean);
    return "".concat(total, " scene").concat(parts.length ? " \u2022 ".concat(parts.join(" • ")) : "");
}
function chapterPreview(ch) {
    var scenes = __spreadArray([], ((ch === null || ch === void 0 ? void 0 : ch.scenes) || []), true).sort(function (a, b) { return Number(a.order || 0) - Number(b.order || 0); });
    for (var _i = 0, scenes_1 = scenes; _i < scenes_1.length; _i++) {
        var scene = scenes_1[_i];
        if (scene.text)
            return scene.text;
        var msg = (scene.messages || []).find(function (m) { return m.text || m.caption; });
        if (msg)
            return msg.text || msg.caption;
        var block = (scene.blocks || []).find(function (b) { return b.text || b.note; });
        if (block)
            return String(block.text || block.note || "").replace(/^\/\//, "").replace(/\/\/$/, "").replace(/^\//, "").replace(/\/$/, "");
    }
    return (ch === null || ch === void 0 ? void 0 : ch.title) || chapterSceneInfo(ch);
}
function renderDetail() {
    var p = currentProject();
    if (!p) {
        var dt = $("detailTitle");
        if (dt) dt.textContent = "Proyek tidak ditemukan";
        return;
    }
    syncProjectCover(p);
    var cover = projectCover(p, pid(p));
    var detailCover = $("detailCover");
    if (detailCover) {
        detailCover.style.backgroundImage = "";
        detailCover.innerHTML = coverImageTag(p, p.meta.title, "detail-cover-img");
    }
    var hero = $("detailHero");
    if (hero) hero.style.backgroundImage = "url(" + JSON.stringify(cover) + ")";
    var title = $("detailTitle");
    if (title) title.textContent = p.meta.title;
    var author = $("detailAuthor");
    if (author) author.innerHTML = "<div class=\"detail-author-column\"><span>Penulis</span><b>" + esc(authorName(p)) + "</b><small>@" + esc(authorUsername(p)) + "</small></div>";
    var stats = q(".detail-stats");
    if (stats) stats.innerHTML = "<div><i class=\"fa-regular fa-eye\"></i><span>" + esc(projectViews(p)) + "</span></div><div><i class=\"fa-regular fa-clock\"></i><span>" + esc(projectStatusLabel(p)) + "</span></div>";
    var tags = $("detailTags");
    if (tags) tags.innerHTML = projectGenres(p).map(function(tag){ return "<span>" + esc(tag) + "</span>"; }).join("");
    var readBtn = $("readNowBtn");
    if (tags && readBtn && tags.nextElementSibling !== readBtn) {
        readBtn.parentNode.insertBefore(tags, readBtn);
    }
    var desc = $("detailDescription");
    if (desc) {
        desc.textContent = p.meta.description || "";
        var oldToggle = document.getElementById("descriptionToggle");
        if (oldToggle) oldToggle.remove();
        desc.classList.remove("expanded");
        if ((p.meta.description || "").length > 170) {
            var toggle = document.createElement("button");
            toggle.type = "button";
            toggle.id = "descriptionToggle";
            toggle.className = "description-toggle";
            toggle.innerHTML = "<span>Lihat deskripsi lengkap</span><i class=\"fa-solid fa-chevron-down\"></i>";
            desc.insertAdjacentElement("afterend", toggle);
            toggle.onclick = function(){
                var open = desc.classList.toggle("expanded");
                toggle.innerHTML = open ? "<span>Tutup deskripsi</span><i class=\"fa-solid fa-chevron-up\"></i>" : "<span>Lihat deskripsi lengkap</span><i class=\"fa-solid fa-chevron-down\"></i>";
            };
        }
    }
    var chapterTitle = $("chapterTitle");
    if (chapterTitle) chapterTitle.textContent = "Daftar Chapter";
    if (readBtn) {
        readBtn.innerHTML = "<i class=\"fa-solid fa-play\"></i><span>Mulai Baca</span>";
        readBtn.onclick = function(){
            var ch = nextReadChapter(p);
            if (!ch) return toast("Chapter belum ada", "info");
            showDisclaimer(function(){ pushHistory(pid(p), cid(ch)); location.href = STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0"; });
        };
    }
    var favBtn = $("favoriteBtn");
    if (favBtn) {
        var fav = isFavorite(p);
        favBtn.classList.toggle("active", fav);
        favBtn.innerHTML = "<i class=\"" + (fav ? "fa-solid" : "fa-regular") + " fa-star\"></i><span>Favorit</span>";
        favBtn.onclick = function(e){
            if (e) e.preventDefault();
            var list = favoriteIds();
            var id = pid(p);
            var exists = list.indexOf(id) >= 0 || list.indexOf(storyIdOf(p)) >= 0 || list.indexOf(storyKey(p)) >= 0;
            var next = exists ? list.filter(function(item){ return item !== id && item !== storyIdOf(p) && item !== storyKey(p); }) : [id].concat(list);
            setFavorites(next);
            toast(exists ? "Dihapus dari favorit" : "Ditambahkan ke favorit", "success");
            renderDetail();
        };
    }
    var chapterSearch = $("chapterSearchInput");
    if (chapterSearch) {
        chapterSearch.type = "number";
        chapterSearch.inputMode = "numeric";
        chapterSearch.placeholder = "Chapter ke berapa";
    }
    var chapterKey = ((chapterSearch && chapterSearch.value) || "").trim();
    var chapters = p.chapters.filter(function(ch){ return !chapterKey || String(chapterNumber(ch)).indexOf(chapterKey) >= 0; }).sort(function(a,b){ return state.chapterSortDesc ? Number(chapterNumber(b)) - Number(chapterNumber(a)) : Number(chapterNumber(a)) - Number(chapterNumber(b)); });
    var chapterList = $("chapterList");
    if (chapterList) chapterList.innerHTML = chapters.map(function(ch){
        var pct = chapterProgress(p, ch);
        var title = ch.title || "Tanpa judul";
        return "\n        <a class=\"chapter-row chapter-compact-row " + (pct > 0 ? "active" : "") + "\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\" data-history=\"" + esc(cid(ch)) + "\">\n          " + coverImageTag(p, p.meta.title, "chapter-cover-img") + "\n          <div class=\"chapter-compact-copy\"><b>Chapter " + esc(chapterNumber(ch)) + "</b><span>" + esc(title) + "</span></div>\n          <div class=\"chapter-percent\">" + pct + "%</div>\n        </a>\n      ";
    }).join("") || emptyState("Tidak ada chapter", "Coba nomor lain atau tambahkan chapter di panel author.");
    if (chapterSearch && !chapterSearch.dataset.bound) {
        chapterSearch.dataset.bound = "1";
        chapterSearch.addEventListener("input", renderDetail);
        var csBtn = $("chapterSearchBtn");
        if (csBtn) csBtn.addEventListener("click", renderDetail);
        var sortBtn = document.querySelector(".chapter-search-row button[aria-label='Urutkan chapter']");
        if (sortBtn) sortBtn.onclick = function(){ state.chapterSortDesc = !state.chapterSortDesc; sortBtn.innerHTML = "<i class=\"fa-regular " + (state.chapterSortDesc ? "fa-square-caret-down" : "fa-square-caret-up") + "\"></i>"; renderDetail(); };
    }
    qa("[data-history]").forEach(function(a){ a.addEventListener("click", function(e){ e.preventDefault(); var chapterId = a.dataset.history; showDisclaimer(function(){ pushHistory(pid(p), chapterId); location.href = a.href; }); }); });
}

function sceneList(p, ch) {
    var intro = { type: "intro", mode: "intro", id: "".concat(cid(ch), "_intro"), sceneId: "".concat(cid(ch), "_intro") };
    return __spreadArray([intro], (ch.scenes || []).sort(function (a, b) { return Number(a.order || 0) - Number(b.order || 0); }), true);
}
function currentStream() {
    var p = state.projects.find(function (item) { return pid(item) === params().get("id") || storyIdOf(item) === params().get("id"); });
    var ch = p === null || p === void 0 ? void 0 : p.chapters.find(function (item) { return cid(item) === params().get("chapter"); });
    var sceneIndex = Number(params().get("scene") || 0);
    return { p: p, ch: ch, sceneIndex: sceneIndex, scenes: p && ch ? sceneList(p, ch) : [] };
}
function goStream(p, ch, scene) {
    location.href = "".concat(STYLE_ROOT, "chat.html?id=").concat(encodeURIComponent(pid(p)), "&chapter=").concat(encodeURIComponent(cid(ch)), "&scene=").concat(scene);
}
function setSceneIndex(i) {
    var ps = params();
    ps.set("scene", String(i));
    history.replaceState(null, "", "?".concat(ps.toString()));
    renderStream();
}
function renderStream() {
    var _a = currentStream(), p = _a.p, ch = _a.ch, sceneIndex = _a.sceneIndex, scenes = _a.scenes;
    if (!p || !ch) {
        $("streamArea").innerHTML = "<div class=\"empty-state\">Scene tidak ditemukan</div>";
        return;
    }
    var s = scenes[sceneIndex] || scenes[0];
    var chapterIndex = p.chapters.findIndex(function (item) { return cid(item) === cid(ch); });
    setChapterProgress(p, ch, sceneIndex, scenes.length);
    pushHistory(pid(p), cid(ch));
    var hasPrev = sceneIndex > 0 || chapterIndex > 0;
    var hasNext = sceneIndex < scenes.length - 1 || chapterIndex < p.chapters.length - 1;
    $("sceneCounter").textContent = "".concat(sceneIndex, "/").concat(Math.max(scenes.length - 1, 0));
    $("prevSceneBtn").disabled = !hasPrev;
    $("nextSceneBtn").disabled = !hasNext;
    $("prevSceneBtn").onclick = function () {
        if (sceneIndex > 0)
            return setSceneIndex(sceneIndex - 1);
        var prev = p.chapters[chapterIndex - 1];
        if (prev)
            goStream(p, prev, sceneList(p, prev).length - 1);
    };
    $("nextSceneBtn").onclick = function () {
        if (sceneIndex < scenes.length - 1)
            return setSceneIndex(sceneIndex + 1);
        var next = p.chapters[chapterIndex + 1];
        if (next)
            goStream(p, next, 0);
    };
    var type = sceneType(s);
    if (type === "intro")
        return renderIntroStream(p, ch);
    if (type === "tweet")
        return renderTweetStream(p, s);
    if (type === "chat")
        return renderChatStream(p, s, false);
    if (type === "group")
        return renderChatStream(p, s, true);
    if (type === "reallife" || type === "rl")
        return renderRealLifeStream(p, s);
}
function renderIntroStream(p, ch) {
    syncProjectCover(p);
    $("streamArea").innerHTML = "\n    <section class=\"stream-intro\">\n      <a class=\"back-btn\" style=\"position:absolute;left:18px;top:18px\" href=\"" + READER_ROOT + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      <div>\n        <div class=\"cover-large stream-cover-large\">" + coverImageTag(p, p.meta.title, "stream-cover-img") + "</div>\n        <h3>CHAPTER " + esc(chapterNumber(ch)) + "</h3>\n        <h2>" + esc(ch.title) + "</h2>\n        <p>" + esc(p.meta.title) + "</p>\n      </div>\n    </section>\n  ";
}

function streamAvatar(value, label) {
    return "<div class=\"avatar\" ".concat(avatarStyle(value), ">").concat(value ? "" : avatarText(label), "</div>");
}
function stableNumber(seed, min, max) {
    var h = 0;
    String(seed).split("").forEach(function (ch) {
        h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    });
    return min + (h % (max - min + 1));
}
function tweetStats(scene) {
    var _a, _b, _c, _d, _e, _f, _g;
    var seed = sid(scene) || scene.conversationId || scene.text || "tweet";
    var replies = Array.isArray(scene.replies) ? scene.replies.length : Number(((_a = scene.stats) === null || _a === void 0 ? void 0 : _a.replies) || 0) || 0;
    var reposts = ((_b = scene.stats) === null || _b === void 0 ? void 0 : _b.reposts) === "auto" || ((_c = scene.stats) === null || _c === void 0 ? void 0 : _c.reposts) == null ? stableNumber("".concat(seed, "-repost"), 1, 24) : Number(scene.stats.reposts || 0);
    var likes = ((_d = scene.stats) === null || _d === void 0 ? void 0 : _d.likes) === "auto" || ((_e = scene.stats) === null || _e === void 0 ? void 0 : _e.likes) == null ? stableNumber("".concat(seed, "-likes"), 12, 180) : Number(scene.stats.likes || 0);
    var bookmarks = ((_f = scene.stats) === null || _f === void 0 ? void 0 : _f.bookmarks) === "auto" || ((_g = scene.stats) === null || _g === void 0 ? void 0 : _g.bookmarks) == null ? stableNumber("".concat(seed, "-book"), 1, 38) : Number(scene.stats.bookmarks || 0);
    return { replies: replies, reposts: reposts, likes: likes, bookmarks: bookmarks };
}
function renderTweetStream(p, s) {
    var profile = p.sceneProfiles.tweets.find(function (x) { return x.id === s.profileId; }) || {};
    var st = tweetStats(s);
    $("streamArea").innerHTML = "\n    <section class=\"tweet-stage\">\n      <a class=\"back-btn\" style=\"margin-bottom:14px\" href=\"".concat(READER_ROOT, "deskripsi.html?id=").concat(encodeURIComponent(pid(p)), "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      <article class=\"tweet-card\">\n        <div class=\"tweet-profile\">\n          <div class=\"tweet-avatar\" ").concat(avatarStyle(profile.avatar), ">").concat(profile.avatar ? "" : avatarText(profile.displayName), "</div>\n          <div><h2>").concat(esc(profile.displayName || "Tweet"), " ").concat(profile.locked ? "🔒" : "", "</h2><p>@").concat(esc(profile.username || "username"), "</p></div>\n          <div class=\"tweet-menu\">\u2022\u2022\u2022</div>\n        </div>\n        <div class=\"tweet-text\">").concat(esc(s.text || ""), "</div>\n        <div class=\"tweet-time\">").concat(esc(s.time || ""), " \u00B7 ").concat(esc(s.date || ""), "</div>\n        <div class=\"tweet-metrics\">\n          <div><span>").concat(st.replies, "</span><i class=\"fa-regular fa-comment\"></i></div>\n          <div><span>").concat(st.reposts, "</span><i class=\"fa-solid fa-retweet\"></i></div>\n          <div><span>").concat(st.likes, "</span><i class=\"fa-regular fa-heart\"></i></div>\n          <div><span>").concat(st.bookmarks, "</span><i class=\"fa-regular fa-bookmark\"></i></div>\n          <div><i class=\"fa-solid fa-arrow-up-from-bracket\"></i></div>\n        </div>\n      </article>\n    </section>\n  ");
}
function isCallKind(kind) {
    return ["call", "phone", "voice_call", "missed_call", "video_call", "vc"].includes(kind);
}
function mediaTypeOf(item) {
    var kind = String((item === null || item === void 0 ? void 0 : item.kind) || "text").toLowerCase();
    if (kind === "image" || (item === null || item === void 0 ? void 0 : item.image))
        return "image";
    if (["audio", "voice", "voice_note", "voice_message"].includes(kind) || (item === null || item === void 0 ? void 0 : item.audio) || (item === null || item === void 0 ? void 0 : item.audioUrl))
        return "audio";
    if (["video_call", "vc"].includes(kind) || (item === null || item === void 0 ? void 0 : item.callType) === "video")
        return "videocall";
    if (isCallKind(kind) || (item === null || item === void 0 ? void 0 : item.callType) === "voice")
        return "call";
    return "text";
}
function callLabel(msg) {
    var mediaType = mediaTypeOf(msg);
    var status = String(msg.callStatus || msg.status || "").toLowerCase();
    var isVideo = mediaType === "videocall" || msg.callType === "video";
    var base = isVideo ? "Video call" : "Panggilan suara";
    if (status === "missed" || msg.kind === "missed_call")
        return "".concat(base, " tak terjawab");
    if (status === "declined")
        return "".concat(base, " ditolak");
    if (status === "ended" || status === "answered")
        return "".concat(base, " selesai");
    if (status === "outgoing")
        return "".concat(base, " keluar");
    if (status === "incoming")
        return "".concat(base, " masuk");
    return base;
}
function inlineTextWithTime(text, time, status) {
    return "\n    ".concat(text ? "<span class=\"bubble-text\">".concat(esc(text), "</span>") : "", "\n    ").concat(time || status ? "<span class=\"bubble-footer\"><span>".concat(esc(time || ""), "</span>").concat(status === "read" ? "<i class=\"fa-solid fa-check-double\"></i>" : status && !["missed", "declined", "answered", "ended", "incoming", "outgoing"].includes(status) ? "<i class=\"fa-solid fa-check\"></i>" : "", "</span>") : "", "\n  ");
}
function renderAudioContent(msg) {
    return "\n    <div class=\"audio-row\">\n      <span class=\"audio-play\"><i class=\"fa-solid fa-play\"></i></span>\n      <span class=\"audio-wave\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>\n      <b>".concat(esc(msg.duration || msg.length || "0:08"), "</b>\n    </div>\n  ");
}
function renderCallContent(msg) {
    var mediaType = mediaTypeOf(msg);
    var missed = String(msg.callStatus || msg.status || "").toLowerCase() === "missed" || msg.kind === "missed_call";
    var icon = mediaType === "videocall" ? "fa-video" : "fa-phone";
    var meta = [msg.duration, msg.callDirection || msg.direction].filter(Boolean).join(" • ");
    return "\n    <div class=\"call-card ".concat(missed ? "missed" : "", "\">\n      <span class=\"call-icon\"><i class=\"fa-solid ").concat(icon, "\"></i></span>\n      <span><strong>").concat(esc(callLabel(msg)), "</strong>").concat(meta ? "<small>".concat(esc(meta), "</small>") : "", "</span>\n    </div>\n  ");
}
function messageBubble(p, cfg, msg, isGroup, typeUi) {
    var _a;
    var rightId = cfg.rightCharacterId || mainCharacterId(p);
    var isRight = msg.from === rightId || (((_a = character(p, msg.from)) === null || _a === void 0 ? void 0 : _a.role) === "main" && !cfg.rightCharacterId);
    var c = character(p, msg.from);
    var col = isRight ? typeUi.rightBubbleColor : typeUi.leftBubbleColor;
    var type = mediaTypeOf(msg);
    var body = "";
    if (type === "image") {
        body = msg.image
            ? "<img class=\"bubble-media\" src=\"".concat(esc(msg.image), "\" alt=\"media\" />")
            : "<div class=\"media-empty\">Media belum diisi<small>".concat(esc(msg.imageNote || "Tambahkan gambar di tab Media."), "</small></div>");
        body += inlineTextWithTime(msg.caption || msg.text || "", msg.time, msg.status);
    }
    else if (type === "audio") {
        body = renderAudioContent(msg) + inlineTextWithTime(msg.caption || msg.text || "", msg.time, msg.status);
    }
    else if (type === "call" || type === "videocall") {
        body = renderCallContent(msg) + inlineTextWithTime(msg.caption || msg.text || "", msg.time, msg.status);
    }
    else {
        body = inlineTextWithTime(msg.text || "", msg.time, msg.status);
    }
    return "\n    <div class=\"msg-row ".concat(isRight ? "right" : "left", "\">\n      ").concat(!isRight ? "<div class=\"avatar-mini\" ".concat(avatarStyle(c === null || c === void 0 ? void 0 : c.avatar), ">").concat((c === null || c === void 0 ? void 0 : c.avatar) ? "" : avatarText((c === null || c === void 0 ? void 0 : c.displayName) || (c === null || c === void 0 ? void 0 : c.name)), "</div>") : "", "\n      <div class=\"bubble ").concat(type !== "text" ? "bubble-has-media" : "", "\" style=\"background:").concat(esc(col), "\">\n        ").concat(isGroup && !isRight ? "<div class=\"sender-name\">".concat(esc((c === null || c === void 0 ? void 0 : c.displayName) || msg.from), "</div>") : "", "\n        ").concat(body, "\n      </div>\n    </div>\n  ");
}
function renderChatStream(p, s, isGroup) {
    var cfg = isGroup
        ? p.sceneProfiles.groups.find(function (x) { return x.id === s.profileId; }) || {}
        : p.sceneProfiles.chats.find(function (x) { return x.id === s.profileId; }) || {};
    var typeUi = uiOf(p, isGroup ? "group" : "chat");
    var linked = character(p, cfg.characterId);
    var subtitle = isGroup ? (cfg.members || []).map(function (id) { return characterName(p, id); }).join(", ") : cfg.status || "online";
    var icons = isGroup
        ? "<i class=\"fa-solid fa-video\"></i><i class=\"fa-solid fa-ellipsis-vertical\"></i>"
        : "<i class=\"fa-solid fa-phone\"></i><i class=\"fa-solid fa-video\"></i>";
    $("streamArea").innerHTML = "\n    <header class=\"stream-head\">\n      <a class=\"back-btn\" href=\"".concat(READER_ROOT, "deskripsi.html?id=").concat(encodeURIComponent(pid(p)), "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      ").concat(streamAvatar(cfg.avatar || (linked === null || linked === void 0 ? void 0 : linked.avatar), isGroup ? cfg.groupName : cfg.contactName), "\n      <div><h1>").concat(esc(isGroup ? cfg.groupName : cfg.contactName), "</h1><p>").concat(esc(subtitle), "</p></div>\n      <div class=\"stream-icons\">").concat(icons, "</div>\n    </header>\n    <section class=\"chat-stage\" ").concat(typeUi.background ? "style=\"background-image:url('".concat(esc(typeUi.background), "')\"") : "", ">\n      <div class=\"scene-chip\">").concat(esc(s.title || (isGroup ? "Grup" : "Chat")), "</div>\n      <div class=\"message-list\">").concat((s.messages || []).map(function (m) { return messageBubble(p, cfg, m, isGroup, typeUi); }).join(""), "</div>\n    </section>\n  ");
}
function renderRLTextBlock(b) {
    var t = b.text || "";
    if (b.kind === "expression" || (/^\/[^/]/.test(t))) {
        return "<div class=\"rl-expression\">".concat(esc(t.replace(/^\//, "").replace(/\/$/, "")), "</div>");
    }
    if (b.kind === "action" || /^\/\//.test(t)) {
        return "<div class=\"rl-action\">".concat(esc(t.replace(/^\/\//, "").replace(/\/\/$/, "")), "</div>");
    }
    return "<div class=\"rl-note\">".concat(esc(t), "</div>");
}
function renderRealLifeStream(p, s) {
    var cfg = p.sceneProfiles.reallife.find(function (x) { return x.id === s.profileId; }) || {};
    var typeUi = uiOf(p, "reallife");
    var rightId = cfg.rightCharacterId || mainCharacterId(p);
    $("streamArea").innerHTML = "\n    <header class=\"stream-head\">\n      <a class=\"back-btn\" href=\"".concat(READER_ROOT, "deskripsi.html?id=").concat(encodeURIComponent(pid(p)), "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      <div><h1>").concat(esc(cfg.title || "real life"), "</h1></div>\n      <div class=\"stream-icons\"><i class=\"fa-solid fa-magnifying-glass\"></i><i class=\"fa-solid fa-phone\"></i><i class=\"fa-solid fa-bars\"></i></div>\n    </header>\n    <section class=\"rl-stage\" ").concat(typeUi.background ? "style=\"background-image:url('".concat(esc(typeUi.background), "')\"") : "", ">\n      <div class=\"rl-list\">\n        ").concat((s.blocks || [])
        .map(function (b) {
        var _a;
        if (b.kind === "read")
            return "";
        if (b.kind === "author")
            return "<div class=\"rl-author-note\">".concat(esc(b.text || ""), "</div>");
        if (["narration", "expression", "action"].includes(b.kind) || /^\//.test(b.text || ""))
            return renderRLTextBlock(b);
        if (b.kind === "image") {
            return "\n                <div class=\"rl-image-card\" data-fullscreen-src=\"".concat(esc(b.image || ""), "\">\n                  ").concat(b.image ? "<img src=\"".concat(esc(b.image), "\" alt=\"").concat(esc(b.note || "media"), "\">") : "<div class=\"media-preview\">".concat(esc(b.note || "Media belum diisi"), "</div>"), "\n                </div>\n              ");
        }
        var isRight = b.speaker === rightId || ((_a = character(p, b.speaker)) === null || _a === void 0 ? void 0 : _a.role) === "main";
        var c = character(p, b.speaker);
        return "\n              <div class=\"rl-msg ".concat(isRight ? "right" : "left", "\">\n                ").concat(!isRight ? "<div class=\"avatar-mini\" ".concat(avatarStyle(c === null || c === void 0 ? void 0 : c.avatar), ">").concat((c === null || c === void 0 ? void 0 : c.avatar) ? "" : avatarText((c === null || c === void 0 ? void 0 : c.displayName) || (c === null || c === void 0 ? void 0 : c.name)), "</div>") : "", "\n                <div>\n                  ").concat(!isRight ? "<div class=\"rl-name\">".concat(esc((c === null || c === void 0 ? void 0 : c.displayName) || b.speaker), "</div>") : "", "\n                  <div class=\"rl-bubble ").concat(isRight ? "right" : "left", "\" style=\"").concat(isRight ? "background:".concat(esc(typeUi.rightBubbleColor)) : "background:".concat(esc(typeUi.leftBubbleColor)), "\">\n                    <span class=\"bubble-text\">").concat(esc(b.text || ""), "</span>\n                    <span class=\"rl-time\">").concat(esc(b.time || ""), "</span>\n                  </div>\n                </div>\n              </div>\n            ");
    })
        .join(""), "\n      </div>\n    </section>\n  ");
}
function requireAuthor() {
    var acc = session();
    if (!acc) {
        location.href = ROOT + "index.html";
        return null;
    }
    var full = findAccount(acc.username);
    if (!full) {
        clearSession();
        location.href = ROOT + "index.html";
        return null;
    }
    return full;
}
function renderAuthorHome() {
    var acc = requireAuthor();
    if (!acc) return;
    var grid = $("authorGrid");
    if (!grid) return;
    var rows = currentAuthorProjects();
    grid.innerHTML = rows.map(function (p) {
        syncProjectCover(p);
        return "\n      <article class=\"author-manage-card\">\n        <button class=\"author-delete-project\" type=\"button\" data-delete-project=\"" + esc(pid(p)) + "\" aria-label=\"Hapus AU\"><i class=\"fa-solid fa-trash\"></i></button>\n        <a class=\"author-card\" href=\"" + AUTHOR_ROOT + "editor.html?id=" + encodeURIComponent(pid(p)) + "\">\n          <div class=\"author-cover\" " + coverStyle(projectCover(p), pid(p)) + "></div>\n          <div class=\"author-title\">" + esc(p.meta.title) + "<small>" + esc(projectStatusLabel(p)) + "</small></div>\n        </a>\n      </article>\n    ";
    }).join("") || emptyState("Belum ada AU", "Tekan tombol plus untuk menambahkan.");
    qa("[data-delete-project]", grid).forEach(function(btn){
        btn.onclick = function(e){
            e.preventDefault(); e.stopPropagation();
            var id = btn.dataset.deleteProject;
            if (!id || !confirm("Hapus AU ini beserta metadata dan semua chapternya?")) return;
            removeProjectData(id);
            toast("AU berhasil dihapus", "success");
            renderAuthorHome();
        };
    });
}

function openAuthorProfile() {
    var acc = session();
    var full = state.accounts.find(function (x) { return x.username === acc.username; });
    $("authorDisplayNameInput").value = full.displayName || full.username;
    $("authorUsernameReadonly").value = full.username;
    var av = $("authorAvatarPreview");
    av.style.backgroundImage = full.avatar ? "url('".concat(full.avatar, "')") : "";
    av.innerHTML = "".concat(full.avatar ? "" : avatarText(full.displayName || full.username), "<button class=\"avatar-pencil\" data-img-target=\"authorAvatar\"><i class=\"fa-solid fa-pencil\"></i></button>");
    openModal("authorProfileModal");
}
function saveAuthorProfile() {
    var acc = session();
    var full = state.accounts.find(function (x) { return x.username === acc.username; });
    full.displayName = $("authorDisplayNameInput").value.trim() || full.username;
    saveAccounts();
    setSession({ username: full.username, role: full.role });
    toast("Profil tersimpan", "success");
    closeModal("authorProfileModal");
    if (page === "author")
        renderAuthorHome();
}
function saveInputProject() {
    try {
        var acc = requireAuthor();
        if (!acc)
            return;
        if (state.inputTab === "file")
            return saveInputFile(acc);
        var raw = $("pasteScriptInput").value.trim();
        if (!raw)
            return toast("Script kosong", "error");
        var p = normalizeProject(JSON.parse(raw), acc.username);
        if (state.inputCover)
            p.meta.cover = state.inputCover;
        p.owner = acc.username;
        state.projects.unshift(p);
        saveProjects();
        toast("Project tersimpan", "success");
        location.href = "".concat(AUTHOR_ROOT, "editor.html?id=").concat(encodeURIComponent(pid(p)));
    }
    catch (_a) {
        toast("Script tidak valid", "error");
    }
}
function saveInputFile(acc) {
    return __awaiter(this, void 0, void 0, function () {
        var file, p, _a, _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    _e.trys.push([0, 2, , 3]);
                    file = $("scriptFileInput").files[0];
                    if (!file)
                        return [2 /*return*/, toast("File belum dipilih", "error")];
                    _a = normalizeProject;
                    _c = (_b = JSON).parse;
                    return [4 /*yield*/, file.text()];
                case 1:
                    p = _a.apply(void 0, [_c.apply(_b, [_e.sent()]), acc.username]);
                    if (state.inputCover)
                        p.meta.cover = state.inputCover;
                    p.owner = acc.username;
                    state.projects.unshift(p);
                    saveProjects();
                    toast("Project tersimpan", "success");
                    location.href = "".concat(AUTHOR_ROOT, "editor.html?id=").concat(encodeURIComponent(pid(p)));
                    return [3 /*break*/, 3];
                case 2:
                    _d = _e.sent();
                    toast("File tidak valid", "error");
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
function renderWorkspace() {
    var acc = requireAuthor();
    if (!acc) return;
    ensureAuthorWorkspaceStructure();
    var p = currentProject();
    if (!p || (acc.role !== "admin" && p.owner !== acc.username)) {
        $("workspaceTitle").textContent = "Project tidak tersedia";
        return;
    }
    syncProjectCover(p);
    $("workspaceTitle").textContent = p.meta.title;
    var meta = $("metaEditor");
    if (meta) meta.innerHTML = renderProjectMetaEditor(p);
    renderCharactersEditor(p);
    renderSceneEditor(p);
    renderMediaEditor(p);
    renderScriptEditor(p);
    renderPreview(p);
    var panels = { metadata: "metaEditor", characters: "charactersEditor", scene: "sceneEditor", image: "imageEditor", script: "scriptEditorPanel" };
    Object.keys(panels).forEach(function(key){ var el = $(panels[key]); if (el) el.classList.toggle("hidden", state.editorTab !== key); });
}
function renderProjectMetaEditor(p) {
    var cover = projectCover(p, pid(p));
    return "<article class=\"editor-card project-meta-editor\">" +
        "<div class=\"edit-top\"><div class=\"avatar-edit project-cover-edit\" style=\"background-image:url('" + esc(cover) + "')\"><button class=\"avatar-pencil\" data-img-target=\"projectCover\"><i class=\"fa-solid fa-pencil\"></i></button></div><div class=\"edit-title\"><strong>Metadata AU</strong><small>Judul, sinopsis, status, dan cover</small></div></div>" +
        "<div class=\"input-grid\">" +
        "<label class=\"field\"><span>Judul AU</span><input class=\"input\" data-meta-field=\"title\" value=\"" + esc(p.meta.title || "") + "\" /></label>" +
        "<label class=\"field\"><span>Status</span><select class=\"input\" data-meta-field=\"status\"><option value=\"Sedang berlangsung\"" + (projectStatusLabel(p) === "Sedang berlangsung" ? " selected" : "") + ">Sedang berlangsung</option><option value=\"Tamat\"" + (projectStatusLabel(p) === "Tamat" ? " selected" : "") + ">Tamat</option></select></label>" +
        "<label class=\"field\"><span>Genre, pisahkan koma</span><input class=\"input\" data-meta-field=\"genres\" value=\"" + esc(projectGenres(p).join(", ")) + "\" /></label>" +
        "</div>" +
        "<label class=\"field\"><span>Sinopsis</span><textarea class=\"input\" style=\"min-height:110px;resize:vertical\" data-meta-field=\"description\">" + esc(p.meta.description || "") + "</textarea></label>" +
        "</article>";
}


function charOptions(p, selected) {
    return p.characters.map(function (c) { return "<option value=\"".concat(esc(c.id), "\" ").concat(c.id === selected ? "selected" : "", ">").concat(esc(c.displayName || c.name), "</option>"); }).join("");
}
function renderCharactersEditor(p) {
    $("charactersEditor").innerHTML = "<div class=\"editor-grid\">" + p.characters.map(function (c) { return "\n      <article class=\"editor-card\">\n        <div class=\"edit-top\">\n          <div class=\"avatar-edit\" " + avatarStyle(c.avatar) + ">" + (c.avatar ? "" : avatarText(c.displayName || c.name)) + "<button class=\"avatar-pencil\" data-img-target=\"character:" + c.id + ":avatar\"><i class=\"fa-solid fa-pencil\"></i></button></div>\n          <div class=\"edit-title\"><strong>" + esc(c.displayName || c.name) + "</strong><small>" + esc(c.role || "") + "</small></div>\n        </div>\n        <div class=\"input-grid\">\n          <label class=\"field\"><span>Nama</span><input class=\"input\" data-char-field=\"" + c.id + ":displayName\" value=\"" + esc(c.displayName || "") + "\" /></label>\n          <label class=\"field\"><span>Username</span><input class=\"input\" data-char-field=\"" + c.id + ":username\" value=\"" + esc(c.username || "") + "\" /></label>\n          <label class=\"field\"><span>Role</span><input class=\"input\" data-char-field=\"" + c.id + ":role\" value=\"" + esc(c.role || "") + "\" /></label>\n        </div>\n      </article>\n    "; }).join("") + "</div>";
}

function themeSelect(dataset, value) {
    return "<select class=\"input\" ".concat(dataset, "><option value=\"dark\" ").concat(value === "dark" ? "selected" : "", ">Gelap</option><option value=\"light\" ").concat(value === "light" ? "selected" : "", ">Terang</option></select>");
}
function globalUiEditor(p, type) {
    var ui = uiOf(p, type);
    return "\n    <div class=\"global-ui\">\n      <div class=\"bg-ui\">\n        <div class=\"bg-thumb\" ".concat(ui.background ? "style=\"background-image:url('".concat(esc(ui.background), "')\"") : "", ">").concat(ui.background ? "" : "BG", "<button class=\"avatar-pencil\" data-img-target=\"ui:").concat(type, ":background\"><i class=\"fa-solid fa-pencil\"></i></button></div>\n        <label class=\"field\"><span>Background</span><input class=\"input\" data-ui-field=\"").concat(type, ":background\" value=\"").concat(esc(ui.background || ""), "\" /></label>\n      </div>\n      <div class=\"color-grid\">\n        <label class=\"field\"><span>Bubble Kanan</span><input type=\"color\" class=\"input\" data-ui-field=\"").concat(type, ":rightBubbleColor\" value=\"").concat(esc(ui.rightBubbleColor), "\" /></label>\n        <label class=\"field\"><span>Bubble Kiri</span><input type=\"color\" class=\"input\" data-ui-field=\"").concat(type, ":leftBubbleColor\" value=\"").concat(esc(ui.leftBubbleColor), "\" /></label>\n        <label class=\"field\"><span>Accent</span><input type=\"color\" class=\"input\" data-ui-field=\"").concat(type, ":accent\" value=\"").concat(esc(ui.accent), "\" /></label>\n      </div>\n    </div>\n  ");
}
function renderSceneEditor(p) {
    if (state.sceneTab === "tweet") {
        var scenes = p.chapters.flatMap(function (ch) { return ch.scenes.filter(function (s) { return sceneType(s) === "tweet"; }).map(function (scene) { return ({ ch: ch, scene: scene }); }); });
        $("sceneEditorContent").innerHTML = scenes.length
            ? "<div class=\"editor-grid\">".concat(scenes
                .map(function (_a) {
                var ch = _a.ch, scene = _a.scene;
                var profile = p.sceneProfiles.tweets.find(function (x) { return x.id === scene.profileId; }) || p.sceneProfiles.tweets[0] || {};
                return "\n              <article class=\"editor-card\">\n                <div class=\"edit-top\">\n                  <div class=\"avatar-edit\" ".concat(avatarStyle(profile.avatar), ">").concat(profile.avatar ? "" : avatarText(profile.displayName), "<button class=\"avatar-pencil\" data-img-target=\"tweet:").concat(profile.id, ":avatar\"><i class=\"fa-solid fa-pencil\"></i></button></div>\n                  <div class=\"edit-title\"><strong>Chapter ").concat(esc(chapterNumber(ch)), "</strong><small>").concat(esc(scene.title || "Tweet"), "</small></div>\n                </div>\n                <div class=\"input-grid\">\n                  <label class=\"field\"><span>Display Name</span><input class=\"input\" data-tweet-field=\"").concat(profile.id, ":displayName\" value=\"").concat(esc(profile.displayName || ""), "\" /></label>\n                  <label class=\"field\"><span>Username</span><input class=\"input\" data-tweet-field=\"").concat(profile.id, ":username\" value=\"").concat(esc(profile.username || ""), "\" /></label>\n                  <label class=\"field\"><span>Jam</span><input class=\"input\" data-scene-field=\"").concat(cid(ch), ":").concat(sid(scene), ":time\" value=\"").concat(esc(scene.time || ""), "\" /></label>\n                  <label class=\"field\"><span>Tanggal</span><input class=\"input\" data-scene-field=\"").concat(cid(ch), ":").concat(sid(scene), ":date\" value=\"").concat(esc(scene.date || ""), "\" /></label>\n                </div>\n                <label class=\"field\"><span>Isi Tweet</span><textarea class=\"input\" style=\"min-height:110px;resize:vertical\" data-scene-field=\"").concat(cid(ch), ":").concat(sid(scene), ":text\">").concat(esc(scene.text || ""), "</textarea></label>\n              </article>\n            ");
            })
                .join(""), "</div>")
            : "<div class=\"empty-state\">Belum ada scene tweet.</div>";
        return;
    }
    if (state.sceneTab === "chat") {
        $("sceneEditorContent").innerHTML =
            globalUiEditor(p, "chat") +
                "<div class=\"editor-grid\">".concat(p.sceneProfiles.chats
                    .map(function (cfg) {
                    var c = character(p, cfg.characterId);
                    return "\n            <article class=\"editor-card\">\n              <div class=\"edit-top\">\n                <div class=\"avatar-edit\" ".concat(avatarStyle(cfg.avatar || (c === null || c === void 0 ? void 0 : c.avatar)), ">").concat(cfg.avatar || (c === null || c === void 0 ? void 0 : c.avatar) ? "" : avatarText(cfg.contactName), "<button class=\"avatar-pencil\" data-img-target=\"chat:").concat(cfg.id, ":avatar\"><i class=\"fa-solid fa-pencil\"></i></button></div>\n                <div class=\"edit-title\"><strong>").concat(esc(cfg.contactName), "</strong><small>").concat(esc((c === null || c === void 0 ? void 0 : c.displayName) || ""), "</small></div>\n              </div>\n              <div class=\"input-grid\">\n                <label class=\"field\"><span>Nama Kontak</span><input class=\"input\" data-chat-field=\"").concat(cfg.id, ":contactName\" value=\"").concat(esc(cfg.contactName || ""), "\" /></label>\n                <label class=\"field\"><span>Nama Karakter</span><select class=\"input\" data-chat-field=\"").concat(cfg.id, ":characterId\">").concat(charOptions(p, cfg.characterId), "</select></label>\n                <label class=\"field\"><span>Status</span><input class=\"input\" data-chat-field=\"").concat(cfg.id, ":status\" value=\"").concat(esc(cfg.status || ""), "\" /></label>\n                <label class=\"field\"><span>Karakter Kanan</span><select class=\"input\" data-chat-field=\"").concat(cfg.id, ":rightCharacterId\">").concat(charOptions(p, cfg.rightCharacterId || mainCharacterId(p)), "</select></label>\n                <label class=\"field\"><span>Tema</span>").concat(themeSelect("data-chat-field=\"".concat(cfg.id, ":theme\""), cfg.theme || "dark"), "</label>\n              </div>\n            </article>\n          ");
                })
                    .join(""), "</div>");
        return;
    }
    if (state.sceneTab === "group") {
        $("sceneEditorContent").innerHTML =
            globalUiEditor(p, "group") +
                "<div class=\"editor-grid\">".concat(p.sceneProfiles.groups
                    .map(function (cfg) { return "\n          <article class=\"editor-card\">\n            <div class=\"edit-top\">\n              <div class=\"avatar-edit\" ".concat(avatarStyle(cfg.avatar), ">").concat(cfg.avatar ? "" : avatarText(cfg.groupName), "<button class=\"avatar-pencil\" data-img-target=\"group:").concat(cfg.id, ":avatar\"><i class=\"fa-solid fa-pencil\"></i></button></div>\n              <div class=\"edit-title\"><strong>").concat(esc(cfg.groupName), "</strong><small>").concat(esc((cfg.members || []).map(function (id) { return characterName(p, id); }).join(", ")), "</small></div>\n            </div>\n            <div class=\"input-grid\">\n              <label class=\"field\"><span>Nama Grup</span><input class=\"input\" data-group-field=\"").concat(cfg.id, ":groupName\" value=\"").concat(esc(cfg.groupName || ""), "\" /></label>\n              <label class=\"field\"><span>Anggota</span><input class=\"input\" data-group-members=\"").concat(cfg.id, "\" value=\"").concat(esc((cfg.members || []).join(", ")), "\" /></label>\n              <label class=\"field\"><span>Karakter Kanan</span><select class=\"input\" data-group-field=\"").concat(cfg.id, ":rightCharacterId\">").concat(charOptions(p, cfg.rightCharacterId || mainCharacterId(p)), "</select></label>\n              <label class=\"field\"><span>Tema</span>").concat(themeSelect("data-group-field=\"".concat(cfg.id, ":theme\""), cfg.theme || "dark"), "</label>\n            </div>\n          </article>\n        "); })
                    .join(""), "</div>");
        return;
    }
    $("sceneEditorContent").innerHTML =
        globalUiEditor(p, "reallife") +
            "<div class=\"editor-grid\">".concat(p.sceneProfiles.reallife
                .map(function (cfg) { return "\n        <article class=\"editor-card\">\n          <div class=\"edit-top\"><div class=\"avatar-edit\"><i class=\"fa-solid fa-location-dot\"></i></div><div class=\"edit-title\"><strong>".concat(esc(cfg.title || "real life"), "</strong><small>").concat(esc(cfg.theme || ""), "</small></div></div>\n          <div class=\"input-grid\">\n            <label class=\"field\"><span>Judul</span><input class=\"input\" data-rl-field=\"").concat(cfg.id, ":title\" value=\"").concat(esc(cfg.title || ""), "\" /></label>\n            <label class=\"field\"><span>Karakter Kanan</span><select class=\"input\" data-rl-field=\"").concat(cfg.id, ":rightCharacterId\">").concat(charOptions(p, cfg.rightCharacterId || mainCharacterId(p)), "</select></label>\n            <label class=\"field\"><span>Tema</span>").concat(themeSelect("data-rl-field=\"".concat(cfg.id, ":theme\""), cfg.theme || "dark"), "</label>\n          </div>\n        </article>\n      "); })
                .join(""), "</div>");
}
function sceneItemById(p, chId, scId, itemId) {
    var ch = p.chapters.find(function (x) { return cid(x) === chId; });
    var scene = ch === null || ch === void 0 ? void 0 : ch.scenes.find(function (x) { return sid(x) === scId; });
    if (!scene)
        return null;
    return (scene.messages || []).find(function (x) { return x.id === itemId || x.messageId === itemId; }) || (scene.blocks || []).find(function (x) { return x.id === itemId || x.blockId === itemId; }) || null;
}
function collectSceneMedia(p) {
    var rows = [];
    var tab = state.mediaTab || "image";
    p.chapters.forEach(function (ch) {
        ch.scenes.forEach(function (scene) {
            (scene.messages || []).forEach(function (msg) {
                var type = mediaTypeOf(msg);
                if (type === tab)
                    rows.push({ ch: ch, scene: scene, item: msg, type: type, source: "message" });
            });
            (scene.blocks || []).forEach(function (block) {
                var type = mediaTypeOf(block);
                if (type === tab)
                    rows.push({ ch: ch, scene: scene, item: block, type: type, source: "block" });
            });
        });
    });
    return rows;
}
function mediaCardTitle(r) {
    return "Chapter ".concat(chapterNumber(r.ch), " \u2022 ").concat(r.scene.title || sceneType(r.scene), " \u2022 ").concat(r.type);
}
function mediaField(ch, scene, item, field, label, placeholder) {
    if (placeholder === void 0) { placeholder = ""; }
    var value = item[field] || "";
    return "<label class=\"field\"><span>".concat(esc(label), "</span><input class=\"input\" data-media-field=\"").concat(esc(cid(ch)), ":").concat(esc(sid(scene)), ":").concat(esc(item.id || item.messageId || item.blockId), ":").concat(esc(field), "\" value=\"").concat(esc(value), "\" placeholder=\"").concat(esc(placeholder), "\" /></label>");
}
function mediaSelectField(ch, scene, item, field, label, options) {
    var value = item[field] || "";
    return "<label class=\"field\"><span>".concat(esc(label), "</span><select class=\"input\" data-media-field=\"").concat(esc(cid(ch)), ":").concat(esc(sid(scene)), ":").concat(esc(item.id || item.messageId || item.blockId), ":").concat(esc(field), "\">").concat(options.map(function (opt) { return "<option value=\"".concat(esc(opt), "\" ").concat(value === opt ? "selected" : "", ">").concat(esc(opt || "default"), "</option>"); }).join(""), "</select></label>");
}
function renderMediaFields(r) {
    var ch = r.ch, scene = r.scene, item = r.item, type = r.type;
    if (type === "image") {
        var image = item.image || "";
        return "\n      <button class=\"image-icon edit\" data-img-target=\"sceneimage:".concat(esc(cid(ch)), ":").concat(esc(sid(scene)), ":").concat(esc(item.id || item.messageId || item.blockId), "\"><i class=\"fa-solid fa-pencil\"></i></button>\n      <button class=\"image-icon full\" data-fullscreen-trigger=\"").concat(esc(image), "\"><i class=\"fa-solid fa-expand\"></i></button>\n      <div class=\"media-preview\" data-fullscreen-src=\"").concat(esc(image), "\" ").concat(image ? "style=\"background-image:url('".concat(esc(image), "')\"") : "", ">").concat(image ? "" : esc(item.imageNote || item.note || "Gambar belum diisi"), "</div>\n      <div class=\"media-body\"><strong>").concat(esc(mediaCardTitle(r)), "</strong><small>").concat(esc(item.imageNote || item.note || item.caption || "Gambar scene"), "</small></div>\n    ");
    }
    if (type === "audio") {
        return "\n      <div class=\"media-kind-preview audio\"><i class=\"fa-solid fa-wave-square\"></i><strong>Audio / voice note</strong><small>".concat(esc(item.duration || "durasi belum diisi"), "</small></div>\n      <div class=\"media-form\">\n        ").concat(mediaField(ch, scene, item, "audio", "URL Audio", "https://..."), "\n        ").concat(mediaField(ch, scene, item, "duration", "Durasi", "0:12"), "\n        ").concat(mediaField(ch, scene, item, "caption", "Caption", "opsional"), "\n        ").concat(mediaField(ch, scene, item, "time", "Jam", "18.23"), "\n      </div>\n      <div class=\"media-body\"><strong>").concat(esc(mediaCardTitle(r)), "</strong><small>Jenis: audio</small></div>\n    ");
    }
    var isVideo = type === "videocall";
    return "\n    <div class=\"media-kind-preview call ".concat(isVideo ? "video" : "", "\"><i class=\"fa-solid ").concat(isVideo ? "fa-video" : "fa-phone", "\"></i><strong>").concat(esc(isVideo ? "Video Call" : "Telepon"), "</strong><small>").concat(esc(callLabel(item)), "</small></div>\n    <div class=\"media-form\">\n      ").concat(mediaSelectField(ch, scene, item, "callStatus", "Status", ["", "missed", "incoming", "outgoing", "answered", "ended", "declined"]), "\n      ").concat(mediaField(ch, scene, item, "duration", "Durasi", "02:14"), "\n      ").concat(mediaField(ch, scene, item, "caption", "Catatan", "opsional"), "\n      ").concat(mediaField(ch, scene, item, "time", "Jam", "18.23"), "\n    </div>\n    <div class=\"media-body\"><strong>").concat(esc(mediaCardTitle(r)), "</strong><small>Jenis: ").concat(esc(isVideo ? "video call" : "telepon"), "</small></div>\n  ");
}
function renderMediaEditor(p) {
    var rows = collectSceneMedia(p);
    var labels = { image: "gambar", audio: "audio", call: "telepon", videocall: "video call" };
    $("sceneMediaContent").innerHTML = rows.length
        ? "<div class=\"media-grid\">".concat(rows.map(function (r) { return "<article class=\"media-card media-card-".concat(esc(r.type), "\">").concat(renderMediaFields(r), "</article>"); }).join(""), "</div>")
        : "<div class=\"empty-state\">Belum ada media ".concat(esc(labels[state.mediaTab] || state.mediaTab), ". Tambahkan lewat script dengan kind: ").concat(esc(state.mediaTab || "image"), ".</div>");
}
function renderScriptEditor(p) {
    $("fullScriptEditor").value = JSON.stringify(p, null, 2);
}
function renderPreview(p) {
    var grid = $("workspacePreviewGrid");
    if (!grid || !p) return;
    var seasonTitle = esc((p.meta && (p.meta.seasonTitle || p.meta.subtitle)) || p.seasonId || "Season 1");
    var cards = (p.chapters || []).slice().sort(function(a,b){ return Number(chapterNumber(a)) - Number(chapterNumber(b)); }).map(function(ch){
        return "\n      <article class=\"preview-chapter-card\">\n        <a class=\"latest-card\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\">\n          <div class=\"latest-cover\" " + coverStyle(projectCover(p), pid(p)) + "><span class=\"latest-ch\">Ch." + esc(chapterNumber(ch)) + "</span></div>\n          <div class=\"latest-title\"><span>" + esc(ch.title || ("Chapter " + chapterNumber(ch))) + "</span></div>\n        </a>\n        <button class=\"preview-delete-btn\" type=\"button\" data-delete-chapter=\"" + esc(cid(ch)) + "\"><i class=\"fa-solid fa-trash\"></i><span>Hapus</span></button>\n      </article>";
    }).join("") || emptyState("Belum ada chapter", "Chapter akan muncul setelah script berisi chapters.");
    grid.innerHTML = "\n    <section class=\"preview-season-block\">\n      <button class=\"preview-season-head\" type=\"button\" data-season-toggle><span>" + seasonTitle + "</span><i class=\"fa-solid fa-chevron-down\"></i></button>\n      <div class=\"preview-season-grid\">" + cards + "</div>\n    </section>";
    qa("[data-season-toggle]", grid).forEach(function(btn){ btn.onclick = function(){ var parent = btn.closest(".preview-season-block"); if (parent) parent.classList.toggle("closed"); }; });
    qa("[data-delete-chapter]", grid).forEach(function(btn){ btn.onclick = function(){ var chapterId = btn.dataset.deleteChapter; if (!chapterId || !confirm("Hapus chapter ini?")) return; removeChapterFromProject(p, chapterId); toast("Chapter dihapus", "success"); renderWorkspace(); }; });
}

function imageValue(target) {
    var _a, _b, _c, _d, _e, _f, _g;
    var p = currentProject();
    if (!target) return "";
    var parts = target.split(":");
    var kind = parts[0];
    if (kind === "inputCover") return state.inputCover;
    if (kind === "projectCover") return p ? projectCover(p, pid(p)) : "";
    if (kind === "authorAvatar") return ((_a = state.accounts.find(function (x) { var _a; return x.username === ((_a = session()) === null || _a === void 0 ? void 0 : _a.username); })) === null || _a === void 0 ? void 0 : _a.avatar) || "";
    if (!p) return "";
    if (kind === "character") return ((_b = p.characters.find(function (x) { return x.id === parts[1]; })) === null || _b === void 0 ? void 0 : _b[parts[2]]) || "";
    var map = { tweet: "tweets", chat: "chats", group: "groups" };
    if (map[kind]) return ((_c = p.sceneProfiles[map[kind]].find(function (x) { return x.id === parts[1]; })) === null || _c === void 0 ? void 0 : _c[parts[2]]) || "";
    if (kind === "ui") return uiOf(p, parts[1])[parts[2]] || "";
    if (kind === "sceneimage") {
        var ch = p.chapters.find(function (x) { return cid(x) === parts[1]; });
        var scene = ch === null || ch === void 0 ? void 0 : ch.scenes.find(function (x) { return sid(x) === parts[2]; });
        return ((_e = (_d = scene === null || scene === void 0 ? void 0 : scene.messages) === null || _d === void 0 ? void 0 : _d.find(function (x) { return x.id === parts[3] || x.messageId === parts[3]; })) === null || _e === void 0 ? void 0 : _e.image) || ((_g = (_f = scene === null || scene === void 0 ? void 0 : scene.blocks) === null || _f === void 0 ? void 0 : _f.find(function (x) { return x.id === parts[3] || x.blockId === parts[3]; })) === null || _g === void 0 ? void 0 : _g.image) || "";
    }
    return "";
}

function setImageValue(target, value) {
    var _a, _b;
    var parts = target.split(":");
    var kind = parts[0];
    var p = currentProject();
    if (kind === "inputCover") { state.inputCover = normalizeAssetUrl(value); return; }
    if (kind === "projectCover") { if (p) { syncProjectCover(p, value); p.updatedAt = new Date().toISOString(); saveProjects(); } return; }
    if (kind === "authorAvatar") {
        var acc = state.accounts.find(function (x) { var _a; return x.username === ((_a = session()) === null || _a === void 0 ? void 0 : _a.username); });
        if (acc) acc.avatar = normalizeAssetUrl(value);
        saveAccounts();
        return;
    }
    if (!p) return;
    if (kind === "character") { var item = p.characters.find(function (x) { return x.id === parts[1]; }); if (item) item[parts[2]] = normalizeAssetUrl(value); }
    var map = { tweet: "tweets", chat: "chats", group: "groups" };
    if (map[kind]) { var item2 = p.sceneProfiles[map[kind]].find(function (x) { return x.id === parts[1]; }); if (item2) item2[parts[2]] = normalizeAssetUrl(value); }
    if (kind === "ui") uiOf(p, parts[1])[parts[2]] = normalizeAssetUrl(value);
    if (kind === "sceneimage") {
        var ch = p.chapters.find(function (x) { return cid(x) === parts[1]; });
        var scene = ch === null || ch === void 0 ? void 0 : ch.scenes.find(function (x) { return sid(x) === parts[2]; });
        var msg = (_a = scene === null || scene === void 0 ? void 0 : scene.messages) === null || _a === void 0 ? void 0 : _a.find(function (x) { return x.id === parts[3] || x.messageId === parts[3]; });
        var block = (_b = scene === null || scene === void 0 ? void 0 : scene.blocks) === null || _b === void 0 ? void 0 : _b.find(function (x) { return x.id === parts[3] || x.blockId === parts[3]; });
        if (msg) msg.image = normalizeAssetUrl(value);
        if (block) block.image = normalizeAssetUrl(value);
    }
    p.updatedAt = new Date().toISOString();
    saveProjects();
}

function openImageModal(target) {
    state.imageTarget = target;
    var value = imageValue(target);
    $("imageUrlInput").value = value;
    $("imagePreview").style.backgroundImage = value ? "url('".concat(value, "')") : "";
    $("imagePreview").textContent = value ? "" : "Preview";
    openModal("imageModal");
}
function openModal(id) {
    var el = $(id);
    if (el)
        el.classList.remove("hidden");
}
function closeModal(id) {
    var el = $(id);
    if (el)
        el.classList.add("hidden");
}
function bindCommon() {
    qa("[data-close]").forEach(function (btn) { return (btn.onclick = function () { return closeModal(btn.dataset.close); }); });
    qa("[data-image-tab]").forEach(function (btn) {
        btn.onclick = function () {
            var _a, _b;
            state.imageTab = btn.dataset.imageTab;
            qa("[data-image-tab]").forEach(function (x) { return x.classList.remove("active"); });
            btn.classList.add("active");
            (_a = $("imageLinkPanel")) === null || _a === void 0 ? void 0 : _a.classList.toggle("hidden", state.imageTab !== "link");
            (_b = $("imageFilePanel")) === null || _b === void 0 ? void 0 : _b.classList.toggle("hidden", state.imageTab !== "file");
        };
    });
    document.addEventListener("click", function (e) {
        var img = e.target.closest("[data-img-target]");
        if (img)
            return openImageModal(img.dataset.imgTarget);
        var fs = e.target.closest("[data-fullscreen-trigger], [data-fullscreen-src]");
        if (fs) {
            var src = fs.dataset.fullscreenTrigger || fs.dataset.fullscreenSrc;
            if (!src)
                return toast("Gambar belum diisi", "info");
            $("fullscreenImage").src = src;
            return openModal("imageFullscreenModal");
        }
    });
    var saveImage = $("saveImageBtn");
    if (saveImage) {
        saveImage.onclick = function () {
            var value = $("imageUrlInput").value.trim();
            if (!value)
                return toast("Gambar belum diisi", "error");
            setImageValue(state.imageTarget, value);
            closeModal("imageModal");
            toast("Gambar tersimpan", "success");
            if (page === "input") {
                $("inputCoverPreview").style.backgroundImage = state.inputCover ? "url('".concat(state.inputCover, "')") : "";
                $("inputCoverPreview").innerHTML = state.inputCover ? "" : "<div>AU</div><small>STREAM</small>";
            }
            if (page === "author") {
                openAuthorProfile();
                renderAuthorHome();
            }
            if (page === "workspace")
                renderWorkspace();
        };
    }
    var imageUrl = $("imageUrlInput");
    if (imageUrl) {
        imageUrl.oninput = function () {
            var v = imageUrl.value.trim();
            $("imagePreview").style.backgroundImage = v ? "url('".concat(v, "')") : "";
            $("imagePreview").textContent = v ? "" : "Preview";
        };
    }
    var imageFile = $("imageFileInput");
    if (imageFile) {
        imageFile.onchange = function () {
            var file = imageFile.files[0];
            if (!file)
                return;
            var reader = new FileReader();
            reader.onload = function () {
                $("imageUrlInput").value = reader.result;
                $("imagePreview").style.backgroundImage = "url('".concat(reader.result, "')");
                $("imagePreview").textContent = "";
            };
            reader.readAsDataURL(file);
        };
    }
    var fullBtn = $("imageFullscreenBtn");
    if (fullBtn) {
        fullBtn.onclick = function () {
            var src = $("imageUrlInput").value.trim();
            if (!src)
                return toast("Gambar belum diisi", "info");
            $("fullscreenImage").src = src;
            openModal("imageFullscreenModal");
        };
    }
}
function bindAccount() {
    ensureAccountPanel();
    ["profileBtn", "profileBtnHeader"].forEach(function (id) {
        var profile = $(id);
        if (!profile)
            return;
        profile.onclick = function () {
            if (session())
                location.href = AUTHOR_ROOT + "home.html";
            else
                openModal("accountModal");
        };
    });
    qa("[data-auth-tab]").forEach(function (btn) {
        btn.onclick = function () {
            var _a, _b, _c, _d;
            qa("[data-auth-tab]").forEach(function (x) { return x.classList.remove("active"); });
            btn.classList.add("active");
            (_a = $("loginPanel")) === null || _a === void 0 ? void 0 : _a.classList.toggle("hidden", btn.dataset.authTab !== "login");
            (_b = $("registerPanel")) === null || _b === void 0 ? void 0 : _b.classList.toggle("hidden", btn.dataset.authTab !== "register");
            (_c = $("loginAuthPanel")) === null || _c === void 0 ? void 0 : _c.classList.toggle("hidden", btn.dataset.authTab !== "login");
            (_d = $("registerAuthPanel")) === null || _d === void 0 ? void 0 : _d.classList.toggle("hidden", btn.dataset.authTab !== "register");
        };
    });
    var login = $("loginBtn") || $("loginAuthorBtn");
    if (login) {
        login.onclick = function () {
            var _a, _b;
            var u = normalizeUsername(((_a = $("loginUsername")) === null || _a === void 0 ? void 0 : _a.value) || "");
            var p = ((_b = $("loginPassword")) === null || _b === void 0 ? void 0 : _b.value) || "";
            if (!u || !p)
                return toast("Username dan password wajib diisi", "error");
            var acc = state.accounts.find(function (x) { return normalizeUsername(x.username) === u && String(x.password) === String(p); });
            if (!acc)
                return toast("Login gagal. Username atau password salah", "error");
            setSession({ username: acc.username, role: acc.role || "author" });
            toast("Login berhasil", "success");
            location.href = AUTHOR_ROOT + "home.html";
        };
    }
    var reg = $("registerBtn") || $("registerAuthorBtn");
    if (reg) {
        reg.onclick = function () {
            var _a, _b, _c, _d;
            var displayName = (((_a = $("registerDisplayName")) === null || _a === void 0 ? void 0 : _a.value) || "").trim();
            var username = normalizeUsername(((_b = $("registerUsername")) === null || _b === void 0 ? void 0 : _b.value) || "");
            var password = ((_c = $("registerPassword")) === null || _c === void 0 ? void 0 : _c.value) || "";
            var confirm = ((_d = $("registerConfirmPassword")) === null || _d === void 0 ? void 0 : _d.value) || "";
            if (!displayName || !username || !password || !confirm)
                return toast("Semua data akun wajib diisi", "error");
            if (!/^[a-z0-9_.]{3,24}$/.test(username))
                return toast("Username 3-24 karakter: huruf kecil, angka, titik, atau underscore", "error");
            if (password.length < 4)
                return toast("Password minimal 4 karakter", "error");
            if (password !== confirm)
                return toast("Konfirmasi password tidak sama", "error");
            if (findAccount(username))
                return toast("Username sudah dipakai", "error");
            var acc = {
                username: username,
                password: password,
                displayName: displayName,
                role: "author",
                avatar: "",
                systemSeed: false,
                createdAt: nowMs(),
                updatedAt: nowMs()
            };
            state.accounts.push(acc);
            saveAccounts();
            setSession({ username: acc.username, role: acc.role });
            toast("Akun berhasil dibuat", "success");
            location.href = AUTHOR_ROOT + "home.html";
        };
    }
}
function bindWorkspaceEvents() {
    ensureAuthorWorkspaceStructure();
    qa("[data-workspace-tab]").forEach(function (btn) {
        btn.onclick = function () {
            state.workspaceTab = btn.dataset.workspaceTab;
            qa("[data-workspace-tab]").forEach(function (x) { return x.classList.remove("active"); });
            btn.classList.add("active");
            $("workspaceEditorPanel").classList.toggle("hidden", state.workspaceTab !== "editor");
            $("workspacePreviewPanel").classList.toggle("hidden", state.workspaceTab !== "preview");
            renderPreview(currentProject());
        };
    });
    qa("[data-editor-tab]").forEach(function (btn) {
        btn.onclick = function () {
            state.editorTab = btn.dataset.editorTab;
            qa("[data-editor-tab]").forEach(function (x) { return x.classList.remove("active"); });
            btn.classList.add("active");
            var panels = { metadata: "metaEditor", characters: "charactersEditor", scene: "sceneEditor", image: "imageEditor", script: "scriptEditorPanel" };
            Object.keys(panels).forEach(function(key){ var el = $(panels[key]); if (el) el.classList.toggle("hidden", state.editorTab !== key); });
            if (state.editorTab === "script") renderScriptEditor(currentProject());
        };
    });
    qa("[data-scene-tab]").forEach(function (btn) { btn.onclick = function () { state.sceneTab = btn.dataset.sceneTab; qa("[data-scene-tab]").forEach(function (x) { return x.classList.remove("active"); }); btn.classList.add("active"); renderSceneEditor(currentProject()); }; });
    qa("[data-media-tab]").forEach(function (btn) { btn.onclick = function () { state.mediaTab = btn.dataset.mediaTab; qa("[data-media-tab]").forEach(function (x) { return x.classList.remove("active"); }); btn.classList.add("active"); renderMediaEditor(currentProject()); }; });
    qa("[data-script-tab]").forEach(function (btn) { btn.onclick = function () { state.scriptTab = btn.dataset.scriptTab; qa("[data-script-tab]").forEach(function (x) { return x.classList.remove("active"); }); btn.classList.add("active"); $("scriptEditorTab").classList.toggle("hidden", state.scriptTab !== "editor"); $("scriptImportTab").classList.toggle("hidden", state.scriptTab !== "import"); if (state.scriptTab === "editor") renderScriptEditor(currentProject()); }; });
    qa("[data-merge-tab]").forEach(function (btn) { btn.onclick = function () { state.mergeTab = btn.dataset.mergeTab; qa("[data-merge-tab]").forEach(function (x) { return x.classList.remove("active"); }); btn.classList.add("active"); $("mergeFilePanel").classList.toggle("hidden", state.mergeTab !== "file"); $("mergeInputPanel").classList.toggle("hidden", state.mergeTab !== "input"); }; });
    document.addEventListener("input", handleEditorInput);
    $("saveScriptIcon").onclick = function () {
        try {
            var p = normalizeProject(JSON.parse($("fullScriptEditor").value), currentProject().owner);
            p.id = currentProject().id;
            p.storyId = currentProject().storyId || p.storyId || p.id;
            syncProjectCover(p);
            var idx = state.projects.findIndex(function (x) { return pid(x) === pid(currentProject()); });
            state.projects[idx] = p;
            saveProjects();
            toast("Script tersimpan", "success");
            renderWorkspace();
        } catch (_a) { toast("Script tidak valid", "error"); }
    };
    $("mergeProjectBtn").onclick = mergeProject;
    var mergeFile = $("mergeFileInput");
    if (mergeFile) mergeFile.onchange = function () { var _a; return ($("mergeFileName").textContent = ((_a = mergeFile.files[0]) === null || _a === void 0 ? void 0 : _a.name) || "Pilih file JSON"); };
}

function replaceCharacterTextReferences(p, oldValue, nextValue) {
    var oldText = String(oldValue || "").trim();
    var nextText = String(nextValue || "").trim();
    if (!oldText || !nextText || oldText === nextText)
        return;
    var safe = oldText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var re = new RegExp(safe, "g");
    var replaceIn = function (obj, keys) {
        keys.forEach(function (key) {
            if (typeof (obj === null || obj === void 0 ? void 0 : obj[key]) === "string")
                obj[key] = obj[key].replace(re, nextText);
        });
    };
    replaceIn(p.meta, ["title", "subtitle", "seasonTitle", "description"]);
    (p.characters || []).forEach(function (c) { return replaceIn(c, ["name", "displayName", "username", "role"]); });
    ["tweets", "chats", "groups", "reallife"].forEach(function (key) {
        var _a;
        (((_a = p.sceneProfiles) === null || _a === void 0 ? void 0 : _a[key]) || []).forEach(function (cfg) { return replaceIn(cfg, ["displayName", "username", "contactName", "groupName", "title", "status"]); });
    });
    (p.chapters || []).forEach(function (ch) {
        replaceIn(ch, ["title"]);
        (ch.scenes || []).forEach(function (scene) {
            replaceIn(scene, ["title", "text", "date"]);
            (scene.messages || []).forEach(function (m) { return replaceIn(m, ["text", "caption", "imageNote", "duration", "callStatus"]); });
            (scene.blocks || []).forEach(function (b) { return replaceIn(b, ["text", "note", "image"]); });
        });
    });
}
function handleEditorInput(e) {
    var _a;
    var p = currentProject();
    if (!p) return;
    var v = e.target.value;
    var data;
    if ((data = e.target.dataset.metaField)) {
        p.meta = p.meta || {};
        if (data === "title") { p.meta.title = v; p.title = v; }
        if (data === "description") { p.meta.description = v; p.description = v; }
        if (data === "status") { p.meta.status = v; p.status = v; }
        if (data === "genres") p.meta.genres = v.split(",").map(function(x){ return x.trim(); }).filter(Boolean);
        p.updatedAt = new Date().toISOString();
        saveProjects();
        var wt = $("workspaceTitle");
        if (wt) wt.textContent = p.meta.title;
        if (state.editorTab === "script") renderScriptEditor(p);
        return;
    }
    if ((data = e.target.dataset.charField)) {
        var _b = data.split(":"), id_1 = _b[0], field = _b[1];
        var item = p.characters.find(function (x) { return x.id === id_1; });
        if (!item) return;
        if (field === "id") updateCharacterId(p, id_1, v.trim());
        else { var oldValue = item[field]; item[field] = v; if (["displayName", "name", "username"].includes(field)) replaceCharacterTextReferences(p, oldValue, v); }
    }
    if ((data = e.target.dataset.tweetField)) { var _c = data.split(":"), id_2 = _c[0], field2 = _c[1]; var item2 = p.sceneProfiles.tweets.find(function (x) { return x.id === id_2; }); if (item2) item2[field2] = v; }
    if ((data = e.target.dataset.sceneField)) { var _d = data.split(":"), chId_1 = _d[0], scId_1 = _d[1], field3 = _d[2]; var scene = (_a = p.chapters.find(function (ch) { return cid(ch) === chId_1; })) === null || _a === void 0 ? void 0 : _a.scenes.find(function (s) { return sid(s) === scId_1; }); if (scene) scene[field3] = v; }
    if ((data = e.target.dataset.uiField)) { var _e = data.split(":"), type = _e[0], field4 = _e[1]; uiOf(p, type)[field4] = v; }
    if ((data = e.target.dataset.chatField)) { var _f = data.split(":"), id_3 = _f[0], field5 = _f[1]; var item3 = p.sceneProfiles.chats.find(function (x) { return x.id === id_3; }); if (item3) item3[field5] = v; }
    if ((data = e.target.dataset.groupField)) { var _g = data.split(":"), id_4 = _g[0], field6 = _g[1]; var item4 = p.sceneProfiles.groups.find(function (x) { return x.id === id_4; }); if (item4) item4[field6] = v; }
    if ((data = e.target.dataset.groupMembers)) { var item5 = p.sceneProfiles.groups.find(function (x) { return x.id === data; }); if (item5) item5.members = v.split(",").map(function (x) { return x.trim(); }).filter(Boolean); }
    if ((data = e.target.dataset.rlField)) { var _h = data.split(":"), id_5 = _h[0], field7 = _h[1]; var item6 = p.sceneProfiles.reallife.find(function (x) { return x.id === id_5; }); if (item6) item6[field7] = v; }
    if ((data = e.target.dataset.mediaField)) { var _j = data.split(":"), chId = _j[0], scId = _j[1], itemId = _j[2], fieldM = _j[3]; var mediaItem = sceneItemById(p, chId, scId, itemId); if (mediaItem) mediaItem[fieldM] = v; }
    p.updatedAt = new Date().toISOString();
    saveProjects();
    if (state.editorTab === "script") renderScriptEditor(p);
}

function updateCharacterId(p, oldId, nextId) {
    if (!nextId || nextId === oldId)
        return;
    if (p.characters.some(function (x) { return x.id === nextId; }))
        return toast("ID sudah dipakai", "error");
    var item = p.characters.find(function (x) { return x.id === oldId; });
    if (!item)
        return;
    item.id = nextId;
    p.sceneProfiles.chats.forEach(function (cfg) {
        if (cfg.characterId === oldId)
            cfg.characterId = nextId;
        if (cfg.rightCharacterId === oldId)
            cfg.rightCharacterId = nextId;
    });
    p.sceneProfiles.groups.forEach(function (cfg) {
        cfg.members = (cfg.members || []).map(function (id) { return (id === oldId ? nextId : id); });
        if (cfg.rightCharacterId === oldId)
            cfg.rightCharacterId = nextId;
    });
    p.sceneProfiles.reallife.forEach(function (cfg) {
        if (cfg.rightCharacterId === oldId)
            cfg.rightCharacterId = nextId;
    });
    p.chapters.forEach(function (ch) {
        return ch.scenes.forEach(function (scene) {
            (scene.messages || []).forEach(function (msg) {
                if (msg.from === oldId)
                    msg.from = nextId;
            });
            (scene.blocks || []).forEach(function (block) {
                if (block.speaker === oldId)
                    block.speaker = nextId;
            });
        });
    });
    setTimeout(function () { return renderWorkspace(); }, 80);
}
function mergeProject() {
    return __awaiter(this, void 0, void 0, function () {
        var p_1, incoming_1, file, _a, _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    _e.trys.push([0, 4, , 5]);
                    p_1 = currentProject();
                    if (!(state.mergeTab === "file")) return [3 /*break*/, 2];
                    file = $("mergeFileInput").files[0];
                    if (!file)
                        return [2 /*return*/, toast("File belum dipilih", "error")];
                    _a = normalizeProject;
                    _c = (_b = JSON).parse;
                    return [4 /*yield*/, file.text()];
                case 1:
                    incoming_1 = _a.apply(void 0, [_c.apply(_b, [_e.sent()]), p_1.owner]);
                    return [3 /*break*/, 3];
                case 2:
                    if (!$("mergeTextInput").value.trim())
                        return [2 /*return*/, toast("Input kosong", "error")];
                    incoming_1 = normalizeProject(JSON.parse($("mergeTextInput").value), p_1.owner);
                    _e.label = 3;
                case 3:
                    incoming_1.characters.forEach(function (c) {
                        if (!p_1.characters.some(function (x) { return x.id === c.id; }))
                            p_1.characters.push(c);
                    });
                    ["tweets", "chats", "groups", "reallife"].forEach(function (key) {
                        incoming_1.sceneProfiles[key].forEach(function (item) {
                            if (!p_1.sceneProfiles[key].some(function (x) { return x.id === item.id; }))
                                p_1.sceneProfiles[key].push(item);
                        });
                    });
                    incoming_1.chapters.forEach(function (ch) { return p_1.chapters.push(ch); });
                    saveProjects();
                    toast("Script digabung", "success");
                    renderWorkspace();
                    return [3 /*break*/, 5];
                case 4:
                    _d = _e.sent();
                    toast("Import gagal", "error");
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    });
}
function initInputBindings() {
    qa("[data-input-tab]").forEach(function (btn) {
        btn.onclick = function () {
            state.inputTab = btn.dataset.inputTab;
            qa("[data-input-tab]").forEach(function (x) { return x.classList.remove("active"); });
            btn.classList.add("active");
            $("pastePanel").classList.toggle("hidden", state.inputTab !== "paste");
            $("filePanel").classList.toggle("hidden", state.inputTab !== "file");
        };
    });
    $("pasteScriptInput").value = "";
    $("scriptFileInput").onchange = function () { var _a; return ($("scriptFileName").textContent = ((_a = $("scriptFileInput").files[0]) === null || _a === void 0 ? void 0 : _a.name) || "Pilih file JSON"); };
    $("saveInputProjectBtn").onclick = saveInputProject;
}
function bindAuthorProfile() {
    $("authorProfileBtn").onclick = openAuthorProfile;
    $("saveAuthorProfileBtn").onclick = saveAuthorProfile;
    $("logoutAuthorBtn").onclick = function () {
        clearSession();
        location.href = ROOT + "index.html";
    };
}


/* RAAAN AU BOOTSTRAP v1.0.0.0.7 */
function runtimeReport(message, detail) {
    try {
        var layer = document.getElementById("toastLayer");
        if (layer) {
            var el = document.createElement("div");
            el.className = "toast error";
            el.textContent = message;
            layer.appendChild(el);
            setTimeout(function () { if (el && el.parentNode) el.parentNode.removeChild(el); }, 4200);
        }
        var box = document.getElementById("runtimeErrorPanel");
        if (!box) {
            box = document.createElement("div");
            box.id = "runtimeErrorPanel";
            box.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:10001;max-height:42vh;overflow:auto;border:1px solid rgba(255,75,80,.45);border-radius:16px;background:rgba(24,18,22,.96);color:#fff;padding:12px;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;box-shadow:0 18px 50px rgba(0,0,0,.45);";
            document.body.appendChild(box);
        }
        box.innerHTML = "<b style=\"color:#ff7a7d\">Runtime Error</b><br>" + esc(message) + (detail ? "<pre style=\"white-space:pre-wrap;margin:8px 0 0;color:#d9dde8\">" + esc(detail) + "</pre>" : "");
    } catch (_a) {}
}
function hideLoading() {
    var loading = document.getElementById("loadingScreen");
    if (loading) loading.classList.add("hide");
}
window.addEventListener("error", function (e) {
    hideLoading();
    runtimeReport("JS error: " + (e.message || "unknown"), (e.filename || "") + ":" + (e.lineno || "") + ":" + (e.colno || "") + "\n" + ((e.error && e.error.stack) || ""));
});
window.addEventListener("unhandledrejection", function (e) {
    hideLoading();
    runtimeReport("Promise error", String((e.reason && e.reason.stack) || e.reason || ""));
});
function bootRaaanAu() {
    try {
        load();
        bindCommon();
        if (page === "home") {
            renderHome();
            bindAccount();
        } else if (page === "search") {
            renderSearch();
        } else if (page === "library") {
            renderLibrary();
        } else if (page === "detail") {
            renderDetail();
        } else if (page === "stream") {
            renderStream();
        } else if (page === "author") {
            renderAuthorHome();
            bindAuthorProfile();
        } else if (page === "input") {
            if (!session()) location.href = ROOT + "index.html";
            else initInputBindings();
        } else if (page === "workspace") {
            renderWorkspace();
            bindWorkspaceEvents();
        } else if (page === "inputgambar") {
            if (!session()) location.href = ROOT + "index.html";
        } else if (page === "disclaimer") {
            var accept = document.querySelector("[data-accept-disclaimer]");
            if (accept) accept.onclick = function () { localStorage.setItem(DISCLAIMER_KEY, "1"); location.href = ROOT + "index.html"; };
        }
    } catch (err) {
        console.error(err);
        runtimeReport("App gagal start", (err && err.stack) || String(err));
    } finally {
        hideLoading();
    }
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootRaaanAu);
} else {
    bootRaaanAu();
}



/* RAAAN AU PATCH v1.0.0.0.8 - detail/header/home-cover/library/chapter cleanup */
APP_VERSION = "1.0.0.0.9";
function isDefaultCoverValue(v) {
    return String(v || "").indexOf("asset/img/home/bannerhome.png") >= 0;
}
function metadataCoverValue(p) {
    var meta = (p && p.meta) || {};
    return firstCoverValue([
        meta.cover,
        meta.coverUrl,
        meta.coverImage,
        meta.thumbnail,
        meta.poster,
        meta.banner,
        meta.background,
        meta.bg,
        meta.image,
        p && p.cover,
        p && p.coverUrl,
        p && p.coverImage,
        p && p.thumbnail,
        p && p.poster,
        p && p.banner,
        p && p.background,
        p && p.image
    ]);
}
function normalizeAssetUrl(value) {
    var v = String(value || "").trim();
    if (!v) return "";
    if (/^(data:|blob:|https?:|file:|\/)/i.test(v)) return v;
    if (v.indexOf("../") === 0 || v.indexOf("./") === 0) return v;
    if (/^(asset|public|uploads|upload|img|images|media|storage)\//i.test(v)) return ROOT + v.replace(/^\.\//, "");
    if (/^[\w\-./%]+\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(v)) return ROOT + v.replace(/^\.\//, "");
    return v;
}
function projectCover(p, seed) {
    var raw = metadataCoverValue(p);
    if (raw && !isDefaultCoverValue(raw)) return normalizeAssetUrl(raw);
    if (raw) return normalizeAssetUrl(raw);
    return normalizeAssetUrl(defaultCoverUrl(seed || (p ? pid(p) : "cover")));
}
function syncProjectCover(p, value) {
    if (!p) return;
    var explicit = String(value || "").trim();
    if (!explicit) return;
    var next = normalizeAssetUrl(explicit);
    p.meta = p.meta || {};
    p.meta.cover = next;
    p.cover = next;
}
function coverImageTag(p, alt, cls) {
    var url = projectCover(p, pid(p));
    var fallback = defaultCoverUrl(p ? pid(p) : "cover");
    return "<img class=\"" + esc(cls || "cover-img") + "\" src=\"" + esc(url) + "\" alt=\"" + esc(alt || ((p && p.meta && p.meta.title) || "Cover AU")) + "\" loading=\"lazy\" onerror=\"this.onerror=null;this.src='" + esc(fallback) + "';\" />";
}
function projectStatusLabel(p) {
    var meta = (p && p.meta) || {};
    var raw = String(meta.status || p.status || p.progressStatus || "ongoing").trim().toLowerCase();
    if (/tamat|selesai|complete|completed|end|finish|finished/.test(raw)) return "Completed";
    return "Ongoing";
}
function chapterUpdatedLabel(p, ch) {
    var raw = (ch && (ch.updatedAt || ch.createdAt)) || (p && (p.updatedAt || p.createdAt)) || Date.now();
    var t = new Date(raw);
    var ms = t.getTime();
    if (!Number.isFinite(ms)) return "Baru saja";
    var diff = Date.now() - ms;
    if (diff < 86400000) return timeAgo(ms);
    var months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    return t.getDate() + " " + months[t.getMonth()] + " " + t.getFullYear();
}
function favoriteUrl() { return READER_ROOT + "favorit.html"; }
function historyUrl() { return READER_ROOT + "history.html"; }
function ensureReaderQuickMenu(active) {
    var searchRow = document.querySelector(".home-search-row, .library-search-row");
    if (!searchRow || document.getElementById("readerQuickMenu")) return;
    var menu = document.createElement("nav");
    menu.id = "readerQuickMenu";
    menu.className = "reader-quick-menu";
    menu.innerHTML = "<a class=\"" + (active === "home" ? "active" : "") + "\" href=\"" + ROOT + "index.html\"><i class=\"fa-solid fa-house\"></i><span>Home</span></a>" +
        "<a class=\"" + (active === "favorite" ? "active" : "") + "\" href=\"" + favoriteUrl() + "\"><i class=\"fa-regular fa-star\"></i><span>Favorit</span></a>" +
        "<a class=\"" + (active === "history" ? "active" : "") + "\" href=\"" + historyUrl() + "\"><i class=\"fa-regular fa-clock\"></i><span>Riwayat</span></a>";
    searchRow.insertAdjacentElement("afterend", menu);
}
function projectCard(p, linkPrefix) {
    if (linkPrefix === void 0) { linkPrefix = READER_ROOT; }
    var ch = latestChapterByNumber(p) || latestChapterOf(p) || (p.chapters || [])[0] || {};
    return "\n    <a class=\"latest-card latest-card-img\" href=\"" + linkPrefix + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\">\n      <div class=\"latest-cover latest-cover-imgbox\">\n        " + coverImageTag(p, p.meta.title, "latest-cover-img") + favBadge(p) + "\n      </div>\n      <div class=\"latest-title\"><span>" + esc(p.meta.title) + "</span><small>" + (cid(ch) ? "Chapter " + esc(chapterNumber(ch)) : "Belum ada chapter") + "</small></div>\n    </a>\n  ";
}
function chapterCard(p, ch, linkPrefix) {
    if (linkPrefix === void 0) { linkPrefix = READER_ROOT; }
    return "\n    <a class=\"latest-card latest-card-img\" href=\"" + linkPrefix + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\">\n      <div class=\"latest-cover latest-cover-imgbox\">\n        " + coverImageTag(p, p.meta.title, "latest-cover-img") + favBadge(p) + "\n      </div>\n      <div class=\"latest-title\"><span>" + esc(p.meta.title) + "</span><small>Chapter " + esc(chapterNumber(ch)) + "</small></div>\n    </a>\n  ";
}
function renderHome() {
    var genreBox = $("genreChips");
    if (!genreBox) return;
    ensureReaderQuickMenu("home");
    var homeSearch = $("homeSearchInput");
    var searchKey = ((homeSearch && homeSearch.value) || state.homeSearchKey || "").trim().toLowerCase();
    state.homeSearchKey = searchKey;
    var allGenres = ["Semua"].concat(Array.from(new Set(state.projects.flatMap(projectGenres))));
    genreBox.innerHTML = allGenres.map(function(g){ return "<button class=\"chip " + (state.selectedGenre === g ? "active" : "") + "\" data-genre=\"" + esc(g) + "\">" + esc(g) + "</button>"; }).join("");
    var projects = state.selectedGenre === "Semua" ? state.projects.slice() : state.projects.filter(function(p){ return projectGenres(p).includes(state.selectedGenre); });
    if (searchKey) projects = projects.filter(function(p){ return [p.meta.title, p.meta.description, authorName(p), authorUsername(p), p.owner].concat(projectGenres(p)).join(" ").toLowerCase().includes(searchKey); });
    var spotlight = $("homeSpotlight");
    if (spotlight) {
        var sp = projects[0] || state.projects[0];
        if (sp) {
            spotlight.classList.remove("home-spotlight-empty");
            spotlight.style.backgroundImage = "";
            spotlight.innerHTML = "\n        <a class=\"home-spotlight-inner home-spotlight-card\" href=\"" + READER_ROOT + "deskripsi.html?id=" + encodeURIComponent(pid(sp)) + "\">\n          " + coverImageTag(sp, sp.meta.title, "home-spotlight-img") + "\n          <div class=\"home-spotlight-copy\">\n            <div class=\"home-spotlight-kicker\">#1 Sorotan</div>\n            <div class=\"home-spotlight-title\">" + esc(sp.meta.title) + "</div>\n            <div class=\"home-spotlight-desc\">" + esc(sp.meta.description || ("oleh " + authorLabel(sp))) + "</div>\n          </div>\n        </a>";
        } else {
            spotlight.classList.add("home-spotlight-empty");
            spotlight.style.backgroundImage = "";
            spotlight.innerHTML = "<div class=\"home-empty-hero\"><b>Belum ada AU</b><span>Login sebagai author, lalu upload script JSON untuk menghidupkan beranda.</span></div>";
        }
    }
    var seenProjects = new Set();
    var historyRows = collectHistoryItems().filter(function(item){ return !searchKey || [item.p.meta.title, item.ch.title, authorName(item.p)].join(" ").toLowerCase().includes(searchKey); }).filter(function(item){ var key = pid(item.p); if (seenProjects.has(key)) return false; seenProjects.add(key); return true; }).slice(0,5);
    var continueTarget = $("continueStrip") || $("continueList");
    if (continueTarget) {
        var continueRow = continueTarget.previousElementSibling;
        continueTarget.classList.toggle("reader-hidden", !historyRows.length);
        if (continueRow && continueRow.classList && continueRow.classList.contains("section-row")) continueRow.classList.toggle("reader-hidden", !historyRows.length);
        continueTarget.innerHTML = historyRows.length ? historyRows.map(function(item){
            var p = item.p, ch = item.ch, at = item.at;
            return "\n              <a class=\"continue-card\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\">\n                <div class=\"card-cover card-cover-imgbox\">" + coverImageTag(p, p.meta.title, "card-cover-img") + favBadge(p) + "<span class=\"continue-chapter-badge\">Chapter " + esc(chapterNumber(ch)) + "</span></div>\n                <div class=\"card-title\"><span>" + esc(p.meta.title) + "</span><small>" + esc(timeAgo(at)) + "</small></div>\n              </a>";
        }).join("") : "";
    }
    var updateGrid = $("recommendedGrid") || $("updateGrid");
    if (updateGrid) updateGrid.innerHTML = recentLatestChapters(projects).slice(0, 12).map(function(item){ return chapterCard(item.p, item.ch); }).join("") || emptyState("Belum ada update", "Upload AU lewat panel author.");
    var popularGrid = $("latestChapterGrid") || $("popularGrid");
    if (popularGrid) popularGrid.innerHTML = projects.slice(0, 12).map(function(p){ return projectCard(p); }).join("") || emptyState("Belum ada popular", "Data AU belum tersedia.");
    var forYouGrid = $("forYouGrid");
    if (forYouGrid) forYouGrid.innerHTML = projects.slice().reverse().slice(0, 12).map(function(p){ return projectCard(p); }).join("") || emptyState("Belum ada rekomendasi", "Tambahkan AU dulu, baru For You hidup.");
    qa("[data-genre]").forEach(function(btn){ btn.onclick = function(){ state.selectedGenre = btn.dataset.genre || "Semua"; renderHome(); }; });
    if (homeSearch && !homeSearch.dataset.bound) {
        homeSearch.dataset.bound = "1";
        var run = function(){ state.homeSearchKey = (homeSearch.value || "").trim().toLowerCase(); renderHome(); };
        homeSearch.addEventListener("input", run);
        homeSearch.addEventListener("keydown", function(e){ if (e.key === "Enter") run(); });
        var hsBtn = $("homeSearchBtn");
        if (hsBtn) hsBtn.addEventListener("click", run);
    }
}
function renderLibrary() {
    var list = $("libraryList");
    if (!list) return;
    if (state.libraryTab === "download") state.libraryTab = "favorite";
    ensureReaderQuickMenu(state.libraryTab === "history" ? "history" : "favorite");
    var search = $("librarySearchInput");
    var key = ((search && search.value) || "").trim().toLowerCase();
    if (search) search.placeholder = state.libraryTab === "history" ? "Cari riwayat" : "Cari favorit";
    qa("[data-library-tab]").forEach(function(btn){ var tabs = btn.closest(".library-tabs"); if (tabs) tabs.classList.add("library-tabs-hidden"); });
    if (search && !search.dataset.bound) {
        search.dataset.bound = "1";
        search.addEventListener("input", renderLibrary);
        var sb = $("librarySearchBtn");
        if (sb) sb.onclick = renderLibrary;
    }
    if (state.libraryTab === "favorite") {
        var ids = favoriteIds();
        var rows = state.projects.filter(function(p){ return ids.indexOf(pid(p)) >= 0 || ids.indexOf(storyIdOf(p)) >= 0 || ids.indexOf(storyKey(p)) >= 0; });
        if (key) rows = rows.filter(function(p){ return [p.meta.title, p.meta.description, authorName(p)].concat(projectGenres(p)).join(" ").toLowerCase().includes(key); });
        list.className = "library-list favorite-list";
        list.innerHTML = rows.map(function(p){ return projectCard(p, READER_ROOT); }).join("") || emptyState("Belum ada favorit", "Tambahkan dari halaman deskripsi.");
        return;
    }
    var historyItems = collectHistoryItems();
    var byProject = new Map();
    for (var i = 0; i < historyItems.length; i++) {
        var item = historyItems[i];
        var keyId = pid(item.p);
        if (!byProject.has(keyId)) byProject.set(keyId, { p: item.p, latest: item, chapters: [] });
        var g = byProject.get(keyId);
        if (Number(item.at || 0) > Number(g.latest.at || 0)) g.latest = item;
        if (!g.chapters.some(function(x){ return cid(x.ch) === cid(item.ch); })) g.chapters.push(item);
    }
    var groups = Array.from(byProject.values()).sort(function(a,b){ return Number(b.latest.at || 0) - Number(a.latest.at || 0); });
    if (key) groups = groups.filter(function(g){ return [g.p.meta.title, authorName(g.p)].concat(g.chapters.map(function(x){ return x.ch.title || ("Chapter " + chapterNumber(x.ch)); })).join(" ").toLowerCase().includes(key); });
    list.className = "library-list history-list";
    list.innerHTML = groups.map(function(g){
        var p = g.p, latest = g.latest, chapters = g.chapters.slice().sort(function(a,b){ return Number(chapterNumber(b.ch)) - Number(chapterNumber(a.ch)); });
        var rows = chapters.map(function(item){
            var ch = item.ch, at = item.at;
            var pct = chapterProgress(p, ch);
            return "\n          <a class=\"history-chapter-row\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\">\n            <div><b>Chapter " + esc(chapterNumber(ch)) + "</b><span>" + esc(ch.title || "Tanpa judul") + "</span></div>\n            <small>" + esc(timeAgo(at)) + "</small>\n            <em>" + pct + "%</em>\n          </a>";
        }).join("");
        return "\n    <div class=\"history-reading-card history-group\">\n      <div class=\"history-main\">\n        <a class=\"history-cover history-cover-imgbox\" href=\"" + READER_ROOT + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\">" + coverImageTag(p, p.meta.title, "history-cover-img") + "</a>\n        <a class=\"history-info\" href=\"" + READER_ROOT + "deskripsi.html?id=" + encodeURIComponent(pid(p)) + "\">\n          <strong>" + esc(p.meta.title) + "</strong>\n          <span>Chapter " + esc(chapterNumber(latest.ch)) + "</span>\n          <small>" + esc(timeAgo(latest.at)) + "</small>\n        </a>\n        <button class=\"history-toggle\" type=\"button\" aria-label=\"Tampilkan chapter\"><i class=\"fa-solid fa-chevron-down\"></i></button>\n      </div>\n      <div class=\"history-progress\">" + rows + "</div>\n    </div>";
    }).join("") || emptyState("Belum ada riwayat", "Mulai baca chapter dulu.");
    qa(".history-toggle", list).forEach(function(btn){ btn.onclick = function(e){ e.preventDefault(); e.stopPropagation(); var node = btn.closest(".history-group"); if (node) node.classList.toggle("open"); }; });
}
function renderDetail() {
    var p = currentProject();
    if (!p) {
        var dt = $("detailTitle");
        if (dt) dt.textContent = "Proyek tidak ditemukan";
        hideLoading();
        return;
    }
    var cover = projectCover(p, pid(p));
    var detailCover = $("detailCover");
    if (detailCover) {
        detailCover.style.backgroundImage = "";
        detailCover.innerHTML = coverImageTag(p, p.meta.title, "detail-cover-img");
    }
    var hero = $("detailHero");
    if (hero) hero.style.backgroundImage = "url(" + JSON.stringify(cover) + ")";
    var title = $("detailTitle");
    if (title) title.textContent = p.meta.title;
    var author = $("detailAuthor");
    if (author) author.innerHTML = "<div class=\"detail-author-grid\"><span>Penulis</span><div><b>" + esc(authorName(p)) + "</b><small>@" + esc(authorUsername(p)) + "</small></div></div>";
    var tags = $("detailTags");
    if (tags) {
        tags.className = "detail-tags detail-tags-inline";
        tags.innerHTML = projectGenres(p).map(function(tag){ return "<span>" + esc(tag) + "</span>"; }).join("");
        var infoCol = author ? author.parentElement : null;
        if (infoCol && tags.parentElement !== infoCol) infoCol.insertBefore(tags, author.nextSibling);
    }
    var stats = q(".detail-stats");
    if (stats) stats.innerHTML = "<div><i class=\"fa-regular fa-eye\"></i><span>" + esc(projectViews(p)) + "</span></div><div><i class=\"fa-regular fa-clock\"></i><span>" + esc(projectStatusLabel(p)) + "</span></div>";
    var desc = $("detailDescription");
    var readBtn = $("readNowBtn");
    if (desc) {
        desc.textContent = p.meta.description || "";
        var oldToggle = document.getElementById("descriptionToggle");
        if (oldToggle) oldToggle.remove();
        desc.classList.remove("expanded");
        if ((p.meta.description || "").length > 170) {
            var toggle = document.createElement("button");
            toggle.type = "button";
            toggle.id = "descriptionToggle";
            toggle.className = "description-toggle";
            toggle.innerHTML = "<span>Lihat deskripsi lengkap</span><i class=\"fa-solid fa-chevron-down\"></i>";
            desc.insertAdjacentElement("afterend", toggle);
            toggle.onclick = function(){ var open = desc.classList.toggle("expanded"); toggle.innerHTML = open ? "<span>Tutup deskripsi</span><i class=\"fa-solid fa-chevron-up\"></i>" : "<span>Lihat deskripsi lengkap</span><i class=\"fa-solid fa-chevron-down\"></i>"; };
        }
        if (readBtn && readBtn.previousElementSibling !== desc && readBtn.parentNode) {
            var afterDesc = desc.nextElementSibling && desc.nextElementSibling.id === "descriptionToggle" ? desc.nextElementSibling : desc;
            afterDesc.insertAdjacentElement("afterend", readBtn);
        }
    }
    var chapterTitle = $("chapterTitle");
    if (chapterTitle) chapterTitle.textContent = "Daftar Chapter";
    if (readBtn) {
        readBtn.innerHTML = "<i class=\"fa-solid fa-play\"></i><span>Mulai Baca</span>";
        readBtn.onclick = function(){ var ch = nextReadChapter(p); if (!ch) return toast("Chapter belum ada", "info"); showDisclaimer(function(){ pushHistory(pid(p), cid(ch)); location.href = STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0"; }); };
    }
    var favBtn = $("favoriteBtn");
    if (favBtn) {
        var fav = isFavorite(p);
        favBtn.classList.toggle("active", fav);
        favBtn.innerHTML = "<i class=\"" + (fav ? "fa-solid" : "fa-regular") + " fa-star\"></i>";
        favBtn.onclick = function(e){
            if (e) e.preventDefault();
            var list = favoriteIds();
            var id = pid(p);
            var exists = list.indexOf(id) >= 0 || list.indexOf(storyIdOf(p)) >= 0 || list.indexOf(storyKey(p)) >= 0;
            var next = exists ? list.filter(function(item){ return item !== id && item !== storyIdOf(p) && item !== storyKey(p); }) : [id].concat(list);
            setFavorites(next);
            toast(exists ? "Dihapus dari favorit" : "Ditambahkan ke favorit", "success");
            renderDetail();
        };
    }
    var chapterSearch = $("chapterSearchInput");
    if (chapterSearch) { chapterSearch.type = "number"; chapterSearch.inputMode = "numeric"; chapterSearch.placeholder = "Chapter ke berapa"; }
    var chapterKey = ((chapterSearch && chapterSearch.value) || "").trim();
    var chapters = p.chapters.filter(function(ch){ return !chapterKey || String(chapterNumber(ch)).indexOf(chapterKey) >= 0; }).sort(function(a,b){ return state.chapterSortDesc ? Number(chapterNumber(b)) - Number(chapterNumber(a)) : Number(chapterNumber(a)) - Number(chapterNumber(b)); });
    var chapterList = $("chapterList");
    if (chapterList) chapterList.innerHTML = chapters.map(function(ch){
        var pct = chapterProgress(p, ch);
        return "\n        <a class=\"chapter-row chapter-line-row " + (pct > 0 ? "active" : "") + "\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\" data-history=\"" + esc(cid(ch)) + "\">\n          <div class=\"chapter-line-copy\"><b>Chapter " + esc(chapterNumber(ch)) + "</b><span>" + esc(ch.title || "Tanpa judul") + "</span><small>" + esc(chapterUpdatedLabel(p, ch)) + "</small></div>\n          <div class=\"progress-circle chapter-line-progress\" style=\"--p:" + pct + "\"><span>" + pct + "%</span></div>\n        </a>\n      ";
    }).join("") || emptyState("Tidak ada chapter", "Coba nomor lain atau tambahkan chapter di panel author.");
    if (chapterSearch && !chapterSearch.dataset.bound) {
        chapterSearch.dataset.bound = "1";
        chapterSearch.addEventListener("input", renderDetail);
        var csBtn = $("chapterSearchBtn");
        if (csBtn) csBtn.addEventListener("click", renderDetail);
        var sortBtn = document.querySelector(".chapter-search-row button[aria-label='Urutkan chapter']");
        if (sortBtn) sortBtn.onclick = function(){ state.chapterSortDesc = !state.chapterSortDesc; sortBtn.innerHTML = "<i class=\"fa-regular " + (state.chapterSortDesc ? "fa-square-caret-down" : "fa-square-caret-up") + "\"></i>"; renderDetail(); };
    }
    qa("[data-history]").forEach(function(a){ a.addEventListener("click", function(e){ e.preventDefault(); var chapterId = a.dataset.history; showDisclaimer(function(){ pushHistory(pid(p), chapterId); location.href = a.href; }); }); });
}
function renderAuthorHome() {
    var acc = requireAuthor();
    if (!acc) return;
    var grid = $("authorGrid");
    if (!grid) return;
    var rows = currentAuthorProjects();
    grid.innerHTML = rows.map(function(p){
        return "\n      <article class=\"author-manage-card\">\n        <button class=\"author-delete-project\" type=\"button\" data-delete-project=\"" + esc(pid(p)) + "\" aria-label=\"Hapus AU\"><i class=\"fa-solid fa-trash\"></i></button>\n        <a class=\"author-card latest-card-img\" href=\"" + AUTHOR_ROOT + "editor.html?id=" + encodeURIComponent(pid(p)) + "\">\n          <div class=\"author-cover latest-cover-imgbox\">" + coverImageTag(p, p.meta.title, "latest-cover-img") + "</div>\n          <div class=\"author-title\">" + esc(p.meta.title) + "<small>" + esc(projectStatusLabel(p)) + "</small></div>\n        </a>\n      </article>";
    }).join("") || "<div class=\"empty-state\">Belum ada AU<br><span>Tekan tombol plus untuk menambahkan.</span></div>";
    qa("[data-delete-project]", grid).forEach(function(btn){ btn.onclick = function(e){ e.preventDefault(); e.stopPropagation(); var id = btn.dataset.deleteProject; if (!id) return; if (!confirm("Hapus AU ini beserta metadata dan chapternya?")) return; removeProjectData(id); toast("AU berhasil dihapus", "success"); renderAuthorHome(); }; });
}


/* RAAAN AU PATCH v1.0.0.0.9 - author preview restructure */
APP_VERSION = "1.0.0.0.9";
function groupChaptersBySeason(p) {
    var map = new Map();
    (p.chapters || []).forEach(function(ch){
        var season = String(ch.seasonId || ch.season || seasonIdOf(p) || "Season 1");
        if (!map.has(season)) map.set(season, []);
        map.get(season).push(ch);
    });
    return Array.from(map.entries()).map(function(entry){
        entry[1].sort(function(a,b){ return Number(chapterNumber(a)) - Number(chapterNumber(b)); });
        return { season: entry[0], chapters: entry[1] };
    });
}
function renderPreview(p) {
    var grid = $("workspacePreviewGrid");
    if (!grid || !p) return;
    var groups = groupChaptersBySeason(p);
    var total = (p.chapters || []).length;
    var tabs = groups.map(function(g, i){ return "<button class=\"preview-season-tab " + (i === 0 ? "active" : "") + "\" type=\"button\" data-preview-season=\"" + esc(g.season) + "\">" + esc(g.season) + "</button>"; }).join("");
    var lists = groups.map(function(g, i){
        var rows = g.chapters.map(function(ch){
            return "<article class=\"preview-chapter-line\"><a class=\"preview-chapter-main\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\"><b>Chapter " + esc(chapterNumber(ch)) + "</b><span>" + esc(ch.title || "Tanpa judul") + "</span></a><div class=\"preview-chapter-actions\"><a href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\" aria-label=\"Lihat chapter\"><i class=\"fa-regular fa-eye\"></i></a><button type=\"button\" data-delete-chapter=\"" + esc(cid(ch)) + "\" aria-label=\"Hapus chapter\"><i class=\"fa-solid fa-trash\"></i></button></div></article>";
        }).join("") || "<div class=\"empty-state\">Belum ada chapter</div>";
        return "<section class=\"preview-season-panel " + (i === 0 ? "active" : "") + "\" data-season-panel=\"" + esc(g.season) + "\">" + rows + "</section>";
    }).join("");
    grid.innerHTML = "<section class=\"author-preview-project\"><div class=\"author-preview-head\"><div><strong>" + esc(p.meta.title || "Tanpa Judul") + "</strong><small>" + esc((p.meta && (p.meta.seasonTitle || p.meta.subtitle)) || seasonIdOf(p) || "Season 1") + " • " + total + " chapter</small></div><button type=\"button\" data-delete-project=\"" + esc(pid(p)) + "\" aria-label=\"Hapus AU\"><i class=\"fa-solid fa-trash\"></i></button></div><div class=\"preview-season-tabs\">" + tabs + "</div><div class=\"preview-season-panels\">" + lists + "</div></section>";
    qa("[data-preview-season]", grid).forEach(function(btn){
        btn.onclick = function(){
            qa("[data-preview-season]", grid).forEach(function(x){ x.classList.remove("active"); });
            qa("[data-season-panel]", grid).forEach(function(x){ x.classList.remove("active"); });
            btn.classList.add("active");
            var panel = q("[data-season-panel='" + btn.dataset.previewSeason + "']", grid);
            if (panel) panel.classList.add("active");
        };
    });
    qa("[data-delete-project]", grid).forEach(function(btn){
        btn.onclick = function(e){ e.preventDefault(); e.stopPropagation(); if (!confirm("Hapus AU ini beserta semua season, chapter, dan metadata?")) return; removeProjectData(btn.dataset.deleteProject); toast("AU berhasil dihapus", "success"); location.href = AUTHOR_ROOT + "home.html"; };
    });
    qa("[data-delete-chapter]", grid).forEach(function(btn){
        btn.onclick = function(e){ e.preventDefault(); e.stopPropagation(); if (!confirm("Hapus chapter ini saja?")) return; removeChapterFromProject(p, btn.dataset.deleteChapter); toast("Chapter berhasil dihapus", "success"); renderWorkspace(); };
    });
}
setTimeout(function(){ if (page === "workspace") renderPreview(currentProject()); }, 0);


/* RAAAN AU PATCH v1.0.0.0.12 - UX polish + tweet/chat metadata v12.5 */
APP_VERSION = "1.0.0.0.14";
function tweetReplyItemsV125(scene) {
    var raw = [];
    if (Array.isArray(scene.comments)) raw = scene.comments;
    else if (Array.isArray(scene.replies) && scene.replies.length && typeof scene.replies[0] === "object") raw = scene.replies;
    else if (Array.isArray(scene.replyThread)) raw = scene.replyThread;
    else if (scene.reply && typeof scene.reply === "object") raw = [scene.reply];
    return raw.map(function(item, idx){
        return Object.assign({
            id: item.id || item.replyId || (sid(scene) + "_reply_" + (idx + 1)),
            displayName: item.displayName || item.name || "User",
            username: item.username || item.handle || "username",
            avatar: item.avatar || "",
            text: item.text || item.caption || "",
            time: item.time || "",
            date: item.date || "",
            image: item.image || item.media || item.photo || "",
            replyTo: item.replyTo || item.replyToUsername || item.replyTarget || "",
            verified: !!item.verified
        }, item || {});
    });
}
function tweetActorV125(p, ref) {
    if (!ref) return null;
    var tweetHit = ((p.sceneProfiles || {}).tweets || []).find(function(x){ return x.id === ref || x.username === ref; });
    if (tweetHit) return { displayName: tweetHit.displayName || tweetHit.contactName || "User", username: tweetHit.username || "username", avatar: tweetHit.avatar || "", verified: !!tweetHit.verified };
    var charHit = (p.characters || []).find(function(x){ return x.id === ref || x.username === ref; });
    if (charHit) return { displayName: charHit.displayName || charHit.name || "User", username: charHit.username || normalizeUsername(charHit.displayName || charHit.name || "user"), avatar: charHit.avatar || "", verified: !!charHit.verified };
    return null;
}
function tweetStats(scene) {
    var _a, _b, _c, _d, _e, _f;
    var seed = sid(scene) || scene.conversationId || scene.text || "tweet";
    var repliesList = tweetReplyItemsV125(scene);
    var replies = repliesList.length > 0 ? repliesList.length : (Number(((_a = scene.stats) === null || _a === void 0 ? void 0 : _a.replies) || 0) || 0);
    var reposts = ((_b = scene.stats) === null || _b === void 0 ? void 0 : _b.reposts) === "auto" || ((_c = scene.stats) === null || _c === void 0 ? void 0 : _c.reposts) == null ? stableNumber("".concat(seed, "-repost"), 1, 24) : Number(scene.stats.reposts || 0);
    var likes = ((_d = scene.stats) === null || _d === void 0 ? void 0 : _d.likes) === "auto" || ((_e = scene.stats) === null || _e === void 0 ? void 0 : _e.likes) == null ? stableNumber("".concat(seed, "-likes"), 12, 180) : Number(scene.stats.likes || 0);
    var bookmarks = ((_f = scene.stats) === null || _f === void 0 ? void 0 : _f.bookmarks) === "auto" || scene.stats.bookmarks == null ? stableNumber("".concat(seed, "-book"), 1, 38) : Number(scene.stats.bookmarks || 0);
    return { replies: replies, reposts: reposts, likes: likes, bookmarks: bookmarks };
}
function renderTweetReplyV125(p, parentProfile, item) {
    var actor = Object.assign({ displayName: item.displayName || "User", username: item.username || "username", avatar: item.avatar || "" }, tweetActorV125(p, item.actorId || item.profileId || item.characterId) || {});
    var replyTo = item.replyTo || item.replyToUsername || (parentProfile && parentProfile.username) || "";
    return "\n      <article class=\"tweet-reply-card\">\n        <div class=\"tweet-profile tweet-reply-profile\">\n          <div class=\"tweet-avatar\" " + avatarStyle(actor.avatar) + ">" + (actor.avatar ? "" : avatarText(actor.displayName)) + "</div>\n          <div class=\"tweet-reply-meta\"><h3>" + esc(actor.displayName) + "</h3><p>@" + esc(actor.username) + " · " + esc(item.date || item.time || "") + "</p>" + (replyTo ? "<small>Membalas @" + esc(replyTo) + "</small>" : "") + "</div>\n          <div class=\"tweet-menu\">•••</div>\n        </div>\n        <div class=\"tweet-reply-text\">" + esc(item.text || "") + "</div>\n        " + (item.image ? "<img class=\"tweet-reply-media\" src=\"" + esc(item.image) + "\" alt=\"reply media\" />" : "") + "\n        <div class=\"tweet-reply-actions\"><i class=\"fa-regular fa-comment\"></i><i class=\"fa-solid fa-retweet\"></i><i class=\"fa-regular fa-heart\"></i><i class=\"fa-regular fa-bookmark\"></i><i class=\"fa-solid fa-arrow-up-from-bracket\"></i></div>\n      </article>\n    ";
}
function renderTweetStream(p, s) {
    var profile = p.sceneProfiles.tweets.find(function (x) { return x.id === s.profileId; }) || {};
    var st = tweetStats(s);
    var replies = tweetReplyItemsV125(s);
    var media = s.image || s.media || s.photo || "";
    $("streamArea").innerHTML = "\n    <section class=\"tweet-stage\">\n      <a class=\"back-btn\" style=\"margin-bottom:14px\" href=\"".concat(READER_ROOT, "deskripsi.html?id=").concat(encodeURIComponent(pid(p)), "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      <article class=\"tweet-card\">\n        <div class=\"tweet-profile\">\n          <div class=\"tweet-avatar\" ").concat(avatarStyle(profile.avatar), ">").concat(profile.avatar ? "" : avatarText(profile.displayName), "</div>\n          <div><h2>").concat(esc(profile.displayName || "Tweet"), " ").concat(profile.locked ? "🔒" : "", "</h2><p>@").concat(esc(profile.username || "username"), "</p></div>\n          <div class=\"tweet-menu\">•••</div>\n        </div>\n        <div class=\"tweet-text\">\n          ").concat(esc(s.text || ""), "\n        </div>\n        ").concat(media ? "<img class=\"tweet-main-media\" src=\"" + esc(media) + "\" alt=\"tweet media\" />" : "", "\n        <div class=\"tweet-time\">").concat(esc(s.time || ""), " · ").concat(esc(s.date || ""), "</div>\n        <div class=\"tweet-metrics\">\n          <div><span>").concat(st.replies, "</span><i class=\"fa-regular fa-comment\"></i></div>\n          <div><span>").concat(st.reposts, "</span><i class=\"fa-solid fa-retweet\"></i></div>\n          <div><span>").concat(st.likes, "</span><i class=\"fa-regular fa-heart\"></i></div>\n          <div><span>").concat(st.bookmarks, "</span><i class=\"fa-regular fa-bookmark\"></i></div>\n          <div><i class=\"fa-solid fa-arrow-up-from-bracket\"></i></div>\n        </div>\n      </article>\n      ").concat(replies.length ? "<section class=\"tweet-thread\">" + replies.map(function(item){ return renderTweetReplyV125(p, profile, item); }).join("") + "</section>" : "", "\n    </section>\n  ");
}
function mediaTypeOf(item) {
    var kind = String((item === null || item === void 0 ? void 0 : item.kind) || "text").toLowerCase();
    if (kind === "image" || (item === null || item === void 0 ? void 0 : item.image)) return "image";
    if (["video_call", "vc"].includes(kind) || (item === null || item === void 0 ? void 0 : item.callType) === "video") return "videocall";
    if (isCallKind(kind) || (item === null || item === void 0 ? void 0 : item.callType) === "voice") return "call";
    return "text";
}
function chatSystemItemsV125(p, s, cfg, isGroup) {
    var meta = s.meta || {};
    var rows = [];
    var baseEncrypt = "Pesan dan panggilan terenkripsi secara end-to-end. Hanya orang dalam chat ini yang bisa membaca, mendengarkan, atau membagikannya.";
    if (!isGroup && (s.firstChat || meta.firstChat || meta.encrypted || meta.encryption || s.encryption)) {
        rows.push({ kind: "encrypt", text: typeof (s.encryption || meta.encryption) === "string" ? (s.encryption || meta.encryption) : baseEncrypt });
    }
    var system = [];
    if (Array.isArray(s.system)) system = system.concat(s.system);
    if (Array.isArray(meta.system)) system = system.concat(meta.system);
    if (s.blocked || meta.blocked) system.push({ kind: "blocked", text: meta.blockedText || s.blockedText || "Kamu memblokir kontak ini. Ketuk untuk membuka blokir." });
    if (s.unblocked || meta.unblocked) system.push({ kind: "unblocked", text: meta.unblockedText || s.unblockedText || "Kamu membuka blokir kontak ini." });
    if (s.unread || meta.unread) system.push({ kind: "unread", text: meta.unreadText || s.unreadText || "Pesan belum dibaca" });
    system.forEach(function(item){
        if (!item) return;
        if (typeof item === "string") rows.push({ kind: "info", text: item });
        else rows.push({ kind: item.kind || item.type || "info", text: item.text || item.label || "" });
    });
    return rows;
}
function renderChatSystemRowV125(item) {
    var kind = String(item.kind || "info").toLowerCase();
    if (kind === "unread") return "<div class=\"chat-meta-row unread\">" + esc(item.text || "Pesan belum dibaca") + "</div>";
    if (kind === "encrypt") return "<div class=\"chat-meta-row encrypt\"><i class=\"fa-solid fa-lock\"></i><span>" + esc(item.text || "") + "</span></div>";
    if (kind === "blocked") return "<div class=\"chat-meta-row system action\">" + esc(item.text || "Kamu memblokir kontak ini.") + "</div>";
    if (kind === "unblocked") return "<div class=\"chat-meta-row system\">" + esc(item.text || "Kamu membuka blokir kontak ini.") + "</div>";
    return "<div class=\"chat-meta-row system\">" + esc(item.text || "") + "</div>";
}
function messageBubble(p, cfg, msg, isGroup, typeUi) {
    var _a;
    var rightId = cfg.rightCharacterId || mainCharacterId(p);
    var isRight = msg.from === rightId || (((_a = character(p, msg.from)) === null || _a === void 0 ? void 0 : _a.role) === "main" && !cfg.rightCharacterId);
    var c = character(p, msg.from);
    var col = isRight ? typeUi.rightBubbleColor : typeUi.leftBubbleColor;
    var type = mediaTypeOf(msg);
    var body = "";
    if (type === "image") {
        body = msg.image
            ? "<img class=\"bubble-media\" src=\"".concat(esc(msg.image), "\" alt=\"media\" />")
            : "<div class=\"media-empty\">Media belum diisi<small>".concat(esc(msg.imageNote || "Tambahkan gambar di tab Media."), "</small></div>");
        body += "<div class=\"bubble-caption-wrap\">" + inlineTextWithTime(msg.caption || msg.text || "", msg.time, msg.status) + "</div>";
    }
    else if (type === "call" || type === "videocall") {
        body = renderCallContent(msg) + inlineTextWithTime(msg.caption || msg.text || "", msg.time, msg.status);
    }
    else {
        body = inlineTextWithTime(msg.text || msg.caption || "", msg.time, msg.status);
    }
    return "\n    <div class=\"msg-row ".concat(isRight ? "right" : "left", "\">\n      ").concat(!isRight ? "<div class=\"avatar-mini\" ".concat(avatarStyle(c === null || c === void 0 ? void 0 : c.avatar), ">").concat((c === null || c === void 0 ? void 0 : c.avatar) ? "" : avatarText((c === null || c === void 0 ? void 0 : c.displayName) || (c === null || c === void 0 ? void 0 : c.name)), "</div>") : "", "\n      <div class=\"bubble ").concat(type !== "text" ? "bubble-has-media" : "", "\" style=\"background:").concat(esc(col), "\">\n        ").concat(isGroup && !isRight ? "<div class=\"sender-name\">".concat(esc((c === null || c === void 0 ? void 0 : c.displayName) || msg.from), "</div>") : "", "\n        ").concat(body, "\n      </div>\n    </div>\n  ");
}
function renderChatStream(p, s, isGroup) {
    var cfg = isGroup
        ? p.sceneProfiles.groups.find(function (x) { return x.id === s.profileId; }) || {}
        : p.sceneProfiles.chats.find(function (x) { return x.id === s.profileId; }) || {};
    var typeUi = uiOf(p, isGroup ? "group" : "chat");
    var linked = character(p, cfg.characterId);
    var subtitle = isGroup ? (cfg.members || []).map(function (id) { return characterName(p, id); }).join(", ") : (cfg.status || "online");
    var icons = isGroup
        ? "<i class=\"fa-solid fa-video\"></i><i class=\"fa-solid fa-ellipsis-vertical\"></i>"
        : "<i class=\"fa-solid fa-phone\"></i><i class=\"fa-solid fa-video\"></i>";
    var metaRows = chatSystemItemsV125(p, s, cfg, isGroup).map(renderChatSystemRowV125).join("");
    $("streamArea").innerHTML = "\n    <header class=\"stream-head\">\n      <a class=\"back-btn\" href=\"".concat(READER_ROOT, "deskripsi.html?id=").concat(encodeURIComponent(pid(p)), "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      ").concat(streamAvatar(cfg.avatar || (linked === null || linked === void 0 ? void 0 : linked.avatar), isGroup ? cfg.groupName : cfg.contactName), "\n      <div><h1>").concat(esc(isGroup ? cfg.groupName : cfg.contactName), "</h1><p>").concat(esc(subtitle), "</p></div>\n      <div class=\"stream-icons\">" + icons + "</div>\n    </header>\n    <section class=\"chat-stage\" ").concat(typeUi.background ? "style=\"background-image:url('".concat(esc(typeUi.background), "')\"") : "", ">\n      <div class=\"message-list\">" + metaRows + (s.messages || []).map(function (m) { return messageBubble(p, cfg, m, isGroup, typeUi); }).join("") + "</div>\n    </section>\n  ");
}
function renderRealLifeStream(p, s) {
    var cfg = p.sceneProfiles.reallife.find(function (x) { return x.id === s.profileId; }) || {};
    var typeUi = uiOf(p, "reallife");
    var rightId = cfg.rightCharacterId || mainCharacterId(p);
    $("streamArea").innerHTML = "\n    <header class=\"stream-head\">\n      <a class=\"back-btn\" href=\"".concat(READER_ROOT, "deskripsi.html?id=").concat(encodeURIComponent(pid(p)), "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      <div><h1>").concat(esc(cfg.title || "Real Life"), "</h1></div>\n      <div class=\"stream-icons\"><i class=\"fa-solid fa-magnifying-glass\"></i><i class=\"fa-solid fa-phone\"></i><i class=\"fa-solid fa-bars\"></i></div>\n    </header>\n    <section class=\"rl-stage\" ").concat(typeUi.background ? "style=\"background-image:url('".concat(esc(typeUi.background), "')\"") : "", ">\n      <div class=\"rl-list\">\n        ").concat((s.blocks || []).map(function (b) {
        var _a;
        if (b.kind === "read") return "";
        if (b.kind === "author") return "<div class=\"rl-author-note\"><strong>" + esc(authorName(p)) + "</strong><span>" + esc(b.text || "") + "</span></div>";
        if (["narration", "expression", "action"].includes(b.kind) || /^\//.test(b.text || "")) return renderRLTextBlock(b);
        if (b.kind === "image") {
            return "\n                <div class=\"rl-image-card\" data-fullscreen-src=\"".concat(esc(b.image || ""), "\">\n                  ").concat(b.image ? "<img src=\"".concat(esc(b.image), "\" alt=\"").concat(esc(b.note || "media"), "\">") : "<div class=\"media-preview\">".concat(esc(b.note || "Media belum diisi"), "</div>"), "\n                </div>\n              ");
        }
        var isRight = b.speaker === rightId || ((_a = character(p, b.speaker)) === null || _a === void 0 ? void 0 : _a.role) === "main";
        var c = character(p, b.speaker);
        return "\n              <div class=\"rl-msg ".concat(isRight ? "right" : "left", "\">\n                ").concat(!isRight ? "<div class=\"avatar-mini\" ".concat(avatarStyle(c === null || c === void 0 ? void 0 : c.avatar), ">").concat((c === null || c === void 0 ? void 0 : c.avatar) ? "" : avatarText((c === null || c === void 0 ? void 0 : c.displayName) || (c === null || c === void 0 ? void 0 : c.name)), "</div>") : "", "\n                <div>\n                  ").concat(!isRight ? "<div class=\"rl-name\">".concat(esc((c === null || c === void 0 ? void 0 : c.displayName) || b.speaker), "</div>") : "", "\n                  <div class=\"rl-bubble ").concat(isRight ? "right" : "left", "\" style=\"").concat(isRight ? "background:".concat(esc(typeUi.rightBubbleColor)) : "background:".concat(esc(typeUi.leftBubbleColor)), "\">\n                    <span class=\"bubble-text\">" + esc(b.text || "") + "</span>\n                    <span class=\"rl-time\">" + esc(b.time || "") + "</span>\n                  </div>\n                </div>\n              </div>\n            ");
    }).join(""), "\n      </div>\n    </section>\n  ");
}
function showDisclaimer(next) {
    if (localStorage.getItem(DISCLAIMER_KEY) === "1") {
        if (typeof next === "function") next();
        return;
    }
    var wrap = document.createElement("div");
    wrap.className = "modal disclaimer-modal";
    wrap.innerHTML = "\n    <div class=\"sheet\">\n      <div class=\"sheet-head\">\n        <h3>Disclaimer</h3>\n        <button class=\"icon-btn ghost\" data-x><i class=\"fa-solid fa-xmark\"></i></button>\n      </div>\n      <div class=\"empty-state\" style=\"line-height:1.65\">\n        Cerita ini sepenuhnya fiksi dan dibuat untuk hiburan. Nama, karakter, konflik, percakapan, serta situasi di dalam AU tidak mewakili orang atau kejadian nyata. Beberapa dinamika bisa intens, toxic, atau dramatis—jadi jangan dijadikan standar hubungan sehat di dunia nyata. Nikmati ceritanya, jangan ditelan mentah-mentah.\n      </div>\n      <button class=\"primary-wide\" data-ok>Lanjut Baca</button>\n    </div>\n  ";
    document.body.appendChild(wrap);
    var close = function(){ wrap.remove(); };
    q("[data-x]", wrap).onclick = close;
    q("[data-ok]", wrap).onclick = function(){ localStorage.setItem(DISCLAIMER_KEY, "1"); close(); if (typeof next === "function") next(); };
    wrap.addEventListener("click", function(e){ if (e.target === wrap) close(); });
}
function renderDetail() {
    var p = currentProject();
    if (!p) {
        var dt = $("detailTitle");
        if (dt) dt.textContent = "Proyek tidak ditemukan";
        return;
    }
    syncProjectCover && syncProjectCover(p);
    var cover = projectCover(p, pid(p));
    var detailCover = $("detailCover");
    if (detailCover) {
        detailCover.style.backgroundImage = "";
        detailCover.innerHTML = coverImageTag(p, p.meta.title, "detail-cover-img");
    }
    var hero = $("detailHero");
    if (hero) hero.style.backgroundImage = "url(" + JSON.stringify(cover) + ")";
    var title = $("detailTitle");
    if (title) title.textContent = p.meta.title;
    var author = $("detailAuthor");
    if (author) author.innerHTML = "<div class=\"detail-author-line\"><span>Penulis</span><div><b>" + esc(authorName(p)) + "</b><small>@" + esc(authorUsername(p)) + "</small></div></div>";
    var infoCol = document.querySelector(".detail-meta-card > div:last-child");
    if (infoCol) infoCol.classList.add("detail-info-column");
    var tags = $("detailTags");
    if (tags) {
        tags.className = "detail-tags detail-tags-inline";
        tags.innerHTML = projectGenres(p).map(function(tag){ return "<span>" + esc(tag) + "</span>"; }).join("");
        if (infoCol && tags.parentElement !== infoCol) infoCol.appendChild(tags);
    }
    var stats = q(".detail-stats");
    if (stats) stats.innerHTML = "<div><i class=\"fa-regular fa-eye\"></i><span>" + esc(projectViews(p)) + "</span></div><div><i class=\"fa-regular fa-clock\"></i><span>" + esc(projectStatusLabel(p)) + "</span></div>";
    var desc = $("detailDescription");
    if (desc) {
        desc.textContent = p.meta.description || "";
        var oldToggle = document.getElementById("descriptionToggle");
        if (oldToggle) oldToggle.remove();
        desc.classList.remove("expanded");
        if ((p.meta.description || "").length > 170) {
            var toggle = document.createElement("button");
            toggle.type = "button";
            toggle.id = "descriptionToggle";
            toggle.className = "description-toggle";
            toggle.innerHTML = "<span>Lihat deskripsi lengkap</span><i class=\"fa-solid fa-chevron-down\"></i>";
            desc.insertAdjacentElement("afterend", toggle);
            toggle.onclick = function(){ var open = desc.classList.toggle("expanded"); toggle.innerHTML = open ? "<span>Tutup deskripsi</span><i class=\"fa-solid fa-chevron-up\"></i>" : "<span>Lihat deskripsi lengkap</span><i class=\"fa-solid fa-chevron-down\"></i>"; };
        }
    }
    var readBtn = $("readNowBtn");
    var nextCh = nextReadChapter(p);
    if (readBtn) {
        readBtn.className = "continue-read-floating";
        readBtn.innerHTML = "<i class=\"fa-solid fa-play\"></i><span>Lanjut Baca</span><small>" + (nextCh ? "Chapter " + esc(chapterNumber(nextCh)) : "Belum ada chapter") + "</small>";
        if (infoCol && readBtn.parentElement !== infoCol) infoCol.appendChild(readBtn);
        readBtn.onclick = function(){
            var ch = nextReadChapter(p);
            if (!ch) return toast("Chapter belum ada", "info");
            showDisclaimer(function(){ pushHistory(pid(p), cid(ch)); location.href = STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0"; });
        };
    }
    var favBtn = $("favoriteBtn");
    if (favBtn) {
        var fav = isFavorite(p);
        favBtn.classList.toggle("active", fav);
        favBtn.innerHTML = "<i class=\"" + (fav ? "fa-solid" : "fa-regular") + " fa-star\"></i>";
        favBtn.onclick = function(){
            var list = favoriteIds();
            var id = pid(p);
            var exists = list.indexOf(id) >= 0 || list.indexOf(storyIdOf(p)) >= 0 || list.indexOf(storyKey(p)) >= 0;
            var next = exists ? list.filter(function(item){ return item !== id && item !== storyIdOf(p) && item !== storyKey(p); }) : [id].concat(list);
            setFavorites(next);
            toast(exists ? "Dihapus dari favorit" : "Ditambahkan ke favorit", "success");
            renderDetail();
        };
    }
    var chapterTitle = $("chapterTitle");
    if (chapterTitle) chapterTitle.textContent = "Daftar Chapter";
    var chapterSearch = $("chapterSearchInput");
    if (chapterSearch) { chapterSearch.type = "number"; chapterSearch.inputMode = "numeric"; chapterSearch.placeholder = "Chapter ke berapa"; }
    var chapterKey = ((chapterSearch && chapterSearch.value) || "").trim();
    var chapters = (p.chapters || []).filter(function(ch){ return !chapterKey || String(chapterNumber(ch)).indexOf(chapterKey) >= 0; }).sort(function(a,b){ return state.chapterSortDesc ? Number(chapterNumber(b))-Number(chapterNumber(a)) : Number(chapterNumber(a))-Number(chapterNumber(b)); });
    var chapterList = $("chapterList");
    if (chapterList) chapterList.innerHTML = chapters.map(function(ch){
        var pct = chapterProgress(p, ch);
        return "<a class=\"chapter-clean-row\" href=\"" + STYLE_ROOT + "chat.html?id=" + encodeURIComponent(pid(p)) + "&chapter=" + encodeURIComponent(cid(ch)) + "&scene=0\" data-history=\"" + esc(cid(ch)) + "\"><div class=\"chapter-clean-copy\"><b>Chapter " + esc(chapterNumber(ch)) + "</b><span>" + esc(ch.title || "Tanpa judul") + "</span><small>" + esc(chapterUpdatedLabel(p, ch)) + "</small></div><div class=\"progress-circle chapter-clean-progress\" style=\"--p:" + pct + "\"><span>" + pct + "%</span></div></a>";
    }).join("") || emptyState("Tidak ada chapter", "Coba nomor lain.");
    if (chapterSearch && !chapterSearch.dataset.boundDetailV120) {
        chapterSearch.dataset.boundDetailV120 = "1";
        chapterSearch.addEventListener("input", renderDetail);
        var csBtn = $("chapterSearchBtn");
        if (csBtn) csBtn.addEventListener("click", renderDetail);
        var sortBtn = document.querySelector(".chapter-search-row button[aria-label='Urutkan chapter']");
        if (sortBtn) sortBtn.onclick = function(){ state.chapterSortDesc = !state.chapterSortDesc; renderDetail(); };
    }
    var sortBtn2 = document.querySelector(".chapter-search-row button[aria-label='Urutkan chapter']");
    if (sortBtn2) sortBtn2.innerHTML = "<span>" + (state.chapterSortDesc ? "Terbaru" : "Terlama") + "</span><i class=\"fa-solid fa-chevron-down\"></i>";
    qa("[data-history]").forEach(function(a){ a.onclick = function(e){ e.preventDefault(); var chapterId = a.dataset.history; showDisclaimer(function(){ pushHistory(pid(p), chapterId); location.href = a.href; }); }; });
}
function mergeChaptersV120(targetProject, incomingProject) {
    var existingByNumber = new Set((targetProject.chapters || []).map(function(ch){ return String(chapterNumber(ch)); }));
    var existingById = new Set((targetProject.chapters || []).map(function(ch){ return String(cid(ch)); }));
    (incomingProject.chapters || []).forEach(function(ch){
        var numKey = String(chapterNumber(ch));
        var idKey = String(cid(ch));
        if (existingByNumber.has(numKey) || existingById.has(idKey)) return;
        targetProject.chapters.push(ch);
        existingByNumber.add(numKey);
        existingById.add(idKey);
    });
    targetProject.chapters.sort(function(a,b){ return Number(chapterNumber(a)) - Number(chapterNumber(b)); });
}
function mergeProject() {
    return __awaiter(this, void 0, void 0, function () {
        var p_1, incoming_1, file, _a, _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    _e.trys.push([0, 4, , 5]);
                    p_1 = currentProject();
                    if (!(state.mergeTab === "file")) return [3 /*break*/, 2];
                    file = $("mergeFileInput").files[0];
                    if (!file) return [2 /*return*/, toast("File belum dipilih", "error")];
                    _a = normalizeProject;
                    _c = (_b = JSON).parse;
                    return [4 /*yield*/, file.text()];
                case 1:
                    incoming_1 = _a.apply(void 0, [_c.apply(_b, [_e.sent()]), p_1.owner]);
                    return [3 /*break*/, 3];
                case 2:
                    if (!$("mergeTextInput").value.trim()) return [2 /*return*/, toast("Input kosong", "error")];
                    incoming_1 = normalizeProject(JSON.parse($("mergeTextInput").value), p_1.owner);
                    _e.label = 3;
                case 3:
                    incoming_1.characters.forEach(function (c) { if (!p_1.characters.some(function (x) { return x.id === c.id; })) p_1.characters.push(c); });
                    ["tweets", "chats", "groups", "reallife"].forEach(function (key) {
                        incoming_1.sceneProfiles[key].forEach(function (item) { if (!p_1.sceneProfiles[key].some(function (x) { return x.id === item.id; })) p_1.sceneProfiles[key].push(item); });
                    });
                    mergeChaptersV120(p_1, incoming_1);
                    p_1.updatedAt = new Date().toISOString();
                    saveProjects();
                    toast("Script digabung tanpa duplikat chapter", "success");
                    if (typeof renderWorkspace === "function") renderWorkspace();
                    return [3 /*break*/, 5];
                case 4:
                    _d = _e.sent();
                    toast("Import gagal", "error");
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    });
}
setTimeout(function(){ if (page === "library") renderLibrary(); if (page === "detail") renderDetail(); }, 0);


/* RAAAN AU PATCH v1.0.0.0.13 - professional disclaimer + RL alignment */
APP_VERSION = "1.0.0.0.14";
function disclaimerContentHtmlV130() {
    return "\n      <div class=\"disclaimer-pro-icon\" aria-hidden=\"true\"><i class=\"fa-solid fa-triangle-exclamation\"></i></div>\n      <h4>Peringatan Konten</h4>\n      <p>Cerita ini merupakan karya fiksi untuk hiburan. Nama, karakter, latar, percakapan, dan peristiwa di dalam AU tidak dimaksudkan untuk menggambarkan orang atau kejadian nyata.</p>\n      <p>Beberapa bagian cerita dapat memuat konflik emosional, hubungan tidak sehat, bahasa intens, atau situasi dramatis. Pembaca diharapkan memahami bahwa seluruh adegan adalah bagian dari narasi fiksi dan bukan contoh perilaku yang patut ditiru.</p>\n      <p>Dengan melanjutkan membaca, kamu menyatakan memahami konteks cerita dan siap melanjutkan secara sadar.</p>\n    ";
}
function showDisclaimer(next) {
    var wrap = document.createElement("div");
    wrap.className = "modal disclaimer-modal disclaimer-pro-modal";
    wrap.innerHTML = "\n    <div class=\"sheet disclaimer-pro-sheet\">\n      <div class=\"sheet-head\">\n        <h3>Disclaimer</h3>\n        <button class=\"icon-btn ghost\" data-x aria-label=\"Tutup\"><i class=\"fa-solid fa-xmark\"></i></button>\n      </div>\n      <div class=\"disclaimer-pro-body\">" + disclaimerContentHtmlV130() + "</div>\n      <button class=\"primary-wide disclaimer-accept-btn\" data-ok>Saya Mengerti</button>\n    </div>\n  ";
    document.body.appendChild(wrap);
    var close = function(){ wrap.remove(); };
    q("[data-x]", wrap).onclick = close;
    q("[data-ok]", wrap).onclick = function(){ close(); if (typeof next === "function") next(); };
    wrap.addEventListener("click", function(e){ if (e.target === wrap) close(); });
}
function renderRealLifeStream(p, s) {
    var cfg = p.sceneProfiles.reallife.find(function (x) { return x.id === s.profileId; }) || {};
    var typeUi = uiOf(p, "reallife");
    var rightId = cfg.rightCharacterId || mainCharacterId(p);
    $("streamArea").innerHTML = "\n    <header class=\"stream-head\">\n      <a class=\"back-btn\" href=\"".concat(READER_ROOT, "deskripsi.html?id=").concat(encodeURIComponent(pid(p)), "\"><i class=\"fa-solid fa-chevron-left\"></i></a>\n      <div><h1>").concat(esc(cfg.title || "Real Life"), "</h1></div>\n      <div class=\"stream-icons\"><i class=\"fa-solid fa-magnifying-glass\"></i><i class=\"fa-solid fa-phone\"></i><i class=\"fa-solid fa-bars\"></i></div>\n    </header>\n    <section class=\"rl-stage\" ").concat(typeUi.background ? "style=\"background-image:url('".concat(esc(typeUi.background), "')\"") : "", ">\n      <div class=\"rl-list\">\n        ").concat((s.blocks || []).map(function (b) {
        var _a;
        if (b.kind === "read" || b.kind === "author") return "";
        if (["narration", "expression", "action"].includes(b.kind) || /^\//.test(b.text || "")) return renderRLTextBlock(b);
        if (b.kind === "image") {
            return "\n                <div class=\"rl-image-card\" data-fullscreen-src=\"".concat(esc(b.image || ""), "\">\n                  ").concat(b.image ? "<img src=\"".concat(esc(b.image), "\" alt=\"").concat(esc(b.note || "media"), "\">") : "<div class=\"media-preview\">".concat(esc(b.note || "Media belum diisi"), "</div>"), "\n                </div>\n              ");
        }
        var isRight = b.speaker === rightId || ((_a = character(p, b.speaker)) === null || _a === void 0 ? void 0 : _a.role) === "main";
        var c = character(p, b.speaker);
        return "\n              <div class=\"rl-msg ".concat(isRight ? "right" : "left", "\">\n                ").concat(!isRight ? "<div class=\"avatar-mini\" ".concat(avatarStyle(c === null || c === void 0 ? void 0 : c.avatar), ">").concat((c === null || c === void 0 ? void 0 : c.avatar) ? "" : avatarText((c === null || c === void 0 ? void 0 : c.displayName) || (c === null || c === void 0 ? void 0 : c.name)), "</div>") : "", "\n                <div>\n                  ").concat(!isRight ? "<div class=\"rl-name\">".concat(esc((c === null || c === void 0 ? void 0 : c.displayName) || b.speaker), "</div>") : "", "\n                  <div class=\"rl-bubble ").concat(isRight ? "right" : "left", "\" style=\"").concat(isRight ? "background:".concat(esc(typeUi.rightBubbleColor)) : "background:".concat(esc(typeUi.leftBubbleColor)), "\">\n                    <span class=\"bubble-text\">").concat(esc(b.text || ""), "</span>\n                    <span class=\"rl-time\">").concat(esc(b.time || ""), "</span>\n                  </div>\n                </div>\n              </div>\n            ");
    }).join(""), "\n      </div>\n    </section>\n  ");
}
setTimeout(function(){ if (page === "detail") renderDetail(); if (page === "stream") renderStream(); }, 0);


/* RAAAN AU PATCH v1.0.0.0.14 - client image compression 50% */
APP_VERSION = "1.0.0.0.14";
var RAAAN_IMAGE_COMPRESSION = {
    enabled: true,
    scale: 0.5,
    quality: 0.82,
    preferredMimeType: "image/webp",
    fallbackMimeType: "image/jpeg"
};
function raaanReadFileAsDataUrl(file) {
    return new Promise(function(resolve, reject) {
        var reader = new FileReader();
        reader.onload = function(){ resolve(String(reader.result || "")); };
        reader.onerror = function(){ reject(new Error("Gagal membaca file gambar.")); };
        reader.readAsDataURL(file);
    });
}
function raaanLoadImageFromFile(file) {
    return new Promise(function(resolve, reject) {
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function(){ URL.revokeObjectURL(url); resolve(img); };
        img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error("Gambar tidak bisa dibaca.")); };
        img.src = url;
    });
}
function raaanCanvasToDataUrl(canvas, mime, quality) {
    try { return canvas.toDataURL(mime, quality); } catch (_a) { return ""; }
}
async function raaanCompressImageFileToDataUrl(file, options) {
    options = Object.assign({}, RAAAN_IMAGE_COMPRESSION, options || {});
    if (!file || !file.type || !file.type.startsWith("image/") || file.type === "image/gif" || file.type === "image/svg+xml" || options.enabled === false) {
        return { dataUrl: await raaanReadFileAsDataUrl(file), changed: false, originalBytes: file ? file.size : 0, compressedBytes: file ? file.size : 0 };
    }
    var img = await raaanLoadImageFromFile(file);
    var originalWidth = img.naturalWidth || img.width;
    var originalHeight = img.naturalHeight || img.height;
    var scale = Math.max(0.1, Math.min(1, Number(options.scale || 0.5)));
    var width = Math.max(1, Math.round(originalWidth * scale));
    var height = Math.max(1, Math.round(originalHeight * scale));
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext("2d", { alpha: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, width, height);
    var mime = options.preferredMimeType || "image/webp";
    var dataUrl = raaanCanvasToDataUrl(canvas, mime, Number(options.quality || 0.82));
    if (!dataUrl || dataUrl.indexOf("data:image/") !== 0) {
        mime = options.fallbackMimeType || "image/jpeg";
        dataUrl = raaanCanvasToDataUrl(canvas, mime, Number(options.quality || 0.82));
    }
    if (!dataUrl) dataUrl = await raaanReadFileAsDataUrl(file);
    return {
        dataUrl: dataUrl,
        changed: true,
        originalWidth: originalWidth,
        originalHeight: originalHeight,
        width: width,
        height: height,
        originalBytes: file.size,
        compressedBytes: Math.round((dataUrl.length * 3) / 4)
    };
}
function raaanInstallImageCompressionPatch() {
    var imageFile = $("imageFileInput");
    if (!imageFile || imageFile.dataset.raaanCompressV14 === "1") return;
    imageFile.dataset.raaanCompressV14 = "1";
    imageFile.onchange = async function () {
        var file = imageFile.files && imageFile.files[0];
        if (!file) return;
        try {
            toast("Mengompres gambar 50%...", "info");
            var result = await raaanCompressImageFileToDataUrl(file, RAAAN_IMAGE_COMPRESSION);
            $("imageUrlInput").value = result.dataUrl;
            $("imagePreview").style.backgroundImage = "url('".concat(result.dataUrl, "')");
            $("imagePreview").textContent = "";
            var label = result.changed && result.originalWidth
                ? "Gambar dikompres: " + result.originalWidth + "x" + result.originalHeight + " → " + result.width + "x" + result.height
                : "Gambar siap digunakan";
            toast(label, "success");
        } catch (err) {
            console.error(err);
            toast("Kompresi gagal, memakai file asli", "error");
            var fallback = await raaanReadFileAsDataUrl(file);
            $("imageUrlInput").value = fallback;
            $("imagePreview").style.backgroundImage = "url('".concat(fallback, "')");
            $("imagePreview").textContent = "";
        }
    };
}
setTimeout(raaanInstallImageCompressionPatch, 0);
document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("[data-img-target]")) {
        setTimeout(raaanInstallImageCompressionPatch, 0);
    }
});
