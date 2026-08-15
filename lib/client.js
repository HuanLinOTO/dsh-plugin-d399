window.__ModuleLoader__.load({
	id: "@huanlin/dsh-plugin-d399",
	factory: (require) => {
		var process = process || { env: { NODE_ENV: "production" } };
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
		//#endregion
		let react = require("react");
		let react_dom = require("react-dom");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#endregion
		//#region src/client/registry.ts
		var import_client = (/* @__PURE__ */ __commonJSMin(((exports) => {
			var m = require("react-dom");
			if (process.env.NODE_ENV === "production") {
				exports.createRoot = m.createRoot;
				exports.hydrateRoot = m.hydrateRoot;
			} else {
				var i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
				exports.createRoot = function(c, o) {
					i.usingClientEntryPoint = true;
					try {
						return m.createRoot(c, o);
					} finally {
						i.usingClientEntryPoint = false;
					}
				};
				exports.hydrateRoot = function(c, h, o) {
					i.usingClientEntryPoint = true;
					try {
						return m.hydrateRoot(c, h, o);
					} finally {
						i.usingClientEntryPoint = false;
					}
				};
			}
		})))();
		/** Create a fresh registry instance (one per client plugin activation). */
		function createGameRegistry() {
			const games = /* @__PURE__ */ new Map();
			const order = [];
			const listeners = /* @__PURE__ */ new Set();
			let version = 0;
			let snapshotCache = null;
			const notify = () => {
				version++;
				snapshotCache = null;
				for (const fn of listeners) fn();
			};
			return {
				register(game) {
					if (games.get(game.id) === void 0) order.push(game.id);
					games.set(game.id, game);
					notify();
					return () => {
						if (games.get(game.id) !== game) return;
						games.delete(game.id);
						const at = order.indexOf(game.id);
						if (at !== -1) order.splice(at, 1);
						notify();
					};
				},
				list() {
					if (snapshotCache === null || snapshotCache.length !== games.size) snapshotCache = order.map((id) => games.get(id)).filter((g) => g !== void 0);
					return snapshotCache;
				},
				subscribe(listener) {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				}
			};
		}
		/** React hook helper: subscribe a component to registry snapshots via useSyncExternalStore. */
		function subscribeRegistry(registry, fn) {
			return registry.subscribe(fn);
		}
		/** React hook helper: read the current snapshot (stable reference until next change). */
		function getRegistrySnapshot(registry) {
			return registry.list();
		}
		//#endregion
		//#region src/client/useSessionRunning.ts
		/**
		* React hook: subscribe to the current session's `running` flag via the
		* sessions list snapshot store. Returns `true` while the model is
		* generating a response for the currently selected session.
		*
		* Uses `useSyncExternalStore` directly on `ctx.sessions.list` — the overlay
		* is a `position: fixed` DOM contribution portaled to `document.body`, not
		* a slot registration, so it does not receive the framework's session-scoped
		* hooks and subscribes to the list store itself.
		*
		* @module @huanlin/dsh-plugin-d399/client/useSessionRunning
		*/
		/**
		* @param ctx - client root context (must carry `sessions`).
		* @returns whether the current session's model is generating.
		*/
		function useSessionRunning(ctx) {
			const list = ctx.sessions.list;
			const cacheRef = (0, react.useRef)({
				id: void 0,
				running: false
			});
			const getSnapshot = () => {
				const snap = list.getSnapshot();
				const id = snap.current;
				const running = id !== void 0 ? snap.byId[id]?.running ?? false : false;
				const cache = cacheRef.current;
				if (cache.id === id && cache.running === running) return cache;
				const next = {
					id,
					running
				};
				cacheRef.current = next;
				return next;
			};
			return (0, react.useSyncExternalStore)((cb) => list.subscribe(cb), getSnapshot, () => cacheRef.current).running;
		}
		//#endregion
		//#region \0dsh-css:D:\Projects\deepseek-harness\dsh-d399\src\client\games\webframe\BookmarkPanel.module.css.mjs
		const css$5 = ".dta76uo_wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px;\n  border-top: 1px solid #1e2128;\n  font-family: ui-sans-serif, system-ui, sans-serif;\n}\n\n.dta76uo_sectionTitle {\n  font-size: 12px;\n  font-weight: 700;\n  color: #888;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n\n.dta76uo_form {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n.dta76uo_input {\n  flex: 1;\n  min-width: 80px;\n  padding: 6px 10px;\n  background: #1a1d24;\n  border: 1px solid #2a2d36;\n  border-radius: 6px;\n  color: #e8e8e8;\n  font-size: 12px;\n  font-family: inherit;\n  pointer-events: auto;\n}\n.dta76uo_input:focus {\n  outline: none;\n  border-color: #4a9eff;\n}\n.dta76uo_input::placeholder { color: #555; }\n\n.dta76uo_addBtn {\n  padding: 6px 12px;\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  pointer-events: auto;\n  white-space: nowrap;\n}\n.dta76uo_addBtn:hover:not(:disabled) { background: #3a8eef; }\n.dta76uo_addBtn:disabled { background: #2a2d36; color: #555; cursor: not-allowed; }\n\n.dta76uo_error {\n  font-size: 11px;\n  color: #e74c3c;\n  padding: 2px 4px;\n}\n\n.dta76uo_list {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-height: 120px;\n  overflow-y: auto;\n}\n\n.dta76uo_row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 8px;\n  background: #1a1d24;\n  border-radius: 6px;\n  font-size: 12px;\n}\n\n.dta76uo_rowIcon { font-size: 14px; }\n.dta76uo_rowName { flex: 1; color: #e8e8e8; }\n\n.dta76uo_rowDelete {\n  background: transparent;\n  border: none;\n  color: #666;\n  font-size: 12px;\n  cursor: pointer;\n  padding: 2px 6px;\n  border-radius: 4px;\n  pointer-events: auto;\n}\n.dta76uo_rowDelete:hover { color: #e74c3c; background: #ffffff14; }\n";
		const classMap$5 = {
			"wrap": "dta76uo_wrap",
			"sectionTitle": "dta76uo_sectionTitle",
			"form": "dta76uo_form",
			"input": "dta76uo_input",
			"addBtn": "dta76uo_addBtn",
			"error": "dta76uo_error",
			"list": "dta76uo_list",
			"row": "dta76uo_row",
			"rowIcon": "dta76uo_rowIcon",
			"rowName": "dta76uo_rowName",
			"rowDelete": "dta76uo_rowDelete"
		};
		const tagId$5 = "@huanlin/dsh-plugin-d399/BookmarkPanel.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$5) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@huanlin/dsh-plugin-d399";
			tag.dataset.pluginCss = tagId$5;
			tag.textContent = css$5;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/games/webframe/BookmarkPanel.tsx
		/**
		* BookmarkPanel — the "add custom webpage" UI inside the game menu.
		*
		* Lists existing bookmarks with delete buttons, plus a form to add a new
		* one (name + url). Bookmarks persist to localStorage via BookmarkStore
		* and immediately appear as game entries in the menu.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/webframe/BookmarkPanel
		*/
		/**
		* @param store - the live bookmark store.
		* @param onOpenBookmark - callback to immediately open a just-added bookmark.
		*/
		function BookmarkPanel({ store, onOpenBookmark }) {
			const [name, setName] = (0, react.useState)("");
			const [url, setUrl] = (0, react.useState)("");
			const [error, setError] = (0, react.useState)(null);
			const [bookmarks, setBookmarks] = (0, react.useState)(() => store.list());
			(0, react.useEffect)(() => {
				const update = () => setBookmarks(store.list());
				update();
				return store.subscribe(update);
			}, [store]);
			const handleAdd = () => {
				setError(null);
				try {
					const key = store.add({
						name,
						url
					});
					setName("");
					setUrl("");
					onOpenBookmark(key);
				} catch (e) {
					setError(e instanceof Error ? e.message : String(e));
				}
			};
			const handleRemove = (key) => {
				store.remove(key);
			};
			const handleKeyDown = (e) => {
				if (e.key === "Enter" && name.trim() !== "" && url.trim() !== "") handleAdd();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$5.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$5.sectionTitle,
						children: "🌐 自定义网页"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$5.form,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: classMap$5.input,
								type: "text",
								placeholder: "名称（如：2048）",
								value: name,
								onChange: (e) => setName(e.target.value),
								onKeyDown: handleKeyDown
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: classMap$5.input,
								type: "text",
								placeholder: "网址（如：play2048.co）",
								value: url,
								onChange: (e) => setUrl(e.target.value),
								onKeyDown: handleKeyDown
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$5.addBtn,
								onClick: handleAdd,
								disabled: name.trim() === "" || url.trim() === "",
								children: "+ 添加"
							})
						]
					}),
					error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$5.error,
						children: error
					}),
					bookmarks.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$5.list,
						children: bookmarks.map((b) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$5.row,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: classMap$5.rowIcon,
									children: b.icon ?? "🌐"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: classMap$5.rowName,
									children: b.name
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$5.rowDelete,
									onClick: () => handleRemove(b.key),
									"aria-label": `delete ${b.name}`,
									children: "✕"
								})
							]
						}, b.key))
					})
				]
			});
		}
		//#endregion
		//#region \0dsh-css:D:\Projects\deepseek-harness\dsh-d399\src\client\D399.module.css.mjs
		const css$4 = ".del8w0p_overlay {\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  z-index: 2147483000;\n}\n\n/* ── Teaser ─────────────────────────────────────────── */\n.del8w0p_teaser {\n  position: absolute;\n  right: 16px;\n  bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  background: linear-gradient(135deg, #1a1d24 0%, #2a1d3a 100%);\n  color: #e8e8e8;\n  border: 1px solid #4a3a6a;\n  border-radius: 12px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(74, 158, 255, 0.1);\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  font-size: 13px;\n  pointer-events: auto;\n  animation: d399-slide-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n\n@keyframes d399-slide-in {\n  from { transform: translateY(20px) scale(0.95); opacity: 0; }\n  to   { transform: translateY(0) scale(1); opacity: 1; }\n}\n\n.del8w0p_teaserMsg {\n  white-space: pre-wrap;\n  color: #c9b8e8;\n  font-weight: 500;\n}\n\n.del8w0p_teaserBtn {\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background 0.15s ease, transform 0.1s ease;\n}\n.del8w0p_teaserBtn:hover { background: #3a8eef; }\n.del8w0p_teaserBtn:active { transform: scale(0.95); }\n\n.del8w0p_teaserClose {\n  background: transparent;\n  border: none;\n  color: #666;\n  font-size: 14px;\n  cursor: pointer;\n  padding: 2px 6px;\n  border-radius: 4px;\n  line-height: 1;\n}\n.del8w0p_teaserClose:hover { color: #fff; background: #ffffff14; }\n\n/* ── Menu ───────────────────────────────────────────── */\n.del8w0p_menu {\n  position: absolute;\n  right: 16px;\n  bottom: 16px;\n  width: min(320px, 90vw);\n  max-height: 70vh;\n  display: flex;\n  flex-direction: column;\n  background: #0f1117;\n  color: #e8e8e8;\n  border: 1px solid #2a2d36;\n  border-radius: 14px;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  pointer-events: auto;\n  overflow: hidden;\n  animation: d399-pop 0.2s ease;\n}\n\n@keyframes d399-pop {\n  from { transform: scale(0.9); opacity: 0; }\n  to   { transform: scale(1); opacity: 1; }\n}\n\n.del8w0p_menuHeader {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 14px;\n  border-bottom: 1px solid #1e2128;\n}\n\n.del8w0p_menuTitle {\n  font-size: 15px;\n  font-weight: 700;\n}\n\n.del8w0p_closeBtn {\n  background: transparent;\n  border: none;\n  color: #888;\n  font-size: 16px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n}\n.del8w0p_closeBtn:hover { color: #fff; background: #ffffff14; }\n\n.del8w0p_gameList {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px;\n  overflow-y: auto;\n  flex: 1;\n  min-height: 0;\n}\n\n.del8w0p_empty {\n  color: #666;\n  font-size: 13px;\n  text-align: center;\n  padding: 20px 0;\n}\n\n.del8w0p_gameCard {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  background: #1a1d24;\n  border: 1px solid #2a2d36;\n  border-radius: 10px;\n  color: #e8e8e8;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n  text-align: left;\n}\n.del8w0p_gameCard:hover {\n  background: #232631;\n  border-color: #4a9eff;\n}\n\n.del8w0p_gameIcon {\n  font-size: 20px;\n  line-height: 1;\n}\n\n.del8w0p_gameName {\n  flex: 1;\n}\n\n/* ── Foldable game groups ──────────────────────────────── */\n.del8w0p_foldAll {\n  align-self: flex-end;\n  background: transparent;\n  border: 1px solid #2a2d36;\n  color: #888;\n  font-size: 11px;\n  padding: 3px 10px;\n  border-radius: 6px;\n  cursor: pointer;\n}\n.del8w0p_foldAll:hover { color: #4a9eff; border-color: #4a9eff; }\n\n.del8w0p_foldGroup {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.del8w0p_foldHeader {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 12px;\n  background: #161922;\n  border: 1px solid #2a2d36;\n  border-radius: 10px;\n  color: #e8e8e8;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n  text-align: left;\n}\n.del8w0p_foldHeader:hover { background: #232631; border-color: #4a9eff; }\n.del8w0p_foldHeaderCollapsed { background: #13151c; }\n\n.del8w0p_foldCaret {\n  width: 12px;\n  color: #666;\n  font-size: 11px;\n  flex-shrink: 0;\n}\n\n.del8w0p_foldCount {\n  background: #2a2d36;\n  color: #aaa;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 1px 8px;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n\n.del8w0p_foldBody {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding-left: 16px;\n  border-left: 1px solid #2a2d36;\n  margin-left: 12px;\n}\n\n.del8w0p_gameCardNested {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  background: #1a1d24;\n  border: 1px solid #2a2d36;\n  border-radius: 8px;\n  color: #c8c8c8;\n  font-size: 13px;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n  text-align: left;\n}\n.del8w0p_gameCardNested:hover { background: #232631; border-color: #4a9eff; }\n\n/* ── Game modal ─────────────────────────────────────── */\n.del8w0p_gameModal {\n  position: absolute;\n  right: 16px;\n  bottom: 16px;\n  width: min(480px, 92vw);\n  max-height: 85vh;\n  display: flex;\n  flex-direction: column;\n  background: #0f1117;\n  color: #e8e8e8;\n  border: 1px solid #2a2d36;\n  border-radius: 14px;\n  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7);\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  pointer-events: auto;\n  overflow: hidden;\n  animation: d399-pop 0.2s ease;\n}\n\n.del8w0p_gameHeader {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-bottom: 1px solid #1e2128;\n}\n\n.del8w0p_backBtn {\n  background: transparent;\n  border: none;\n  color: #4a9eff;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-weight: 600;\n}\n.del8w0p_backBtn:hover { background: #ffffff14; }\n\n.del8w0p_gameTitle {\n  flex: 1;\n  font-size: 14px;\n  font-weight: 700;\n  text-align: center;\n}\n\n.del8w0p_gameBody {\n  flex: 1;\n  overflow-y: auto;\n}\n";
		const classMap$4 = {
			"overlay": "del8w0p_overlay",
			"teaser": "del8w0p_teaser",
			"teaserMsg": "del8w0p_teaserMsg",
			"teaserBtn": "del8w0p_teaserBtn",
			"teaserClose": "del8w0p_teaserClose",
			"menu": "del8w0p_menu",
			"menuHeader": "del8w0p_menuHeader",
			"menuTitle": "del8w0p_menuTitle",
			"closeBtn": "del8w0p_closeBtn",
			"gameList": "del8w0p_gameList",
			"empty": "del8w0p_empty",
			"gameCard": "del8w0p_gameCard",
			"gameIcon": "del8w0p_gameIcon",
			"gameName": "del8w0p_gameName",
			"foldAll": "del8w0p_foldAll",
			"foldGroup": "del8w0p_foldGroup",
			"foldHeader": "del8w0p_foldHeader",
			"foldHeaderCollapsed": "del8w0p_foldHeaderCollapsed",
			"foldCaret": "del8w0p_foldCaret",
			"foldCount": "del8w0p_foldCount",
			"foldBody": "del8w0p_foldBody",
			"gameCardNested": "del8w0p_gameCardNested",
			"gameModal": "del8w0p_gameModal",
			"gameHeader": "del8w0p_gameHeader",
			"backBtn": "del8w0p_backBtn",
			"gameTitle": "del8w0p_gameTitle",
			"gameBody": "del8w0p_gameBody"
		};
		const tagId$4 = "@huanlin/dsh-plugin-d399/D399.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$4) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@huanlin/dsh-plugin-d399";
			tag.dataset.pluginCss = tagId$4;
			tag.textContent = css$4;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/D399Overlay.tsx
		/**
		* D399Overlay — the main贪玩蓝鲸 overlay.
		*
		* Three display states:
		*   - `hidden`: nothing rendered.
		*   - `teaser`: model is generating; a small card pops up in the
		*     bottom-right corner with the configured message + button.
		*   - `menu`: the user clicked the teaser button; a game menu opens.
		*   - `playing`: a game is mounted.
		*
		* Lifecycle (per the design contract): the teaser auto-shows on the
		* `running: false→true` edge and auto-hides on `true→false`, UNLESS the
		* user has opened the menu or a game — in that case the overlay stays
		* until the user manually closes it. The next generation cycle re-arms
		* the teaser.
		*
		* @module @huanlin/dsh-plugin-d399/client/D399Overlay
		*/
		/** Subscribe to the game registry snapshot (useSyncExternalStore glue). */
		function useGames(registry) {
			return (0, react.useSyncExternalStore)((cb) => subscribeRegistry(registry, cb), () => getRegistrySnapshot(registry), () => getRegistrySnapshot(registry));
		}
		/** Bucket games into foldable groups (group present + >1 member) and standalone games. */
		function bucketGames(games) {
			const map = /* @__PURE__ */ new Map();
			const standalone = [];
			for (const g of games) {
				if (g.group === void 0) {
					standalone.push(g);
					continue;
				}
				let entry = map.get(g.group.id);
				if (entry === void 0) {
					entry = {
						group: g.group,
						games: []
					};
					map.set(g.group.id, entry);
				}
				entry.games.push(g);
			}
			const groups = [];
			for (const entry of map.values()) if (entry.games.length > 1) groups.push(entry);
			else standalone.push(entry.games[0]);
			return {
				groups,
				standalone
			};
		}
		/**
		* @param ctx - client root context.
		* @param registry - the d399Games service (games list source).
		* @param config - resolved plugin config.
		* @param bookmarkStore - the custom-webpage bookmark store (for the add-UI).
		*/
		function D399Overlay({ ctx, registry, config, bookmarkStore }) {
			const running = useSessionRunning(ctx);
			const games = useGames(registry);
			const [mode, setMode] = (0, react.useState)("hidden");
			/** Whether the user dismissed the teaser this generation cycle. */
			const [dismissedThisCycle, setDismissedThisCycle] = (0, react.useState)(false);
			/** The currently-selected game id (when mode === 'playing'). */
			const [activeGameId, setActiveGameId] = (0, react.useState)(null);
			const { groups, standalone } = (0, react.useMemo)(() => bucketGames(games), [games]);
			/** Collapsed group ids (all groups start collapsed). */
			const [collapsed, setCollapsed] = (0, react.useState)(() => new Set(groups.map((g) => g.group.id)));
			const allCollapsed = groups.length > 0 && groups.every((g) => collapsed.has(g.group.id));
			const toggleGroup = (id) => {
				setCollapsed((prev) => {
					const next = new Set(prev);
					if (next.has(id)) next.delete(id);
					else next.add(id);
					return next;
				});
			};
			const toggleAll = () => {
				setCollapsed(allCollapsed ? /* @__PURE__ */ new Set() : new Set(groups.map((g) => g.group.id)));
			};
			(0, react.useEffect)(() => {
				if (running) {
					if (!dismissedThisCycle && mode === "hidden") setMode("teaser");
				} else {
					setDismissedThisCycle(false);
					setMode((prev) => prev === "teaser" ? "hidden" : prev);
				}
			}, [running]);
			(0, react.useEffect)(() => {
				if (!config.enabled) setMode("hidden");
			}, [config.enabled]);
			if (!config.enabled || mode === "hidden") return null;
			const openMenu = () => {
				setMode("menu");
				setDismissedThisCycle(true);
			};
			const closeAll = () => {
				setMode("hidden");
				setActiveGameId(null);
			};
			const startGame = (id) => {
				setActiveGameId(id);
				setMode("playing");
			};
			const backToMenu = () => {
				setActiveGameId(null);
				setMode("menu");
			};
			const activeGame = activeGameId !== null ? games.find((g) => g.id === activeGameId) : void 0;
			return (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$4.overlay,
				children: [
					mode === "teaser" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$4.teaser,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: classMap$4.teaserMsg,
								children: config.message
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$4.teaserBtn,
								onClick: openMenu,
								children: config.buttonText
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$4.teaserClose,
								onClick: () => {
									setMode("hidden");
									setDismissedThisCycle(true);
								},
								"aria-label": "dismiss",
								children: "✕"
							})
						]
					}),
					mode === "menu" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$4.menu,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: classMap$4.menuHeader,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: classMap$4.menuTitle,
									children: "🎮 贪玩蓝鲸"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$4.closeBtn,
									onClick: closeAll,
									children: "✕"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: classMap$4.gameList,
								children: [
									games.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: classMap$4.empty,
										children: "暂无可用游戏"
									}),
									groups.length > 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: classMap$4.foldAll,
										onClick: toggleAll,
										children: allCollapsed ? "全部展开" : "全部收起"
									}),
									standalone.map((g) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: classMap$4.gameCard,
										onClick: () => startGame(g.id),
										children: [g.icon !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: classMap$4.gameIcon,
											children: g.icon
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: classMap$4.gameName,
											children: g.name
										})]
									}, g.id)),
									groups.map(({ group, games: memberGames }) => {
										const isCollapsed = collapsed.has(group.id);
										return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: classMap$4.foldGroup,
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: `${classMap$4.foldHeader} ${isCollapsed ? classMap$4.foldHeaderCollapsed : ""}`,
												onClick: () => toggleGroup(group.id),
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: classMap$4.foldCaret,
														children: isCollapsed ? "▸" : "▾"
													}),
													group.icon !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: classMap$4.gameIcon,
														children: group.icon
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: classMap$4.gameName,
														children: group.name
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: classMap$4.foldCount,
														children: memberGames.length
													})
												]
											}), !isCollapsed && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												className: classMap$4.foldBody,
												children: memberGames.map((g) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													className: classMap$4.gameCardNested,
													onClick: () => startGame(g.id),
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: classMap$4.gameName,
														children: g.name
													})
												}, g.id))
											})]
										}, group.id);
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BookmarkPanel, {
								store: bookmarkStore,
								onOpenBookmark: (key) => startGame(`webframe:${key}`)
							})
						]
					}),
					mode === "playing" && activeGame !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$4.gameModal,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$4.gameHeader,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$4.backBtn,
									onClick: backToMenu,
									children: "← 菜单"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: classMap$4.gameTitle,
									children: [activeGame.icon !== void 0 ? `${activeGame.icon} ` : "", activeGame.name]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$4.closeBtn,
									onClick: closeAll,
									children: "✕"
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$4.gameBody,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(activeGame.Component, { onClose: backToMenu })
						})]
					})
				]
			}), document.body);
		}
		//#endregion
		//#region src/client/games/wordle/logic.ts
		/** Default: 5 letters, 6 guesses (classic Wordle). */
		const DEFAULT_CONFIG$1 = {
			wordLength: 5,
			maxGuesses: 6
		};
		/**
		* Evaluate a guess against the answer, returning per-letter verdicts.
		* Handles duplicate letters correctly (the classic two-pass algorithm):
		*  1. Mark exact matches (correct), decrementing the answer's letter pool.
		*  2. Mark remaining letters present (if the letter still has pool) or absent.
		* @param guess - uppercase letter string of the configured length.
		* @param answer - uppercase letter string of the configured length.
		* @returns per-letter results.
		*/
		function evaluateGuess(guess, answer) {
			const results = [];
			const pool = /* @__PURE__ */ new Map();
			for (const ch of answer) pool.set(ch, (pool.get(ch) ?? 0) + 1);
			const states = new Array(guess.length).fill("absent");
			for (let i = 0; i < guess.length; i++) {
				const letter = guess[i];
				if (letter === answer[i]) {
					states[i] = "correct";
					pool.set(letter, (pool.get(letter) ?? 0) - 1);
				}
			}
			for (let i = 0; i < guess.length; i++) {
				if (states[i] === "correct") continue;
				const letter = guess[i];
				const remaining = pool.get(letter) ?? 0;
				if (remaining > 0) {
					states[i] = "present";
					pool.set(letter, remaining - 1);
				}
			}
			for (let i = 0; i < guess.length; i++) results.push({
				letter: guess[i],
				state: states[i]
			});
			return results;
		}
		/**
		* Compute the game status after a guess.
		* @param lastGuess - the just-submitted guess.
		* @param answer - the target answer.
		* @param guessCount - total guesses submitted so far (including lastGuess).
		* @param maxGuesses - the guess cap.
		*/
		function computeStatus(lastGuess, answer, guessCount, maxGuesses) {
			if (lastGuess === answer) return "won";
			if (guessCount >= maxGuesses) return "lost";
			return "playing";
		}
		/**
		* Pick a random answer from the word list.
		* @param words - the answer word list.
		* @returns a random word (uppercased).
		*/
		function pickAnswer(words) {
			if (words.length === 0) throw new Error("word list is empty");
			return words[Math.floor(Math.random() * words.length)].toUpperCase();
		}
		/**
		* Validate a guess: must be the right length and all letters.
		* @param guess - raw input.
		* @param wordLength - expected length.
		* @returns the uppercased guess if valid, otherwise null.
		*/
		function validateGuess(guess, wordLength) {
			const upper = guess.toUpperCase().trim();
			if (upper.length !== wordLength) return null;
			if (!/^[A-Z]+$/.test(upper)) return null;
			return upper;
		}
		//#endregion
		//#region src/client/games/wordle/words.ts
		/**
		* Wordle word lists: a small curated set of common 5-letter English words.
		* Split into answers (common everyday words) and accepted guesses (answers
		* + extra valid words). Kept compact for bundle size; expandable later.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/wordle/words
		*/
		/** Words eligible as the hidden answer (curated, common, recognizable). */
		const ANSWER_WORDS = [
			"APPLE",
			"BRAVE",
			"CRANE",
			"DREAM",
			"EAGLE",
			"FLAME",
			"GHOST",
			"HEART",
			"IVORY",
			"JOLLY",
			"KNIFE",
			"LEMON",
			"MAGIC",
			"NIGHT",
			"OCEAN",
			"PIANO",
			"QUEEN",
			"RIVER",
			"STORM",
			"TIGER",
			"UNION",
			"VOICE",
			"WATER",
			"YOUTH",
			"ZEBRA",
			"BLAZE",
			"CLOUD",
			"DANCE",
			"EARTH",
			"FROST",
			"GLOVE",
			"HONEY",
			"JUICE",
			"KARMA",
			"LIGHT",
			"MOUSE",
			"NOVEL",
			"PEARL",
			"QUILT",
			"ROBOT",
			"SHINE",
			"TRUTH",
			"UNITY",
			"VITAL",
			"WHEEL",
			"YIELD",
			"BREAD",
			"CHESS"
		];
		/** All accepted guesses (answers + extra valid 5-letter words). */
		const ACCEPTED_WORDS = [
			...ANSWER_WORDS,
			"ABACK",
			"ABASE",
			"ABOUT",
			"ABOVE",
			"ACTOR",
			"ADMIT",
			"AFTER",
			"AGAIN",
			"AGENT",
			"AGREE",
			"ALERT",
			"ALIEN",
			"ALIVE",
			"ALLOW",
			"ALONE",
			"ALONG",
			"AMONG",
			"ANGER",
			"ANGLE",
			"APART",
			"ARENA",
			"ARGUE",
			"ARISE",
			"ASIDE",
			"ASSET",
			"AVOID",
			"AWAKE",
			"AWARD",
			"AWARE",
			"BADGE",
			"BAKER",
			"BASIC",
			"BEACH",
			"BEAST",
			"BEGIN",
			"BEING",
			"BELIE",
			"BENCH",
			"BIRTH",
			"BLACK",
			"BLAME",
			"BLIND",
			"BLOCK",
			"BLOOD",
			"BOARD",
			"BOOST",
			"BOOTH",
			"BOUND",
			"BRAIN",
			"BRAND",
			"BRASS",
			"BRAVE",
			"BREAD",
			"BREAK",
			"BRICK",
			"BRIEF",
			"BRING",
			"BROAD",
			"BROWN",
			"BUILD",
			"BUILT",
			"BUYER",
			"CABLE",
			"CARRY",
			"CATCH",
			"CHAIN",
			"CHAIR",
			"CHARM",
			"CHART",
			"CHASE",
			"CHEAP",
			"CHECK",
			"CHESS",
			"CHIEF",
			"CHILD",
			"CHINA",
			"CHOSE",
			"CIVIL",
			"CLAIM",
			"CLASS",
			"CLEAN",
			"CLEAR",
			"CLICK",
			"CLOCK",
			"CLOSE",
			"CLOTH",
			"CLOUD",
			"COACH",
			"COAST",
			"COULD",
			"COUNT",
			"COURT",
			"COVER",
			"CRAFT",
			"CRASH",
			"CRAZY",
			"CREAM",
			"CRIME",
			"CROSS",
			"CROWD",
			"CROWN",
			"CRUDE",
			"CURVE",
			"CYCLE",
			"DAILY",
			"DANCE",
			"DEATH",
			"DELAY",
			"DEPTH",
			"DOUBT",
			"DOZEN",
			"DRAFT",
			"DRAMA",
			"DRAWN",
			"DRESS",
			"DRILL",
			"DRINK",
			"DRIVE",
			"DROVE",
			"EAGER",
			"EARLY",
			"EARTH",
			"EIGHT",
			"ELITE",
			"EMPTY",
			"ENEMY",
			"ENJOY",
			"ENTER",
			"ENTRY",
			"EQUAL",
			"ERROR",
			"EVENT",
			"EVERY",
			"EXIST",
			"EXTRA",
			"FAITH",
			"FALSE",
			"FAULT",
			"FIBER",
			"FIELD",
			"FIFTH",
			"FIFTY",
			"FIGHT",
			"FINAL",
			"FIRST",
			"FIXED",
			"FLASH",
			"FLEET",
			"FLOOR",
			"FLUID",
			"FOCUS",
			"FORCE",
			"FORTH",
			"FORTY",
			"FORUM",
			"FOUND",
			"FRAME",
			"FRANK",
			"FRAUD",
			"FRESH",
			"FRONT",
			"FROST",
			"FRUIT",
			"FULLY",
			"FUNNY",
			"GIANT",
			"GIVEN",
			"GLASS",
			"GLOBE",
			"GOING",
			"GRACE",
			"GRADE",
			"GRAND",
			"GRANT",
			"GRASS",
			"GREAT",
			"GREEN",
			"GROSS",
			"GROUP",
			"GROWN",
			"GUARD",
			"GUESS",
			"GUEST",
			"GUIDE",
			"HAPPY",
			"HARSH",
			"HEART",
			"HEAVY",
			"HENCE",
			"HENRY",
			"HORSE",
			"HOTEL",
			"HOUSE",
			"HUMAN",
			"IDEAL",
			"IMAGE",
			"INDEX",
			"INNER",
			"INPUT",
			"ISSUE",
			"JAPAN",
			"JIMMY",
			"JOINT",
			"JONES",
			"JUDGE",
			"KNOWN",
			"LABEL",
			"LARGE",
			"LASER",
			"LATER",
			"LAUGH",
			"LAYER",
			"LEARN",
			"LEASE",
			"LEAST",
			"LEAVE",
			"LEGAL",
			"LEVEL",
			"LEWIS",
			"LIGHT",
			"LIMIT",
			"LINKS",
			"LIVES",
			"LOCAL",
			"LOGIC",
			"LOOSE",
			"LOWER",
			"LOYAL",
			"LUCKY",
			"LUNCH",
			"LYING",
			"MAGIC",
			"MAJOR",
			"MAKER",
			"MARCH",
			"MARIA",
			"MATCH",
			"MAYBE",
			"MAYOR",
			"MEANT",
			"MEDIA",
			"METAL",
			"MIGHT",
			"MINOR",
			"MINUS",
			"MIXED",
			"MODEL",
			"MONEY",
			"MONTH",
			"MORAL",
			"MOTOR",
			"MOUNT",
			"MOUSE",
			"MOUTH",
			"MOVIE",
			"MUSIC",
			"NEEDS",
			"NEVER",
			"NEWLY",
			"NIGHT",
			"NOISE",
			"NORTH",
			"NOTED",
			"NOVEL",
			"NURSE",
			"OCCUR",
			"OCEAN",
			"OFFER",
			"OFTEN",
			"ORDER",
			"OTHER",
			"OUGHT",
			"PAINT",
			"PANEL",
			"PAPER",
			"PARTY",
			"PEACE",
			"PETER",
			"PHASE",
			"PHONE",
			"PHOTO",
			"PIANO",
			"PIECE",
			"PILOT",
			"PITCH",
			"PLACE",
			"PLAIN",
			"PLANE",
			"PLANT",
			"PLATE",
			"POINT",
			"POUND",
			"POWER",
			"PRESS",
			"PRICE",
			"PRIDE",
			"PRIME",
			"PRINT",
			"PRIOR",
			"PRIZE",
			"PROOF",
			"PROUD",
			"PROVE",
			"QUEEN",
			"QUEST",
			"QUICK",
			"QUIET",
			"QUITE",
			"RADIO",
			"RAISE",
			"RANGE",
			"RAPID",
			"RATIO",
			"REACH",
			"READY",
			"REFER",
			"RIGHT",
			"RIVAL",
			"RIVER",
			"ROBIN",
			"ROGER",
			"ROMAN",
			"ROUGH",
			"ROUND",
			"ROUTE",
			"ROYAL",
			"RURAL",
			"SCALE",
			"SCENE",
			"SCOPE",
			"SCORE",
			"SENSE",
			"SERVE",
			"SEVEN",
			"SHALL",
			"SHAPE",
			"SHARE",
			"SHARP",
			"SHEET",
			"SHELF",
			"SHELL",
			"SHIFT",
			"SHINE",
			"SHIRT",
			"SHOCK",
			"SHOOT",
			"SHORT",
			"SHOWN",
			"SIGHT",
			"SINCE",
			"SIXTH",
			"SIXTY",
			"SIZED",
			"SKILL",
			"SLEEP",
			"SLIDE",
			"SMALL",
			"SMART",
			"SMILE",
			"SMITH",
			"SMOKE",
			"SOLID",
			"SOLVE",
			"SORRY",
			"SOUND",
			"SOUTH",
			"SPACE",
			"SPARE",
			"SPEAK",
			"SPEED",
			"SPEND",
			"SPENT",
			"SPLIT",
			"SPOKE",
			"SPORT",
			"STAFF",
			"STAGE",
			"STAKE",
			"STAND",
			"START",
			"STATE",
			"STEAM",
			"STEEL",
			"STICK",
			"STILL",
			"STOCK",
			"STONE",
			"STOOD",
			"STORE",
			"STORM",
			"STORY",
			"STRIP",
			"STUCK",
			"STUDY",
			"STUFF",
			"STYLE",
			"SUGAR",
			"SUITE",
			"SUPER",
			"SWEET",
			"TABLE",
			"TAKEN",
			"TASTE",
			"TAXES",
			"TEACH",
			"TEETH",
			"TERRY",
			"TEXAS",
			"THANK",
			"THEFT",
			"THEIR",
			"THEME",
			"THERE",
			"THESE",
			"THICK",
			"THING",
			"THINK",
			"THIRD",
			"THOSE",
			"THREE",
			"THREW",
			"THROW",
			"TIGER",
			"TIGHT",
			"TIMER",
			"TIRED",
			"TITLE",
			"TODAY",
			"TOPIC",
			"TOTAL",
			"TOUCH",
			"TOUGH",
			"TOWER",
			"TRACK",
			"TRADE",
			"TRAIN",
			"TREAT",
			"TREND",
			"TRIAL",
			"TRIED",
			"TRIES",
			"TRUCK",
			"TRULY",
			"TRUST",
			"TRUTH",
			"TWICE",
			"UNDER",
			"UNDUE",
			"UNION",
			"UNITY",
			"UNTIL",
			"UPPER",
			"UPSET",
			"URBAN",
			"USAGE",
			"USUAL",
			"VALID",
			"VALUE",
			"VIDEO",
			"VIRUS",
			"VISIT",
			"VITAL",
			"VOICE",
			"WASTE",
			"WATCH",
			"WATER",
			"WHEEL",
			"WHERE",
			"WHICH",
			"WHILE",
			"WHITE",
			"WHOLE",
			"WHOSE",
			"WOMAN",
			"WOMEN",
			"WORLD",
			"WORRY",
			"WORSE",
			"WORST",
			"WORTH",
			"WOULD",
			"WOUND",
			"WRITE",
			"WRONG",
			"WROTE",
			"YIELD",
			"YOUNG",
			"YOUTH"
		];
		//#endregion
		//#region \0dsh-css:D:\Projects\deepseek-harness\dsh-d399\src\client\games\wordle\Wordle.module.css.mjs
		const css$3 = ".dr4kjnr_wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  background: #0f1117;\n  color: #e8e8e8;\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  user-select: none;\n}\n\n.dr4kjnr_header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.dr4kjnr_title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: 2px;\n}\n\n.dr4kjnr_closeBtn {\n  background: transparent;\n  border: none;\n  color: #888;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n}\n.dr4kjnr_closeBtn:hover { color: #fff; background: #ffffff14; }\n\n.dr4kjnr_grid {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  align-items: center;\n}\n\n.dr4kjnr_row {\n  display: flex;\n  gap: 6px;\n}\n\n.dr4kjnr_cell {\n  width: 38px;\n  height: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  font-weight: 700;\n  text-transform: uppercase;\n  border: 2px solid #2a2d36;\n  border-radius: 4px;\n  background: #1a1d24;\n  color: #e8e8e8;\n}\n\n.dr4kjnr_empty { /* default cell look */ }\n.dr4kjnr_correct { background: #538d4e; border-color: #538d4e; color: #fff; }\n.dr4kjnr_present { background: #b59f3b; border-color: #b59f3b; color: #fff; }\n.dr4kjnr_absent  { background: #3a3d44; border-color: #3a3d44; color: #888; }\n\n.dr4kjnr_shake {\n  animation: d399-shake 0.4s ease;\n}\n@keyframes d399-shake {\n  0%, 100% { transform: translateX(0); }\n  25% { transform: translateX(-6px); }\n  75% { transform: translateX(6px); }\n}\n\n.dr4kjnr_footer {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.dr4kjnr_resultText {\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.dr4kjnr_actionBtn {\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  padding: 6px 14px;\n  border-radius: 6px;\n  font-size: 13px;\n  cursor: pointer;\n  font-weight: 600;\n}\n.dr4kjnr_actionBtn:hover { background: #3a8eef; }\n\n.dr4kjnr_keyboard {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  align-items: center;\n  margin-top: 4px;\n}\n\n.dr4kjnr_kbRow {\n  display: flex;\n  gap: 5px;\n}\n\n.dr4kjnr_key {\n  min-width: 28px;\n  height: 40px;\n  padding: 0 6px;\n  background: #2a2d36;\n  color: #e8e8e8;\n  border: none;\n  border-radius: 5px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.dr4kjnr_key:hover { background: #3a3d46; }\n.dr4kjnr_keyAction { min-width: 48px; font-size: 11px; }\n\n.dr4kjnr_key.dr4kjnr_correct { background: #538d4e; color: #fff; }\n.dr4kjnr_key.dr4kjnr_present { background: #b59f3b; color: #fff; }\n.dr4kjnr_key.dr4kjnr_absent  { background: #1a1d24; color: #666; }\n";
		const classMap$3 = {
			"wrap": "dr4kjnr_wrap",
			"header": "dr4kjnr_header",
			"title": "dr4kjnr_title",
			"closeBtn": "dr4kjnr_closeBtn",
			"grid": "dr4kjnr_grid",
			"row": "dr4kjnr_row",
			"cell": "dr4kjnr_cell",
			"empty": "dr4kjnr_empty",
			"correct": "dr4kjnr_correct",
			"present": "dr4kjnr_present",
			"absent": "dr4kjnr_absent",
			"shake": "dr4kjnr_shake",
			"footer": "dr4kjnr_footer",
			"resultText": "dr4kjnr_resultText",
			"actionBtn": "dr4kjnr_actionBtn",
			"keyboard": "dr4kjnr_keyboard",
			"kbRow": "dr4kjnr_kbRow",
			"key": "dr4kjnr_key",
			"keyAction": "dr4kjnr_keyAction"
		};
		const tagId$3 = "@huanlin/dsh-plugin-d399/Wordle.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@huanlin/dsh-plugin-d399";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/games/wordle/Wordle.tsx
		/**
		* Wordle game component. The player guesses a 5-letter word in 6 tries;
		* each guess gets per-letter feedback (correct/present/absent). Keyboard
		* input + on-screen keyboard both supported.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/wordle/Wordle
		*/
		/** On-screen keyboard layout. */
		const KB_ROWS = [
			[
				"Q",
				"W",
				"E",
				"R",
				"T",
				"Y",
				"U",
				"I",
				"O",
				"P"
			],
			[
				"A",
				"S",
				"D",
				"F",
				"G",
				"H",
				"J",
				"K",
				"L"
			],
			[
				"ENTER",
				"Z",
				"X",
				"C",
				"V",
				"B",
				"N",
				"M",
				"BACK"
			]
		];
		/** Merge letter states across all guesses for keyboard coloring. */
		function keyStates(rows) {
			const out = {};
			const rank = {
				absent: 0,
				present: 1,
				correct: 2
			};
			for (const row of rows) {
				if (row.results === null) continue;
				for (const r of row.results) {
					const cur = out[r.letter];
					if (cur === void 0 || rank[r.state] > rank[cur]) out[r.letter] = r.state;
				}
			}
			return out;
		}
		/**
		* @param onClose - close the game modal.
		*/
		function Wordle({ onClose }) {
			const { wordLength, maxGuesses } = DEFAULT_CONFIG$1;
			const [answer, setAnswer] = (0, react.useState)(() => pickAnswer([...ANSWER_WORDS]));
			const [rows, setRows] = (0, react.useState)(() => Array.from({ length: maxGuesses }, () => ({
				guess: "",
				results: null
			})));
			const [current, setCurrent] = (0, react.useState)("");
			const [activeRow, setActiveRow] = (0, react.useState)(0);
			const [status, setStatus] = (0, react.useState)("playing");
			const [shake, setShake] = (0, react.useState)(false);
			const keys = (0, react.useMemo)(() => keyStates(rows), [rows]);
			const submit = (0, react.useCallback)((guess) => {
				const valid = validateGuess(guess, wordLength);
				if (valid === null) {
					setShake(true);
					window.setTimeout(() => setShake(false), 400);
					return;
				}
				if (!ACCEPTED_WORDS.includes(valid)) {
					setShake(true);
					window.setTimeout(() => setShake(false), 400);
					return;
				}
				const results = evaluateGuess(valid, answer);
				setRows((prev) => {
					const next = [...prev];
					next[activeRow] = {
						guess: valid,
						results
					};
					return next;
				});
				const nextStatus = computeStatus(valid, answer, activeRow + 1, maxGuesses);
				setStatus(nextStatus);
				setCurrent("");
				setActiveRow((r) => r + 1);
			}, [
				activeRow,
				answer,
				maxGuesses,
				wordLength
			]);
			const onKey = (0, react.useCallback)((key) => {
				if (status !== "playing") return;
				if (key === "ENTER") {
					if (current.length === wordLength) submit(current);
					return;
				}
				if (key === "BACK") {
					setCurrent((c) => c.slice(0, -1));
					return;
				}
				if (current.length < wordLength && /^[A-Z]$/.test(key)) setCurrent((c) => c + key);
			}, [
				current,
				status,
				submit,
				wordLength
			]);
			(0, react.useEffect)(() => {
				const handler = (e) => {
					if (e.key === "Enter") {
						onKey("ENTER");
						return;
					}
					if (e.key === "Backspace") {
						onKey("BACK");
						return;
					}
					const up = e.key.toUpperCase();
					if (/^[A-Z]$/.test(up)) onKey(up);
				};
				window.addEventListener("keydown", handler);
				return () => window.removeEventListener("keydown", handler);
			}, [onKey]);
			const restart = (0, react.useCallback)(() => {
				setAnswer(pickAnswer([...ANSWER_WORDS]));
				setRows(Array.from({ length: maxGuesses }, () => ({
					guess: "",
					results: null
				})));
				setCurrent("");
				setActiveRow(0);
				setStatus("playing");
			}, [maxGuesses]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$3.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$3.header,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: classMap$3.title,
							children: "Wordle"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$3.closeBtn,
							onClick: onClose,
							"aria-label": "close",
							children: "✕"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$3.grid,
						children: rows.map((row, ri) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: `${classMap$3.row} ${ri === activeRow && shake ? classMap$3.shake : ""}`,
							children: Array.from({ length: wordLength }).map((_, ci) => {
								const letter = ri === activeRow ? current[ci] ?? "" : row.guess[ci] ?? "";
								const state = (row.results?.[ci])?.state ?? "empty";
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: `${classMap$3.cell} ${classMap$3[state]}`,
									children: letter
								}, ci);
							})
						}, ri))
					}),
					status !== "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$3.footer,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: classMap$3.resultText,
							children: status === "won" ? "🎉 猜对了！" : `答案: ${answer}`
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$3.actionBtn,
							onClick: restart,
							children: "再来一局"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$3.keyboard,
						children: KB_ROWS.map((rrow, ri) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$3.kbRow,
							children: rrow.map((key) => {
								const isAction = key === "ENTER" || key === "BACK";
								const state = keys[key];
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `${classMap$3.key} ${isAction ? classMap$3.keyAction : ""} ${state ? classMap$3[state] : ""}`,
									onClick: () => onKey(key),
									children: key === "BACK" ? "⌫" : key
								}, key);
							})
						}, ri))
					})
				]
			});
		}
		/** Create an empty grid. */
		function emptyBoard(size = 8) {
			return Array.from({ length: size }, () => new Array(size).fill(0));
		}
		/** Random integer in [1, max]. */
		function randColor(max = 6) {
			return 1 + Math.floor(Math.random() * max);
		}
		/**
		* Generate a fresh board with no pre-existing matches.
		* @param size - grid edge length.
		*/
		function generateBoard(size = 8) {
			const board = emptyBoard(size);
			for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
				let color;
				let tries = 0;
				do {
					color = randColor();
					tries++;
				} while (tries < 20 && wouldMatchHere(board, r, c, color));
				board[r][c] = color;
			}
			return board;
		}
		/** Check if placing `color` at (r,c) would form an immediate 3-in-a-row. */
		function wouldMatchHere(board, r, c, color) {
			if (c >= 2 && board[r][c - 1] === color && board[r][c - 2] === color) return true;
			if (r >= 2 && board[r - 1][c] === color && board[r - 2][c] === color) return true;
			return false;
		}
		/** Deep-copy a board. */
		function cloneBoard(board) {
			return board.map((row) => [...row]);
		}
		/** Check that (r,c) is inside the grid. */
		function inBounds(r, c, size = 8) {
			return r >= 0 && r < size && c >= 0 && c < size;
		}
		/** Check two cells are orthogonally adjacent. */
		function areAdjacent(r1, c1, r2, c2) {
			const dr = Math.abs(r1 - r2);
			const dc = Math.abs(c1 - c2);
			return dr === 1 && dc === 0 || dr === 0 && dc === 1;
		}
		/** Offset of each direction for computing the swap partner. */
		const DIR_DELTA = {
			up: [-1, 0],
			down: [1, 0],
			left: [0, -1],
			right: [0, 1]
		};
		/**
		* Find all cells that are part of a horizontal or vertical run of 3+.
		* @returns a set of "r,c" strings.
		*/
		function findMatches(board, size = 8) {
			const matched = /* @__PURE__ */ new Set();
			for (let r = 0; r < size; r++) {
				let runStart = 0;
				for (let c = 1; c <= size; c++) if (!(c < size && board[r][c] !== 0 && board[r][c] === board[r][runStart])) {
					if (c - runStart >= 3) for (let k = runStart; k < c; k++) matched.add(`${r},${k}`);
					runStart = c;
				}
			}
			for (let c = 0; c < size; c++) {
				let runStart = 0;
				for (let r = 1; r <= size; r++) if (!(r < size && board[r][c] !== 0 && board[r][c] === board[runStart][c])) {
					if (r - runStart >= 3) for (let k = runStart; k < r; k++) matched.add(`${k},${c}`);
					runStart = r;
				}
			}
			return matched;
		}
		/**
		* Clear matched cells (set to 0).
		* @returns the count of cleared tiles.
		*/
		function clearMatches(board, matched) {
			let count = 0;
			for (const key of matched) {
				const parts = key.split(",");
				const r = Number(parts[0]);
				const c = Number(parts[1]);
				if (Number.isNaN(r) || Number.isNaN(c)) continue;
				if (board[r]?.[c] !== void 0 && board[r][c] !== 0) {
					board[r][c] = 0;
					count++;
				}
			}
			return count;
		}
		/**
		* Apply gravity: non-zero tiles fall down into zero gaps; new random tiles
		* spawn at the top to refill.
		* @returns the board (mutated in place).
		*/
		function applyGravity(board, size = 8) {
			for (let c = 0; c < size; c++) {
				let writeRow = size - 1;
				for (let r = size - 1; r >= 0; r--) if (board[r][c] !== 0) {
					if (writeRow !== r) {
						board[writeRow][c] = board[r][c];
						board[r][c] = 0;
					}
					writeRow--;
				}
				for (let r = writeRow; r >= 0; r--) board[r][c] = randColor();
			}
			return board;
		}
		/**
		* Resolve all cascades: repeatedly clear matches and apply gravity until
		* the board stabilizes.
		* @returns total tiles cleared across all cascade steps.
		*/
		function resolveCascades(board, size = 8) {
			let totalCleared = 0;
			for (let step = 0; step < 64; step++) {
				const matched = findMatches(board, size);
				if (matched.size === 0) break;
				totalCleared += clearMatches(board, matched);
				applyGravity(board, size);
			}
			return totalCleared;
		}
		/**
		* Attempt a swap of (r,c) with its neighbor in the given direction. If the
		* swap produces matches, resolve cascades and return the result; otherwise
		* revert the swap.
		*/
		function trySwap(board, r, c, dir, size = 8) {
			if (!inBounds(r, c, size)) return {
				matched: false,
				board,
				cleared: 0
			};
			const [dr, dc] = DIR_DELTA[dir];
			const r2 = r + dr;
			const c2 = c + dc;
			if (!inBounds(r2, c2, size)) return {
				matched: false,
				board,
				cleared: 0
			};
			const next = cloneBoard(board);
			const tmp = next[r][c];
			next[r][c] = next[r2][c2];
			next[r2][c2] = tmp;
			const matched = findMatches(next, size);
			if (matched.size === 0) return {
				matched: false,
				board,
				cleared: 0
			};
			clearMatches(next, matched);
			applyGravity(next, size);
			return {
				matched: true,
				board: next,
				cleared: matched.size + resolveCascades(next, size)
			};
		}
		/** Tile color palette (index 0 = empty, 1..6 = colors). */
		const TILE_COLORS = [
			"transparent",
			"#e74c3c",
			"#3498db",
			"#2ecc71",
			"#f39c12",
			"#9b59b6",
			"#1abc9c"
		];
		//#endregion
		//#region \0dsh-css:D:\Projects\deepseek-harness\dsh-d399\src\client\games\match3\Match3.module.css.mjs
		const css$2 = ".dee5ezd_wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  background: #0f1117;\n  color: #e8e8e8;\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  user-select: none;\n}\n\n.dee5ezd_header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.dee5ezd_title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  flex: 1;\n}\n\n.dee5ezd_stats {\n  display: flex;\n  gap: 12px;\n  font-size: 13px;\n  color: #aaa;\n}\n.dee5ezd_stats b { color: #4a9eff; }\n\n.dee5ezd_closeBtn {\n  background: transparent;\n  border: none;\n  color: #888;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n}\n.dee5ezd_closeBtn:hover { color: #fff; background: #ffffff14; }\n\n.dee5ezd_grid {\n  display: grid;\n  grid-template-columns: repeat(var(--match3-size, 8), 1fr);\n  grid-template-rows: repeat(var(--match3-size, 8), 1fr);\n  gap: 4px;\n  width: min(320px, 70vw);\n  aspect-ratio: 1;\n  margin: 0 auto;\n  background: #1a1d24;\n  padding: 6px;\n  border-radius: 8px;\n  pointer-events: auto;\n}\n\n.dee5ezd_tile {\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  pointer-events: auto;\n  transition: transform 0.1s ease, box-shadow 0.1s ease;\n  padding: 0;\n  min-width: 0;\n  min-height: 0;\n}\n.dee5ezd_tile:hover { transform: scale(0.95); }\n.dee5ezd_tile:active { transform: scale(0.88); }\n\n.dee5ezd_selected {\n  transform: scale(0.92);\n  box-shadow: 0 0 0 3px #fff, 0 0 0 5px #4a9eff;\n}\n\n.dee5ezd_footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.dee5ezd_hint {\n  font-size: 12px;\n  color: #777;\n}\n\n.dee5ezd_actionBtn {\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  padding: 6px 14px;\n  border-radius: 6px;\n  font-size: 13px;\n  cursor: pointer;\n  font-weight: 600;\n}\n.dee5ezd_actionBtn:hover { background: #3a8eef; }\n";
		const classMap$2 = {
			"wrap": "dee5ezd_wrap",
			"header": "dee5ezd_header",
			"title": "dee5ezd_title",
			"stats": "dee5ezd_stats",
			"closeBtn": "dee5ezd_closeBtn",
			"grid": "dee5ezd_grid",
			"tile": "dee5ezd_tile",
			"selected": "dee5ezd_selected",
			"footer": "dee5ezd_footer",
			"hint": "dee5ezd_hint",
			"actionBtn": "dee5ezd_actionBtn"
		};
		const tagId$2 = "@huanlin/dsh-plugin-d399/Match3.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@huanlin/dsh-plugin-d399";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/games/match3/Match3.tsx
		/**
		* 消消乐 (Match-3) game component. 8×8 grid of colored tiles. Click one
		* tile then click an adjacent tile to swap; 3+ in a row/column clears them
		* and tiles fall down. Cascades chain automatically. Score = total cleared.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/match3/Match3
		*/
		/**
		* @param onClose - close the game modal.
		*/
		function Match3({ onClose }) {
			const [board, setBoard] = (0, react.useState)(() => generateBoard());
			const [score, setScore] = (0, react.useState)(0);
			const [moves, setMoves] = (0, react.useState)(0);
			const [selected, setSelected] = (0, react.useState)(null);
			const handleCellClick = (0, react.useCallback)((r, c) => {
				console.log("[dsh-d399] match3 click", r, c, "selected=", selected);
				if (selected === null) {
					setSelected({
						r,
						c
					});
					return;
				}
				if (selected.r === r && selected.c === c) {
					setSelected(null);
					return;
				}
				if (!areAdjacent(selected.r, selected.c, r, c)) {
					setSelected({
						r,
						c
					});
					return;
				}
				let dir;
				if (r === selected.r) dir = c > selected.c ? "right" : "left";
				else dir = r > selected.r ? "down" : "up";
				const result = trySwap(board, selected.r, selected.c, dir);
				setSelected(null);
				if (result.matched) {
					setBoard(result.board);
					setScore((s) => s + result.cleared);
					setMoves((m) => m + 1);
				}
			}, [board, selected]);
			const restart = (0, react.useCallback)(() => {
				setBoard(generateBoard());
				setScore(0);
				setMoves(0);
				setSelected(null);
			}, []);
			const tiles = (0, react.useMemo)(() => {
				const out = [];
				for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
					const color = board[r][c];
					if (color !== 0) out.push({
						r,
						c,
						color
					});
				}
				return out;
			}, [board]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$2.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$2.header,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
								className: classMap$2.title,
								children: "消消乐"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: classMap$2.stats,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$2.closeBtn,
								onClick: onClose,
								"aria-label": "close",
								children: "✕"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$2.grid,
						style: { "--match3-size": String(8) },
						children: tiles.map(({ r, c, color }) => {
							const isSelected = selected !== null && selected.r === r && selected.c === c;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$2.tile} ${isSelected ? classMap$2.selected : ""}`,
								style: {
									gridRow: `${r + 1}`,
									gridColumn: `${c + 1}`,
									background: TILE_COLORS[color]
								},
								onClick: () => handleCellClick(r, c),
								"aria-label": `tile ${r},${c}`
							}, `${r},${c}`);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$2.footer,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: classMap$2.hint,
							children: "点选相邻方块交换 · 三个同色消除"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$2.actionBtn,
							onClick: restart,
							children: "重开"
						})]
					})
				]
			});
		}
		//#endregion
		//#region \0dsh-css:D:\Projects\deepseek-harness\dsh-d399\src\client\games\mini\mini.module.css.mjs
		const css$1 = "/* Shared CSS module for all mini-game engines. Each engine composes a small\n   set of utility classes rather than defining its own stylesheet — keeps the\n   bundle lean across 100+ games. */\n.dyyzh95_wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 14px;\n  background: #0f1117;\n  color: #e8e8e8;\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  user-select: none;\n}\n\n.dyyzh95_header {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.dyyzh95_title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  flex: 1;\n}\n\n.dyyzh95_stats {\n  display: flex;\n  gap: 12px;\n  font-size: 12px;\n  color: #aaa;\n  flex-wrap: wrap;\n}\n.dyyzh95_stats b { color: #4a9eff; }\n\n.dyyzh95_closeBtn {\n  background: transparent;\n  border: none;\n  color: #888;\n  font-size: 16px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n}\n.dyyzh95_closeBtn:hover { color: #fff; background: #ffffff14; }\n\n.dyyzh95_btn {\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  padding: 8px 14px;\n  border-radius: 6px;\n  font-size: 13px;\n  cursor: pointer;\n  font-weight: 600;\n  pointer-events: auto;\n}\n.dyyzh95_btn:hover { background: #3a8eef; }\n.dyyzh95_btn:active { transform: scale(0.96); }\n.dyyzh95_btn.dyyzh95_secondary { background: #2a2d36; }\n.dyyzh95_btn.dyyzh95_secondary:hover { background: #3a3d46; }\n.dyyzh95_btn.dyyzh95_danger { background: #e74c3c; }\n.dyyzh95_btn.dyyzh95_danger:hover { background: #c0392b; }\n.dyyzh95_btn.dyyzh95_success { background: #2ecc71; }\n.dyyzh95_btn.dyyzh95_success:hover { background: #27ae60; }\n.dyyzh95_btn.dyyzh95_warn { background: #f39c12; }\n.dyyzh95_btn.dyyzh95_warn:hover { background: #d68910; }\n\n.dyyzh95_center { text-align: center; }\n.dyyzh95_hint { font-size: 11px; color: #777; text-align: center; }\n.dyyzh95_big { font-size: 24px; font-weight: 800; text-align: center; }\n.dyyzh95_huge { font-size: 40px; font-weight: 800; text-align: center; line-height: 1.1; }\n.dyyzh95_tag { display: inline-block; padding: 2px 8px; background: #2a2d36; border-radius: 10px; font-size: 11px; color: #aaa; }\n\n.dyyzh95_row { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; }\n.dyyzh95_col { display: flex; flex-direction: column; gap: 6px; align-items: center; }\n\n.dyyzh95_input {\n  padding: 6px 10px;\n  background: #1a1d24;\n  border: 1px solid #2a2d36;\n  border-radius: 6px;\n  color: #e8e8e8;\n  font-size: 13px;\n  font-family: inherit;\n  min-width: 80px;\n  pointer-events: auto;\n}\n.dyyzh95_input:focus { outline: none; border-color: #4a9eff; }\n.dyyzh95_input::placeholder { color: #555; }\n\n.dyyzh95_grid {\n  display: grid;\n  gap: 4px;\n  width: min(320px, 80vw);\n  margin: 0 auto;\n  background: #1a1d24;\n  padding: 6px;\n  border-radius: 8px;\n}\n\n.dyyzh95_cell {\n  background: #2a2d36;\n  border: 1px solid #1a1d24;\n  border-radius: 4px;\n  aspect-ratio: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 16px;\n  font-weight: 700;\n  color: #e8e8e8;\n  padding: 0;\n  pointer-events: auto;\n  transition: background 0.1s ease, transform 0.05s ease;\n}\n.dyyzh95_cell:hover { background: #3a3d46; }\n.dyyzh95_cell:active { transform: scale(0.92); }\n.dyyzh95_cell.dyyzh95_on { background: #4a9eff; color: #fff; }\n.dyyzh95_cell.dyyzh95_off { background: #1a1d24; }\n.dyyzh95_cell.dyyzh95_x { color: #e74c3c; }\n.dyyzh95_cell.dyyzh95_o { color: #2ecc71; }\n.dyyzh95_cell.dyyzh95_win { background: #2ecc71; color: #fff; }\n.dyyzh95_cell.dyyzh95_flag { background: #f39c12; color: #fff; }\n.dyyzh95_cell.dyyzh95_mine { background: #e74c3c; color: #fff; }\n.dyyzh95_cell.dyyzh95_empty { background: #1a1d24; cursor: default; }\n.dyyzh95_cell.dyyzh95_empty:hover { background: #1a1d24; }\n\n.dyyzh95_footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.dyyzh95_result {\n  text-align: center;\n  padding: 8px 12px;\n  background: #1a1d24;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.dyyzh95_banner {\n  text-align: center;\n  padding: 14px;\n  border-radius: 8px;\n  font-size: 16px;\n  font-weight: 700;\n}\n.dyyzh95_banner.dyyzh95_win { background: #1a3a1a; color: #2ecc71; }\n.dyyzh95_banner.dyyzh95_lose { background: #3a1a1a; color: #e74c3c; }\n.dyyzh95_banner.dyyzh95_info { background: #1a2433; color: #4a9eff; }\n\n.dyyzh95_canvasWrap {\n  display: flex;\n  justify-content: center;\n}\n\n.dyyzh95_canvas {\n  width: min(320px, 80vw);\n  aspect-ratio: 1;\n  background: #1a1d24;\n  border: 1px solid #2a2d36;\n  border-radius: 6px;\n  display: block;\n  pointer-events: auto;\n}\n\n.dyyzh95_kbdRow { display: flex; gap: 4px; justify-content: center; }\n.dyyzh95_key {\n  min-width: 28px;\n  height: 36px;\n  padding: 0 6px;\n  background: #2a2d36;\n  color: #e8e8e8;\n  border: none;\n  border-radius: 5px;\n  font-size: 12px;\n  font-weight: 700;\n  cursor: pointer;\n  pointer-events: auto;\n}\n.dyyzh95_key:hover { background: #3a3d46; }\n";
		const classMap$1 = {
			"wrap": "dyyzh95_wrap",
			"header": "dyyzh95_header",
			"title": "dyyzh95_title",
			"stats": "dyyzh95_stats",
			"closeBtn": "dyyzh95_closeBtn",
			"btn": "dyyzh95_btn",
			"secondary": "dyyzh95_secondary",
			"danger": "dyyzh95_danger",
			"success": "dyyzh95_success",
			"warn": "dyyzh95_warn",
			"center": "dyyzh95_center",
			"hint": "dyyzh95_hint",
			"big": "dyyzh95_big",
			"huge": "dyyzh95_huge",
			"tag": "dyyzh95_tag",
			"row": "dyyzh95_row",
			"col": "dyyzh95_col",
			"input": "dyyzh95_input",
			"grid": "dyyzh95_grid",
			"cell": "dyyzh95_cell",
			"on": "dyyzh95_on",
			"off": "dyyzh95_off",
			"x": "dyyzh95_x",
			"o": "dyyzh95_o",
			"win": "dyyzh95_win",
			"flag": "dyyzh95_flag",
			"mine": "dyyzh95_mine",
			"empty": "dyyzh95_empty",
			"footer": "dyyzh95_footer",
			"result": "dyyzh95_result",
			"banner": "dyyzh95_banner",
			"lose": "dyyzh95_lose",
			"info": "dyyzh95_info",
			"canvasWrap": "dyyzh95_canvasWrap",
			"canvas": "dyyzh95_canvas",
			"kbdRow": "dyyzh95_kbdRow",
			"key": "dyyzh95_key"
		};
		const tagId$1 = "@huanlin/dsh-plugin-d399/mini.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@huanlin/dsh-plugin-d399";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/games/mini/shared.ts
		/**
		* Pure helpers and shared static data for the mini-game engines. No React,
		* no DOM — safe to unit-test and to import from any engine file.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/mini/shared
		*/
		/** Inclusive random integer in [min, max]. */
		function randInt(min, max) {
			return min + Math.floor(Math.random() * (max - min + 1));
		}
		/** Pick a random element from a non-empty array. */
		function pick(arr) {
			if (arr.length === 0) throw new Error("pick: empty array");
			return arr[Math.floor(Math.random() * arr.length)];
		}
		/** Fisher–Yates shuffle; returns a new array. */
		function shuffle(arr) {
			const a = [...arr];
			for (let i = a.length - 1; i > 0; i--) {
				const j = Math.floor(Math.random() * (i + 1));
				const tmp = a[i];
				a[i] = a[j];
				a[j] = tmp;
			}
			return a;
		}
		/** Range [0, n) as a number array. */
		function range(n) {
			return Array.from({ length: n }, (_, i) => i);
		}
		/** Clamp v into [min, max]. */
		function clamp(v, min, max) {
			return Math.max(min, Math.min(max, v));
		}
		/** Subset sum: pick operators between numbers to reach a target (24-game). */
		function solve24(nums, target = 24) {
			if (nums.length === 1) return Math.abs(nums[0] - target) < 1e-6;
			for (let i = 0; i < nums.length; i++) for (let j = 0; j < nums.length; j++) {
				if (i === j) continue;
				const rest = nums.filter((_, k) => k !== i && k !== j);
				const a = nums[i];
				const b = nums[j];
				const cands = [
					a + b,
					a - b,
					a * b
				];
				if (Math.abs(b) > 1e-6) cands.push(a / b);
				for (const c of cands) if (solve24([...rest, c], target)) return true;
			}
			return false;
		}
		/** Greatest common divisor of two integers (non-negative result). */
		function gcd(a, b) {
			a = Math.abs(a);
			b = Math.abs(b);
			while (b !== 0) {
				const t = a % b;
				a = b;
				b = t;
			}
			return a;
		}
		/**
		* Whether the classic water-jug puzzle — jug capacities `caps`, unlimited
		* source/sink, actions fill / empty / pour — can measure `target` exactly.
		*
		* Necessary and sufficient: `target` must be a positive integer ≤ the largest
		* jug and a multiple of gcd(caps).
		*/
		function canSolveWater(caps, target) {
			if (!Number.isInteger(target) || target <= 0 || caps.length === 0) return false;
			if (target > Math.max(...caps)) return false;
			let g = 0;
			for (const c of caps) g = gcd(g, c);
			return target % g === 0;
		}
		/** Animal words for hangman / scramble. */
		const WORDS_ANIMALS = [
			"CAT",
			"DOG",
			"ELEPHANT",
			"TIGER",
			"PANDA",
			"GIRAFFE",
			"PENGUIN",
			"KANGAROO",
			"DOLPHIN",
			"OCTOPUS",
			"BUTTERFLY",
			"CROCODILE",
			"HEDGEHOG",
			"PEACOCK",
			"OWL",
			"RABBIT",
			"SQUIRREL",
			"HAMSTER",
			"CHEETAH",
			"LEOPARD",
			"ZEBRA",
			"KOALA"
		];
		/** Country names for hangman / scramble. */
		const WORDS_COUNTRIES = [
			"CHINA",
			"JAPAN",
			"BRAZIL",
			"CANADA",
			"FRANCE",
			"GERMANY",
			"INDIA",
			"ITALY",
			"MEXICO",
			"NORWAY",
			"PORTUGAL",
			"RUSSIA",
			"SPAIN",
			"SWEDEN",
			"TURKEY",
			"EGYPT",
			"GREECE",
			"KENYA",
			"ARGENTINA",
			"AUSTRALIA",
			"VIETNAM",
			"KOREA"
		];
		/** Food words for hangman / scramble. */
		const WORDS_FOOD = [
			"PIZZA",
			"BURGER",
			"SUSHI",
			"PASTA",
			"SALAD",
			"BREAD",
			"CHEESE",
			"NOODLE",
			"DUMPLING",
			"PANCAKE",
			"SANDWICH",
			"CHOCOLATE",
			"POPCORN",
			"COOKIE",
			"BISCUIT",
			"MUFFIN",
			"CROISSANT",
			"WAFFLE",
			"TACO",
			"BURRITO",
			"RAMEN"
		];
		/** Movie / pop-culture words for hangman / scramble. */
		const WORDS_MOVIES = [
			"AVATAR",
			"TITANIC",
			"MATRIX",
			"INCEPTION",
			"GLADIATOR",
			"JOKER",
			"INTERSTELLAR",
			"PARASITE",
			"OPPENHEIMER",
			"DUNE",
			"BARBIE",
			"FROZEN",
			"MOANA",
			"ENCANTO",
			"AVENGERS",
			"HARRY POTTER",
			"STAR WARS",
			"BATMAN"
		];
		/** Tech words for hangman / scramble. */
		const WORDS_TECH = [
			"JAVASCRIPT",
			"TYPESCRIPT",
			"PYTHON",
			"KEYBOARD",
			"MONITOR",
			"INTERNET",
			"ALGORITHM",
			"DATABASE",
			"COMPILER",
			"BROWSER",
			"FUNCTION",
			"VARIABLE",
			"REACT",
			"WEBPACK",
			"DOCKER",
			"LINUX",
			"KERNEL",
			"BANDWIDTH",
			"PIXEL"
		];
		/** Pangrams and typing-test phrases. */
		const TYPING_PHRASES_SHORT = [
			"the quick brown fox jumps",
			"pack my box with five dozen",
			"how vexingly quick daft zebras",
			"sphinx of black quartz judge",
			"two driven jocks help fax my"
		];
		/** Longer typing passages. */
		const TYPING_PHRASES_LONG = [
			"the quick brown fox jumps over the lazy dog while a thousand stars glitter above the quiet village",
			"pack my box with five dozen liquor jugs and then we can have a wonderful party under the bright moon",
			"sphinx of black quartz, judge my vow, for I have traveled far to seek the wisdom of the ancient oracle"
		];
		/** Single-word pangrams (each letter of the alphabet at least once). */
		const TYPING_PANGRAMS = [
			"Cwm fjord bank glyphs vext quiz",
			"Glib jocks quiz nymph to vex dwarf",
			"Jackdaws love my big sphinx of quartz"
		];
		/** Trivia: history. Each entry: {q, options[4], answer index}. */
		const TRIVIA_HISTORY = [
			{
				q: "哪一年人类首次登月？",
				options: [
					"1965",
					"1969",
					"1972",
					"1958"
				],
				answer: 1
			},
			{
				q: "丝绸之路始于哪个朝代？",
				options: [
					"秦",
					"汉",
					"唐",
					"宋"
				],
				answer: 1
			},
			{
				q: "法国大革命爆发于哪一年？",
				options: [
					"1776",
					"1789",
					"1804",
					"1815"
				],
				answer: 1
			},
			{
				q: "罗马帝国分裂为东西两部分发生在哪一年？",
				options: [
					"公元285年",
					"公元395年",
					"公元476年",
					"公元330年"
				],
				answer: 1
			},
			{
				q: "哥伦布首次到达美洲是在哪一年？",
				options: [
					"1488",
					"1492",
					"1500",
					"1498"
				],
				answer: 1
			},
			{
				q: "一战爆发于哪一年？",
				options: [
					"1912",
					"1914",
					"1916",
					"1918"
				],
				answer: 1
			}
		];
		/** Trivia: science. */
		const TRIVIA_SCIENCE = [
			{
				q: "水的化学式是？",
				options: [
					"CO2",
					"H2O",
					"O2",
					"NaCl"
				],
				answer: 1
			},
			{
				q: "光速约为每秒多少公里？",
				options: [
					"30万",
					"15万",
					"50万",
					"10万"
				],
				answer: 0
			},
			{
				q: "元素周期表中第一个元素是？",
				options: [
					"氧",
					"氢",
					"氦",
					"碳"
				],
				answer: 1
			},
			{
				q: "DNA是几种碱基组成？",
				options: [
					"2",
					"3",
					"4",
					"5"
				],
				answer: 2
			},
			{
				q: "人体最大的器官是？",
				options: [
					"肝脏",
					"皮肤",
					"肺",
					"大脑"
				],
				answer: 1
			},
			{
				q: "地球绕太阳一周约多少天？",
				options: [
					"365.25",
					"360",
					"366",
					"350"
				],
				answer: 0
			}
		];
		/** Trivia: geography. */
		const TRIVIA_GEOGRAPHY = [
			{
				q: "世界上最长的河流是？",
				options: [
					"亚马逊河",
					"尼罗河",
					"长江",
					"密西西比河"
				],
				answer: 1
			},
			{
				q: "世界最高峰是？",
				options: [
					"乔戈里峰",
					"珠穆朗玛峰",
					"干城章嘉峰",
					"马卡鲁峰"
				],
				answer: 1
			},
			{
				q: "撒哈拉沙漠位于哪个大洲？",
				options: [
					"亚洲",
					"非洲",
					"澳洲",
					"美洲"
				],
				answer: 1
			},
			{
				q: "世界最大洋是？",
				options: [
					"大西洋",
					"印度洋",
					"太平洋",
					"北冰洋"
				],
				answer: 2
			},
			{
				q: "加拿大首都是？",
				options: [
					"多伦多",
					"温哥华",
					"蒙特利尔",
					"渥太华"
				],
				answer: 3
			},
			{
				q: "里海是？",
				options: [
					"海",
					"湖",
					"海湾",
					"河流"
				],
				answer: 1
			}
		];
		/** Trivia: sports. */
		const TRIVIA_SPORTS = [
			{
				q: "一支足球队在场上的球员数量？",
				options: [
					"9",
					"10",
					"11",
					"12"
				],
				answer: 2
			},
			{
				q: "马拉松全程距离约为多少公里？",
				options: [
					"42.195",
					"40",
					"45",
					"38"
				],
				answer: 0
			},
			{
				q: "NBA一场比赛每节多少分钟？",
				options: [
					"10",
					"12",
					"15",
					"8"
				],
				answer: 1
			},
			{
				q: "奥运会多少年举办一次？",
				options: [
					"2",
					"3",
					"4",
					"5"
				],
				answer: 2
			},
			{
				q: "网球大满贯不包括以下哪项？",
				options: [
					"澳网",
					"法网",
					"迪拜公开赛",
					"美网"
				],
				answer: 2
			},
			{
				q: "国际象棋棋盘共多少格？",
				options: [
					"64",
					"81",
					"49",
					"100"
				],
				answer: 0
			}
		];
		/** Trivia: movies. */
		const TRIVIA_MOVIES = [
			{
				q: "《泰坦尼克号》的导演是？",
				options: [
					"斯皮尔伯格",
					"詹姆斯·卡梅隆",
					"诺兰",
					"李安"
				],
				answer: 1
			},
			{
				q: "《指环王》原著作者是？",
				options: [
					"J.K.罗琳",
					"托尔金",
					"C.S.刘易斯",
					"马丁"
				],
				answer: 1
			},
			{
				q: "《千与千寻》的导演是？",
				options: [
					"宫崎骏",
					"新海诚",
					"今敏",
					"押井守"
				],
				answer: 0
			},
			{
				q: "《阿凡达》主要故事发生在哪颗星球？",
				options: [
					"火星",
					"潘多拉",
					"塔图因",
					"厄拉科斯"
				],
				answer: 1
			},
			{
				q: "《盗梦空间》主角的工作是？",
				options: [
					"间谍",
					"盗梦者",
					"警察",
					"黑客"
				],
				answer: 1
			},
			{
				q: "《星球大战》中\"愿原力与你同在\"英文是？",
				options: [
					"May the force be with you",
					"Live long and prosper",
					"Hakuna matata",
					"To infinity and beyond"
				],
				answer: 0
			}
		];
		/** Trivia: literature. */
		const TRIVIA_LITERATURE = [
			{
				q: "《红楼梦》的作者是？",
				options: [
					"曹雪芹",
					"施耐庵",
					"罗贯中",
					"吴承恩"
				],
				answer: 0
			},
			{
				q: "《百年孤独》的作者是？",
				options: [
					"马尔克斯",
					"博尔赫斯",
					"聂鲁达",
					"略萨"
				],
				answer: 0
			},
			{
				q: "莎士比亚不是以下哪部作品的作者？",
				options: [
					"哈姆雷特",
					"麦克白",
					"战争与和平",
					"李尔王"
				],
				answer: 2
			},
			{
				q: "《1984》的作者是？",
				options: [
					"奥威尔",
					"赫胥黎",
					"扎米亚京",
					"布拉德伯里"
				],
				answer: 0
			},
			{
				q: "《三体》的作者是？",
				options: [
					"刘慈欣",
					"王晋康",
					"韩松",
					"郝景芳"
				],
				answer: 0
			},
			{
				q: "《老人与海》的作者是？",
				options: [
					"海明威",
					"福克纳",
					"菲茨杰拉德",
					"斯坦贝克"
				],
				answer: 0
			}
		];
		/** Classic riddles. Each: {q, a}. */
		const RIDDLES_CLASSIC = [
			{
				q: "什么东西早上四条腿，中午两条腿，晚上三条腿？",
				a: "人"
			},
			{
				q: "什么话全世界都能听懂？",
				a: "音乐"
			},
			{
				q: "越洗越脏的是什么？",
				a: "水"
			},
			{
				q: "什么东西越分享越多？",
				a: "快乐"
			},
			{
				q: "什么门永远关不上？",
				a: "球门"
			},
			{
				q: "什么东西有头无脚却能说话？",
				a: "录音机"
			},
			{
				q: "一年有几个月有28天？",
				a: "12"
			},
			{
				q: "什么船从来不下水？",
				a: "宇宙飞船"
			}
		];
		/** Trivia: this codebase (dsh-d399). */
		const TRIVIA_CODEBASE = [
			{
				q: "d399 游戏注册表服务叫什么？",
				options: [
					"d399Games",
					"games",
					"miniGames",
					"arcade"
				],
				answer: 0
			},
			{
				q: "游戏组件必须接收什么 props？",
				options: [
					"onClose",
					"onStart",
					"ctx",
					"session"
				],
				answer: 0
			},
			{
				q: "mini 游戏如何绑定参数生成变体？",
				options: [
					"bind(Engine, props)",
					"clone(Engine)",
					"spread(Engine)",
					"mixin(Engine)"
				],
				answer: 0
			},
			{
				q: "内置游戏注册入口函数叫什么？",
				options: [
					"registerBuiltinGames",
					"registerGames",
					"loadGames",
					"initGames"
				],
				answer: 0
			},
			{
				q: "消消乐的棋盘尺寸是多少？",
				options: [
					"8×8",
					"6×6",
					"10×10",
					"4×4"
				],
				answer: 0
			},
			{
				q: "Wordle 默认有几次猜词机会？",
				options: [
					"4",
					"5",
					"6",
					"7"
				],
				answer: 2
			},
			{
				q: "客户端 bundle 用什么工具构建？",
				options: [
					"tsdown",
					"webpack",
					"rollup",
					"esbuild"
				],
				answer: 0
			},
			{
				q: "组件样式使用什么格式？",
				options: [
					"CSS Modules",
					"Tailwind",
					"styled-components",
					"内联样式"
				],
				answer: 0
			},
			{
				q: "overlay 挂载到哪个 DOM 节点？",
				options: [
					"document.body",
					"#root",
					".app",
					"#sidebar"
				],
				answer: 0
			},
			{
				q: "第三方插件如何注册新游戏？",
				options: [
					"inject [d399Games] 后 ctx.d399Games.register",
					"改 package.json",
					"提交 PR 合入",
					"写 CSS 样式"
				],
				answer: 0
			},
			{
				q: "mini 引擎分散在几个文件里？",
				options: [
					"3",
					"1",
					"2",
					"4"
				],
				answer: 0
			},
			{
				q: "游戏菜单展示的数据来自哪里？",
				options: [
					"注册表快照",
					"硬编码列表",
					"localStorage",
					"服务端接口"
				],
				answer: 0
			},
			{
				q: "teaser 在什么时机弹出？",
				options: [
					"running false→true",
					"running true→false",
					"页面加载时",
					"点击按钮时"
				],
				answer: 0
			},
			{
				q: "mini catalog 共有多少款游戏？",
				options: [
					"190",
					"100",
					"150",
					"250"
				],
				answer: 0
			},
			{
				q: "本插件的 npm 包名是？",
				options: [
					"@huanlin/dsh-plugin-d399",
					"@deepseek/d399",
					"dsh-d399",
					"@d399/blue-whale"
				],
				answer: 0
			},
			{
				q: "Wordle 中 present 表示什么？",
				options: [
					"字母对但位置错",
					"字母完全错误",
					"位置对字母对",
					"未使用该字母"
				],
				answer: 0
			},
			{
				q: "自定义网页书签存在哪里？",
				options: [
					"localStorage",
					"indexedDB",
					"cookies",
					"sessionStorage"
				],
				answer: 0
			},
			{
				q: "插件的 host half（Node 侧）是什么？",
				options: [
					"空 apply",
					"定时任务",
					"数据库服务",
					"SSR 渲染"
				],
				answer: 0
			},
			{
				q: "同类型游戏变体按什么字段折叠？",
				options: [
					"group",
					"category",
					"tag",
					"kind"
				],
				answer: 0
			},
			{
				q: "teaser 弹窗的默认按钮文字是？",
				options: [
					"来♂",
					"开始",
					"进入",
					"来玩"
				],
				answer: 0
			}
		];
		/** Fill-in-the-blank quiz about this codebase. */
		const QUIZ_CODEBASE = [
			{
				q: "游戏注册表服务叫什么？",
				a: "d399games"
			},
			{
				q: "游戏组件必需接收的 props 名？",
				a: "onclose"
			},
			{
				q: "把引擎绑定到参数生成变体的函数名？",
				a: "bind"
			},
			{
				q: "内置游戏注册入口函数名？",
				a: "registerbuiltingames"
			},
			{
				q: "消消乐网格的边长数字？",
				a: "8"
			},
			{
				q: "Wordle 允许的猜测次数？",
				a: "6"
			},
			{
				q: "客户端 bundle 的构建工具名？",
				a: "tsdown"
			},
			{
				q: "组件样式文件的扩展名格式？（module + 样式语言）",
				a: "module.css"
			},
			{
				q: "游戏菜单里同类型变体折叠所依据的字段名？",
				a: "group"
			},
			{
				q: "自定义网页书签的存储 API 名？",
				a: "localstorage"
			},
			{
				q: "插件的 npm 组织前缀？",
				a: "huanlin"
			},
			{
				q: "mini catalog 中的游戏总数？",
				a: "190"
			},
			{
				q: "本插件包的短名（dsh- 开头）？",
				a: "dsh-d399"
			},
			{
				q: "Wordle 答案词表的导出常量名？",
				a: "answer_words"
			},
			{
				q: "teaser 弹窗的默认按钮文案？",
				a: "来♂"
			}
		];
		/** Stable color palette used by many engines. */
		const PALETTE = [
			"#e74c3c",
			"#3498db",
			"#2ecc71",
			"#f39c12",
			"#9b59b6",
			"#1abc9c",
			"#e67e22",
			"#34495e",
			"#16a085",
			"#f1c40f",
			"#e84393",
			"#00b894"
		];
		//#endregion
		//#region src/client/games/mini/engines-simple.tsx
		/**
		* Simple mini-game engines — click/reflex/quiz/chance. Each component is
		* parameterized via extra props; `bind(Engine, props)` produces a
		* `ComponentType<GameProps>` the registry accepts.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/mini/engines-simple
		*/
		/** Wrap an engine with bound props, producing a GameProps-only component. */
		function bind(Engine, props) {
			function Bound(gameProps) {
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Engine, {
					...gameProps,
					...props
				});
			}
			Bound.displayName = `Bound(${Engine.displayName ?? Engine.name})`;
			return Bound;
		}
		/** Standard game header with title and close button. */
		function Header$2({ title, onClose, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.header,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
						className: classMap$1.title,
						children: title
					}),
					children,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.closeBtn,
						onClick: onClose,
						"aria-label": "close",
						children: "✕"
					})
				]
			});
		}
		/** Banner shown when game ends. */
		function Banner$2({ kind, text }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: `${classMap$1.banner} ${classMap$1[kind]}`,
				children: text
			});
		}
		/** Click N times as fast as possible; measures elapsed time. */
		function Clicker({ target, label, onClose }) {
			const [count, setCount] = (0, react.useState)(0);
			const [elapsed, setElapsed] = (0, react.useState)(null);
			const startRef = (0, react.useRef)(null);
			const click = (0, react.useCallback)(() => {
				if (elapsed !== null) return;
				if (startRef.current === null) startRef.current = Date.now();
				const next = count + 1;
				if (next >= target) {
					setElapsed((Date.now() - (startRef.current ?? Date.now())) / 1e3);
					setCount(target);
				} else setCount(next);
			}, [
				count,
				elapsed,
				target
			]);
			const reset = (0, react.useCallback)(() => {
				setCount(0);
				setElapsed(null);
				startRef.current = null;
			}, []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
					title: `连点 ${target} ${label}`,
					onClose
				}), elapsed === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: classMap$1.huge,
					children: [
						count,
						" / ",
						target
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: click,
					children: "点我！"
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
					kind: "win",
					text: `完成！用时 ${elapsed.toFixed(2)}s`
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: "再来"
				})] })]
			});
		}
		/** Wait for green, then click; measures reaction time over N rounds. */
		function Reaction({ rounds, onClose }) {
			const [state, setState] = (0, react.useState)("idle");
			const [times, setTimes] = (0, react.useState)([]);
			const goAtRef = (0, react.useRef)(0);
			const timerRef = (0, react.useRef)(null);
			const arm = (0, react.useCallback)(() => {
				setState("waiting");
				const delay = 1e3 + Math.random() * 3e3;
				timerRef.current = window.setTimeout(() => {
					goAtRef.current = Date.now();
					setState("go");
				}, delay);
			}, []);
			(0, react.useEffect)(() => () => {
				if (timerRef.current !== null) window.clearTimeout(timerRef.current);
			}, []);
			const handleClick = (0, react.useCallback)(() => {
				if (state === "idle" || state === "tooEarly") arm();
				else if (state === "waiting") {
					if (timerRef.current !== null) window.clearTimeout(timerRef.current);
					setState("tooEarly");
				} else if (state === "go") {
					const rt = Date.now() - goAtRef.current;
					const next = [...times, rt];
					setTimes(next);
					if (next.length >= rounds) setState("done");
					else setState("idle");
				}
			}, [
				state,
				times,
				rounds,
				arm
			]);
			const reset = (0, react.useCallback)(() => {
				setTimes([]);
				setState("idle");
			}, []);
			const bg = state === "go" ? "#2ecc71" : state === "waiting" ? "#e74c3c" : "#2a2d36";
			const label = state === "idle" ? `第 ${times.length + 1} / ${rounds} 轮 · 点击开始` : state === "waiting" ? "等待绿色…" : state === "go" ? "点！" : state === "tooEarly" ? "太早了！点击重试" : "完成";
			const avg = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
					title: "反应速度",
					onClose
				}), state === "done" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: `平均 ${avg}ms`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.hint,
						children: ["各轮: ", times.map((t) => `${t}ms`).join(" · ")]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})
				] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					style: {
						background: bg,
						padding: "40px 20px",
						fontSize: "16px",
						width: "100%"
					},
					onClick: handleClick,
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: classMap$1.hint,
					children: "看到绿色立即点击；红时点算违规"
				})] })]
			});
		}
		/** Click N moving targets; measures total time. */
		function Aim({ targets, onClose }) {
			const [hit, setHit] = (0, react.useState)(0);
			const [pos, setPos] = (0, react.useState)({
				x: 50,
				y: 50
			});
			const [elapsed, setElapsed] = (0, react.useState)(null);
			const startRef = (0, react.useRef)(null);
			const move = (0, react.useCallback)(() => {
				setPos({
					x: 5 + Math.random() * 90,
					y: 5 + Math.random() * 90
				});
			}, []);
			const click = (0, react.useCallback)(() => {
				if (elapsed !== null) return;
				if (startRef.current === null) startRef.current = Date.now();
				const next = hit + 1;
				if (next >= targets) {
					setElapsed((Date.now() - (startRef.current ?? Date.now())) / 1e3);
					setHit(targets);
				} else {
					setHit(next);
					move();
				}
			}, [
				hit,
				targets,
				elapsed,
				move
			]);
			const reset = (0, react.useCallback)(() => {
				setHit(0);
				setElapsed(null);
				startRef.current = null;
				move();
			}, [move]);
			(0, react.useEffect)(() => {
				move();
			}, [move]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
					title: `瞄准 ${targets} 目标`,
					onClose
				}), elapsed === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: classMap$1.stats,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
						"命中: ",
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: hit }),
						" / ",
						targets
					] })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: classMap$1.canvasWrap,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvas,
						style: { position: "relative" },
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: click,
							"aria-label": "target",
							style: {
								position: "absolute",
								left: `${pos.x}%`,
								top: `${pos.y}%`,
								transform: "translate(-50%, -50%)",
								width: "36px",
								height: "36px",
								borderRadius: "50%",
								background: "#e74c3c",
								border: "3px solid #fff",
								cursor: "crosshair",
								padding: 0
							}
						})
					})
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
					kind: "win",
					text: `完成！用时 ${elapsed.toFixed(2)}s`
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: "再来"
				})] })]
			});
		}
		/** Whack moles for N seconds; counts hits. */
		function WhackAMole({ durationSec, onClose }) {
			const [score, setScore] = (0, react.useState)(0);
			const [timeLeft, setTimeLeft] = (0, react.useState)(durationSec);
			const [moleAt, setMoleAt] = (0, react.useState)(null);
			const [running, setRunning] = (0, react.useState)(false);
			const [done, setDone] = (0, react.useState)(false);
			const moleTimerRef = (0, react.useRef)(null);
			const tickTimerRef = (0, react.useRef)(null);
			const stop = (0, react.useCallback)(() => {
				if (moleTimerRef.current !== null) {
					window.clearTimeout(moleTimerRef.current);
					moleTimerRef.current = null;
				}
				if (tickTimerRef.current !== null) {
					window.clearInterval(tickTimerRef.current);
					tickTimerRef.current = null;
				}
			}, []);
			const startGame = (0, react.useCallback)(() => {
				setScore(0);
				setTimeLeft(durationSec);
				setRunning(true);
				setDone(false);
				const pop = () => {
					setMoleAt(Math.floor(Math.random() * 9));
					moleTimerRef.current = window.setTimeout(() => {
						setMoleAt(null);
						moleTimerRef.current = window.setTimeout(pop, 400 + Math.random() * 600);
					}, 600 + Math.random() * 500);
				};
				pop();
				tickTimerRef.current = window.setInterval(() => {
					setTimeLeft((t) => {
						if (t <= 1) {
							stop();
							setRunning(false);
							setDone(true);
							setMoleAt(null);
							return 0;
						}
						return t - 1;
					});
				}, 1e3);
			}, [durationSec, stop]);
			(0, react.useEffect)(() => () => stop(), [stop]);
			const whack = (i) => {
				if (!running || moleAt !== i) return;
				setScore((s) => s + 1);
				setMoleAt(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "打地鼠",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["得分: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["剩余: ", /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [timeLeft, "s"] })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: "repeat(3, 1fr)",
							width: "min(240px, 70vw)"
						},
						children: range(9).map((i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.cell,
							onClick: () => whack(i),
							disabled: !running,
							children: moleAt === i ? "🐹" : ""
						}, i))
					}),
					done ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: `时间到！得分 ${score}`
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: startGame,
						disabled: running,
						children: done ? "再来" : "开始"
					})
				]
			});
		}
		/** Pop all bubbles; measures satisfaction (no time pressure). */
		function BubbleWrap({ size, onClose }) {
			const total = size * size;
			const [popped, setPopped] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const toggle = (i) => {
				setPopped((prev) => {
					const next = new Set(prev);
					if (next.has(i)) next.delete(i);
					else next.add(i);
					return next;
				});
			};
			const reset = () => setPopped(/* @__PURE__ */ new Set());
			const allPopped = popped.size === total;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `泡泡纸 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"已戳: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: popped.size }),
							" / ",
							total
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: { gridTemplateColumns: `repeat(${size}, 1fr)` },
						children: range(total).map((i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.cell,
							style: popped.has(i) ? {
								background: "#1a1d24",
								color: "#444"
							} : void 0,
							onClick: () => toggle(i),
							children: popped.has(i) ? "·" : "○"
						}, i))
					}),
					allPopped && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: "全部戳完！治愈~"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "重置"
					})
				]
			});
		}
		/** Drawing canvas with clear button. */
		function Etch({ size, onClose }) {
			const canvasRef = (0, react.useRef)(null);
			const drawingRef = (0, react.useRef)(false);
			const cellSize = 320 / size;
			const drawCell = (cx, cy) => {
				const canvas = canvasRef.current;
				if (canvas === null) return;
				const ctx = canvas.getContext("2d");
				if (ctx === null) return;
				const rect = canvas.getBoundingClientRect();
				const sx = canvas.width / rect.width;
				const sy = canvas.height / rect.height;
				const x = (cx - rect.left) * sx;
				const y = (cy - rect.top) * sy;
				ctx.fillStyle = "#4a9eff";
				ctx.fillRect(x - cellSize / 2, y - cellSize / 2, cellSize, cellSize);
			};
			const clear = () => {
				const canvas = canvasRef.current;
				if (canvas === null) return;
				const ctx = canvas.getContext("2d");
				if (ctx === null) return;
				ctx.fillStyle = "#1a1d24";
				ctx.fillRect(0, 0, canvas.width, canvas.height);
			};
			(0, react.useEffect)(() => {
				clear();
			}, [size]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `画板 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							className: classMap$1.canvas,
							width: 320,
							height: 320,
							onPointerDown: (e) => {
								drawingRef.current = true;
								drawCell(e.clientX, e.clientY);
							},
							onPointerMove: (e) => {
								if (drawingRef.current) drawCell(e.clientX, e.clientY);
							},
							onPointerUp: () => {
								drawingRef.current = false;
							},
							onPointerLeave: () => {
								drawingRef.current = false;
							}
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.row,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: clear,
							children: "清空"
						})
					})
				]
			});
		}
		/** Pixel editor with palette. */
		function PixelArt({ size, onClose }) {
			const [grid, setGrid] = (0, react.useState)(() => new Array(size * size).fill(-1));
			const [color, setColor] = (0, react.useState)(0);
			const paint = (i) => {
				setGrid((prev) => {
					const next = [...prev];
					next[i] = color;
					return next;
				});
			};
			const reset = () => setGrid(new Array(size * size).fill(-1));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `像素画 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [PALETTE.slice(0, 6).map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setColor(i),
							style: {
								background: c,
								width: "24px",
								height: "24px",
								borderRadius: "4px",
								border: color === i ? "2px solid #fff" : "2px solid transparent",
								cursor: "pointer"
							},
							"aria-label": `color ${i}`
						}, i)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setColor(-1),
							style: {
								width: "24px",
								height: "24px",
								borderRadius: "4px",
								background: "#1a1d24",
								border: color === -1 ? "2px solid #fff" : "2px solid transparent",
								cursor: "pointer"
							},
							"aria-label": "eraser",
							children: "E"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: { gridTemplateColumns: `repeat(${size}, 1fr)` },
						children: grid.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.cell,
							style: { background: c === -1 ? "#1a1d24" : PALETTE[c] },
							onClick: () => paint(i)
						}, i))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "清空"
					})
				]
			});
		}
		/** Guess a number with higher/lower feedback. */
		function NumberGuess({ min, max, onClose }) {
			const [answer, setAnswer] = (0, react.useState)(() => randInt(min, max));
			const [guesses, setGuesses] = (0, react.useState)(0);
			const [input, setInput] = (0, react.useState)("");
			const [hint, setHint] = (0, react.useState)(null);
			const [won, setWon] = (0, react.useState)(false);
			const submit = () => {
				const g = Number.parseInt(input, 10);
				if (!Number.isFinite(g)) {
					setHint("请输入数字");
					return;
				}
				if (g < min || g > max) {
					setHint(`范围 ${min}-${max}`);
					return;
				}
				const n = guesses + 1;
				setGuesses(n);
				if (g === answer) {
					setWon(true);
					setHint(null);
				} else if (g < answer) setHint(`${g} 太小`);
				else setHint(`${g} 太大`);
				setInput("");
			};
			const reset = () => {
				setAnswer(randInt(min, max));
				setGuesses(0);
				setInput("");
				setHint(null);
				setWon(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
					title: `猜数字 ${min}-${max}`,
					onClose
				}), won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
					kind: "win",
					text: `猜对！答案是 ${answer}（${guesses} 次）`
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: "再来"
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["已猜: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: guesses })] })
					}),
					hint !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.result,
						children: hint
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: classMap$1.input,
							type: "number",
							value: input,
							onChange: (e) => setInput(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") submit();
							},
							placeholder: `${min}-${max}`
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: "猜"
						})]
					})
				] })]
			});
		}
		/** Solve N math problems; counts correct. */
		function MathQuiz({ op, maxOperand, questions, onClose }) {
			const makeProblem = (0, react.useCallback)(() => {
				if (op === "+") {
					const a = randInt(0, maxOperand);
					const b = randInt(0, maxOperand);
					return {
						text: `${a} + ${b}`,
						answer: a + b
					};
				}
				if (op === "-") {
					const a = randInt(0, maxOperand);
					const b = randInt(0, a);
					return {
						text: `${a} - ${b}`,
						answer: a - b
					};
				}
				if (op === "*") {
					const a = randInt(0, maxOperand);
					const b = randInt(0, maxOperand);
					return {
						text: `${a} × ${b}`,
						answer: a * b
					};
				}
				const b = randInt(1, maxOperand);
				const r = randInt(0, maxOperand);
				return {
					text: `${b * r} ÷ ${b}`,
					answer: r
				};
			}, [op, maxOperand]);
			const [problem, setProblem] = (0, react.useState)(makeProblem);
			const [correct, setCorrect] = (0, react.useState)(0);
			const [done, setDone] = (0, react.useState)(0);
			const [input, setInput] = (0, react.useState)("");
			const [finished, setFinished] = (0, react.useState)(false);
			const submit = () => {
				const g = Number.parseInt(input, 10);
				if (!Number.isFinite(g)) return;
				if (g === problem.answer) setCorrect((c) => c + 1);
				const nextDone = done + 1;
				setDone(nextDone);
				setInput("");
				if (nextDone >= questions) setFinished(true);
				else setProblem(makeProblem());
			};
			const reset = () => {
				setProblem(makeProblem());
				setCorrect(0);
				setDone(0);
				setInput("");
				setFinished(false);
			};
			const opLabel = op === "+" ? "加法" : op === "-" ? "减法" : op === "*" ? "乘法" : "除法";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
					title: `${opLabel}测验`,
					onClose
				}), finished ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
					kind: "info",
					text: `${questions} 题对 ${correct} 题`
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: "再来"
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"第 ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: done + 1 }),
							"/",
							questions,
							" 题"
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["对 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: correct })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.huge,
						children: [problem.text, " = ?"]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: classMap$1.input,
							type: "number",
							value: input,
							autoFocus: true,
							onChange: (e) => setInput(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") submit();
							}
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: "提交"
						})]
					})
				] })]
			});
		}
		/** Multiple-choice trivia. */
		function Trivia({ category, questions, onClose }) {
			const pool = (0, react.useMemo)(() => {
				const src = category === "history" ? TRIVIA_HISTORY : category === "science" ? TRIVIA_SCIENCE : category === "geography" ? TRIVIA_GEOGRAPHY : category === "sports" ? TRIVIA_SPORTS : category === "movies" ? TRIVIA_MOVIES : category === "literature" ? TRIVIA_LITERATURE : TRIVIA_CODEBASE;
				return shuffle(src).slice(0, Math.min(questions, src.length));
			}, [category, questions]);
			const [idx, setIdx] = (0, react.useState)(0);
			const [score, setScore] = (0, react.useState)(0);
			const [chosen, setChosen] = (0, react.useState)(null);
			const [finished, setFinished] = (0, react.useState)(false);
			const q = pool[idx];
			const catLabel = category === "history" ? "历史" : category === "science" ? "科学" : category === "geography" ? "地理" : category === "sports" ? "体育" : category === "movies" ? "电影" : category === "literature" ? "文学" : "代码库";
			const choose = (i) => {
				if (chosen !== null || q === void 0) return;
				setChosen(i);
				if (i === q.answer) setScore((s) => s + 1);
			};
			const next = () => {
				if (idx + 1 >= pool.length) {
					setFinished(true);
					return;
				}
				setIdx(idx + 1);
				setChosen(null);
			};
			const reset = () => {
				setIdx(0);
				setScore(0);
				setChosen(null);
				setFinished(false);
			};
			if (q === void 0 || finished) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `${catLabel}问答`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: `完成 ${pool.length} 题，对 ${score} 题`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `${catLabel}问答`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"第 ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: idx + 1 }),
							"/",
							pool.length
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["对 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.big,
						children: q.q
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.col,
						children: q.options.map((opt, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							style: chosen !== null && i === q.answer ? { background: "#2ecc71" } : chosen === i ? { background: "#e74c3c" } : { background: "#2a2d36" },
							onClick: () => choose(i),
							disabled: chosen !== null,
							children: opt
						}, i))
					}),
					chosen !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: next,
						children: idx + 1 >= pool.length ? "查看结果" : "下一题"
					})
				]
			});
		}
		/** Hangman: guess letters to reveal the word. */
		function Hangman({ words, lives, onClose }) {
			const [answer, setAnswer] = (0, react.useState)(() => pick(words));
			const [guessed, setGuessed] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [wrong, setWrong] = (0, react.useState)(0);
			const display = [...answer].map((ch) => ch === " " ? " " : guessed.has(ch) || !/[A-Z]/.test(ch) ? ch : "_").join(" ");
			const lost = wrong >= lives;
			const won = !lost && [...answer].every((ch) => !/[A-Z]/.test(ch) || guessed.has(ch));
			const guess = (letter) => {
				if (lost || won || guessed.has(letter)) return;
				const next = new Set(guessed);
				next.add(letter);
				setGuessed(next);
				if (!answer.includes(letter)) setWrong((w) => w + 1);
			};
			const reset = () => {
				setAnswer(pick(words));
				setGuessed(/* @__PURE__ */ new Set());
				setWrong(0);
			};
			const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "猜单词",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["剩余: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: lives - wrong })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.huge,
						style: {
							fontFamily: "ui-monospace, monospace",
							letterSpacing: "4px"
						},
						children: display
					}),
					(lost || won) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: won ? "win" : "lose",
						text: won ? "猜对了！" : `答案是 ${answer}`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.kbdRow,
						style: { flexWrap: "wrap" },
						children: letters.map((l) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.key,
							disabled: guessed.has(l) || lost || won,
							onClick: () => guess(l),
							style: guessed.has(l) ? answer.includes(l) ? {
								background: "#2ecc71",
								color: "#fff"
							} : {
								background: "#3a1a1a",
								color: "#e74c3c"
							} : void 0,
							children: l
						}, l))
					}),
					(lost || won) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})
				]
			});
		}
		/** Unscramble a shuffled word. */
		function WordScramble({ words, onClose }) {
			const [answer, setAnswer] = (0, react.useState)(() => pick(words));
			const [input, setInput] = (0, react.useState)("");
			const [solved, setSolved] = (0, react.useState)(false);
			const [revealed, setRevealed] = (0, react.useState)(false);
			const scrambled = (0, react.useMemo)(() => {
				const arr = answer.split("");
				let s;
				do
					s = shuffle(arr).join("");
				while (s === answer && arr.length > 1);
				return s;
			}, [answer]);
			const submit = () => {
				if (input.trim().toUpperCase() === answer) setSolved(true);
				setInput("");
			};
			const reset = () => {
				setAnswer(pick(words));
				setInput("");
				setSolved(false);
				setRevealed(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "字母重组",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.huge,
						style: {
							fontFamily: "ui-monospace, monospace",
							letterSpacing: "6px"
						},
						children: scrambled
					}),
					solved ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: `对了！${answer}`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "下一个"
					})] }) : revealed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "lose",
						text: `答案是 ${answer}`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "下一个"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: classMap$1.input,
							value: input,
							onChange: (e) => setInput(e.target.value.toUpperCase()),
							onKeyDown: (e) => {
								if (e.key === "Enter") submit();
							},
							placeholder: "你的答案"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: "提交"
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn + " " + classMap$1.secondary,
						onClick: () => setRevealed(true),
						children: "放弃"
					})] })
				]
			});
		}
		/** Type the displayed text; measures WPM and accuracy. */
		function Typing({ difficulty, count, onClose }) {
			const pool = (0, react.useMemo)(() => {
				return shuffle(difficulty === "short" ? TYPING_PHRASES_SHORT : difficulty === "long" ? TYPING_PHRASES_LONG : TYPING_PANGRAMS).slice(0, count);
			}, [difficulty, count]);
			const [idx, setIdx] = (0, react.useState)(0);
			const [input, setInput] = (0, react.useState)("");
			const [startMs, setStartMs] = (0, react.useState)(null);
			const [done, setDone] = (0, react.useState)([]);
			const target = pool[idx] ?? "";
			const finished = idx >= pool.length;
			const onChange = (e) => {
				if (startMs === null) setStartMs(Date.now());
				const v = e.target.value;
				setInput(v);
				if (v === target) {
					const dur = (Date.now() - (startMs ?? Date.now())) / 1e3;
					const wpm = Math.round(target.length / 5 / (dur / 60));
					setDone((prev) => [...prev, wpm]);
					setIdx(idx + 1);
					setInput("");
					setStartMs(null);
				}
			};
			const reset = () => {
				setIdx(0);
				setInput("");
				setStartMs(null);
				setDone([]);
			};
			if (finished) {
				const avg = done.length > 0 ? Math.round(done.reduce((a, b) => a + b, 0) / done.length) : 0;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: classMap$1.wrap,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
							title: "打字测试",
							onClose
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
							kind: "win",
							text: `完成！平均 ${avg} WPM`
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.hint,
							children: ["各段: ", done.map((w) => `${w}`).join(" · ")]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: reset,
							children: "再来"
						})
					]
				});
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "打字测试",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"第 ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: idx + 1 }),
							"/",
							pool.length,
							" 段"
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.result,
						style: {
							fontFamily: "ui-monospace, monospace",
							fontSize: "14px"
						},
						children: target
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						className: classMap$1.input,
						style: { width: "100%" },
						value: input,
						onChange,
						autoFocus: true
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "输入上方文本（区分大小写）"
					})
				]
			});
		}
		/** Stroop test: name the word's text or its color. */
		function Stroop({ rounds, mode, onClose }) {
			const COLORS = [
				{
					name: "红",
					color: "#e74c3c"
				},
				{
					name: "绿",
					color: "#2ecc71"
				},
				{
					name: "蓝",
					color: "#3498db"
				},
				{
					name: "黄",
					color: "#f1c40f"
				},
				{
					name: "紫",
					color: "#9b59b6"
				},
				{
					name: "橙",
					color: "#e67e22"
				}
			];
			const makeRound = (0, react.useCallback)(() => {
				const w = pick(COLORS);
				const c = pick(COLORS);
				return {
					word: w.name,
					color: c.color,
					answer: mode === "word" ? w.name : c.name
				};
			}, [mode]);
			const [round, setRound] = (0, react.useState)(makeRound);
			const [idx, setIdx] = (0, react.useState)(0);
			const [score, setScore] = (0, react.useState)(0);
			const [finished, setFinished] = (0, react.useState)(false);
			const choose = (name) => {
				if (finished) return;
				if (name === round.answer) setScore((s) => s + 1);
				if (idx + 1 >= rounds) {
					setFinished(true);
					return;
				}
				setIdx(idx + 1);
				setRound(makeRound());
			};
			const reset = () => {
				setRound(makeRound());
				setIdx(0);
				setScore(0);
				setFinished(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: mode === "word" ? "斯特鲁普：读字" : "斯特鲁普：说色",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"第 ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: idx + 1 }),
							"/",
							rounds
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["对 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] })]
					}),
					finished ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: `${rounds} 轮对 ${score} 轮`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.huge,
							style: { color: round.color },
							children: round.word
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							children: COLORS.map((c) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								style: { background: c.color },
								onClick: () => choose(c.name),
								children: c.name
							}, c.name))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.hint,
							children: mode === "word" ? "点击字面意思" : "点击字的显示颜色"
						})
					] })
				]
			});
		}
		/** Solve text riddles (or any question-answer fill-in-the-blank quiz). */
		function Riddle({ riddles, title = "脑筋急转弯", onClose }) {
			const [pool, setPool] = (0, react.useState)(() => shuffle(riddles));
			const [idx, setIdx] = (0, react.useState)(0);
			const [input, setInput] = (0, react.useState)("");
			const [revealed, setRevealed] = (0, react.useState)(false);
			const [score, setScore] = (0, react.useState)(0);
			const r = pool[idx];
			const submit = () => {
				if (r === void 0) return;
				const normalized = (s) => s.trim().toLowerCase();
				if (normalized(input) === normalized(r.a)) {
					setScore((s) => s + 1);
					setRevealed(true);
				} else setInput("");
			};
			const next = () => {
				setIdx(idx + 1);
				setInput("");
				setRevealed(false);
			};
			const reset = () => {
				setPool(shuffle(riddles));
				setIdx(0);
				setInput("");
				setRevealed(false);
				setScore(0);
			};
			if (r === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: `答对 ${score} 题`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["第 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: idx + 1 })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["对 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.big,
						children: r.q
					}),
					revealed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: `答案：${r.a}`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: next,
						children: "下一题"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: classMap$1.input,
							value: input,
							onChange: (e) => setInput(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") submit();
							},
							placeholder: "你的答案"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: "提交"
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: () => setRevealed(true),
						children: "放弃"
					})] })
				]
			});
		}
		/** Flip a coin; try to build a streak of N. */
		function Coin({ streakTarget, onClose }) {
			const [streak, setStreak] = (0, react.useState)(0);
			const [best, setBest] = (0, react.useState)(0);
			const [last, setLast] = (0, react.useState)(null);
			const [guess, setGuess] = (0, react.useState)(null);
			const [won, setWon] = (0, react.useState)(false);
			const flip = (g) => {
				if (won) return;
				const result = Math.random() < .5 ? "H" : "T";
				setLast(result);
				setGuess(g);
				if (result === g) {
					const next = streak + 1;
					setStreak(next);
					setBest((b) => Math.max(b, next));
					if (next >= streakTarget) setWon(true);
				} else setStreak(0);
			};
			const reset = () => {
				setStreak(0);
				setLast(null);
				setGuess(null);
				setWon(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `硬币连胜 ${streakTarget}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["当前: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: streak })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["最佳: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.huge,
						children: last === null ? "—" : last === "H" ? "🪙 正" : "🪙 反"
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: `达成 ${streakTarget} 连胜！`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => flip("H"),
							disabled: guess !== null && last !== null && last === "H" ? false : false,
							children: "正"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => flip("T"),
							children: "反"
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "猜对继续连胜，猜错归零"
					})] })
				]
			});
		}
		/** Roll N dice; reach target sum total. */
		function Dice({ count, targetSum, onClose }) {
			const [rolls, setRolls] = (0, react.useState)(() => Array.from({ length: count }, () => 1));
			const [total, setTotal] = (0, react.useState)(0);
			const [rollsCount, setRollsCount] = (0, react.useState)(0);
			const roll = () => {
				const next = Array.from({ length: count }, () => randInt(1, 6));
				setRolls(next);
				const sum = next.reduce((a, b) => a + b, 0);
				setTotal((t) => t + sum);
				setRollsCount((r) => r + 1);
			};
			const reset = () => {
				setRolls(Array.from({ length: count }, () => 1));
				setTotal(0);
				setRollsCount(0);
			};
			const won = total >= targetSum;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `${count}骰子 ${targetSum}分`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"累计: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: total }),
							" / ",
							targetSum
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["投掷: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: rollsCount })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.row,
						children: rolls.map((v, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: {
								width: "40px",
								height: "40px",
								background: "#2a2d36",
								borderRadius: "8px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								fontSize: "22px",
								fontWeight: 700
							},
							children: [
								"⚀",
								"⚁",
								"⚂",
								"⚃",
								"⚄",
								"⚅"
							][v - 1]
						}, i))
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: `达成 ${targetSum} 分！`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: roll,
						children: "投掷"
					})
				]
			});
		}
		/** Spin a wheel; land on target segment for the win. */
		function Spinner({ segments, onClose }) {
			const [angle, setAngle] = (0, react.useState)(0);
			const [spinning, setSpinning] = (0, react.useState)(false);
			const [landed, setLanded] = (0, react.useState)(null);
			const [target] = (0, react.useState)(() => randInt(0, segments - 1));
			const spin = () => {
				if (spinning) return;
				setSpinning(true);
				const turns = 4 + Math.random() * 3;
				const finalAngle = angle + turns * 360;
				setAngle(finalAngle);
				window.setTimeout(() => {
					const norm = ((360 - finalAngle % 360) % 360 + 360) % 360;
					const seg = Math.floor(norm / (360 / segments)) % segments;
					setLanded(seg);
					setSpinning(false);
				}, 1100);
			};
			const reset = () => {
				setLanded(null);
				spin();
			};
			const won = landed === target;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `轮盘 ${segments} 格`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["目标: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: target + 1 })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.canvas,
							style: {
								position: "relative",
								background: "transparent"
							},
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
									position: "absolute",
									inset: "0",
									borderRadius: "50%",
									background: `conic-gradient(${range(segments).map((i) => i === target ? "#2ecc71 " : "#4a9eff ").map((c, i) => `${c}${i * 360 / segments}deg ${(i + 1) * 360 / segments}deg`).join(",")})`,
									transform: `rotate(${angle}deg)`,
									transition: "transform 1.1s cubic-bezier(0.2, 0.7, 0.1, 1)"
								} }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
									position: "absolute",
									top: "-6px",
									left: "50%",
									transform: "translateX(-50%)",
									width: 0,
									height: 0,
									borderLeft: "8px solid transparent",
									borderRight: "8px solid transparent",
									borderTop: "14px solid #e74c3c"
								} }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									style: {
										position: "absolute",
										inset: "40%",
										borderRadius: "50%",
										background: "#0f1117",
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										fontSize: "18px",
										fontWeight: 700
									},
									children: landed === null ? "?" : landed + 1
								})
							]
						})
					}),
					landed !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: won ? "win" : "lose",
						text: won ? `中了！${target + 1}` : `落在 ${landed + 1}，目标是 ${target + 1}`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: landed === null ? spin : reset,
						disabled: spinning,
						children: spinning ? "旋转中…" : landed === null ? "旋转" : "再来"
					})
				]
			});
		}
		/** Guess the named color from swatches. */
		function ColorPick({ rounds, onClose }) {
			const [round, setRound] = (0, react.useState)(() => {
				const all = shuffle([...PALETTE]).slice(0, 4);
				return {
					options: all,
					answer: pick(all),
					idx: 0
				};
			});
			const [idx, setIdx] = (0, react.useState)(0);
			const [score, setScore] = (0, react.useState)(0);
			const [finished, setFinished] = (0, react.useState)(false);
			const [chosen, setChosen] = (0, react.useState)(null);
			const choose = (c) => {
				if (finished || chosen !== null) return;
				setChosen(c);
				if (c === round.answer) setScore((s) => s + 1);
				window.setTimeout(() => {
					if (idx + 1 >= rounds) {
						setFinished(true);
						return;
					}
					const all = shuffle([...PALETTE]).slice(0, 4);
					setRound({
						options: all,
						answer: pick(all),
						idx: idx + 1
					});
					setIdx(idx + 1);
					setChosen(null);
				}, 600);
			};
			const reset = () => {
				const all = shuffle([...PALETTE]).slice(0, 4);
				setRound({
					options: all,
					answer: pick(all),
					idx: 0
				});
				setIdx(0);
				setScore(0);
				setFinished(false);
				setChosen(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "辨色",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"第 ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: idx + 1 }),
							"/",
							rounds
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["对 ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] })]
					}),
					finished ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: `${rounds} 轮对 ${score}`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.huge,
							style: { color: round.answer },
							children: "颜色"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							children: round.options.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => choose(c),
								disabled: chosen !== null,
								style: {
									width: "60px",
									height: "60px",
									borderRadius: "8px",
									background: c,
									cursor: "pointer",
									border: chosen === c ? "3px solid #fff" : "3px solid transparent"
								},
								"aria-label": `color ${i}`
							}, i))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.hint,
							children: "点击与文字颜色匹配的色块"
						})
					] })
				]
			});
		}
		/** Slot machine: spin 3 reels, win on triple match. */
		function Slots({ symbols, credits, onClose }) {
			const [reels, setReels] = (0, react.useState)(() => [
				symbols[0],
				symbols[0],
				symbols[0]
			]);
			const [bal, setBal] = (0, react.useState)(credits);
			const [spinning, setSpinning] = (0, react.useState)(false);
			const [msg, setMsg] = (0, react.useState)(null);
			const spin = () => {
				if (spinning || bal < 1) return;
				setSpinning(true);
				setBal((b) => b - 1);
				setMsg(null);
				const next = [
					pick(symbols),
					pick(symbols),
					pick(symbols)
				];
				setReels(next);
				window.setTimeout(() => {
					setSpinning(false);
					if (next[0] === next[1] && next[1] === next[2]) {
						const win = 50;
						setBal((b) => b + win);
						setMsg(`三连！+${win}`);
					} else if (next[0] === next[1] || next[1] === next[2] || next[0] === next[2]) {
						const win = 2;
						setBal((b) => b + win);
						setMsg(`小奖 +${win}`);
					} else setMsg("再来一次");
				}, 600);
			};
			const reset = () => {
				setBal(credits);
				setReels([
					symbols[0],
					symbols[0],
					symbols[0]
				]);
				setMsg(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "老虎机",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["余额: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: bal })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.row,
						children: reels.map((s, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: {
								width: "60px",
								height: "80px",
								background: "#1a1d24",
								borderRadius: "8px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								fontSize: "32px",
								opacity: spinning ? .4 : 1
							},
							children: s
						}, i))
					}),
					msg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.result,
						children: msg
					}),
					bal < 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "lose",
						text: "破产！"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "重置"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: spin,
						disabled: spinning,
						children: "投 1 旋转"
					})
				]
			});
		}
		const BJ_RANKS = [
			"A",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9",
			"10",
			"J",
			"Q",
			"K"
		];
		const BJ_SUITS = [
			"♠",
			"♥",
			"♦",
			"♣"
		];
		function cardValue(r) {
			if (r === "A") return 11;
			if (r === "K" || r === "Q" || r === "J") return 10;
			return Number.parseInt(r, 10);
		}
		function bjScore(cards) {
			let sum = 0;
			let aces = 0;
			for (const c of cards) {
				sum += cardValue(c.r);
				if (c.r === "A") aces++;
			}
			while (sum > 21 && aces > 0) {
				sum -= 10;
				aces--;
			}
			return sum;
		}
		function drawCard() {
			return {
				r: pick(BJ_RANKS),
				s: pick(BJ_SUITS)
			};
		}
		/** Blackjack vs dealer. */
		function Blackjack({ credits, onClose }) {
			const [bal, setBal] = (0, react.useState)(credits);
			const [player, setPlayer] = (0, react.useState)([]);
			const [dealer, setDealer] = (0, react.useState)([]);
			const [phase, setPhase] = (0, react.useState)("idle");
			const [msg, setMsg] = (0, react.useState)(null);
			const start = () => {
				if (bal < 1) return;
				setBal((b) => b - 1);
				const p = [drawCard(), drawCard()];
				const d = [drawCard(), drawCard()];
				setPlayer(p);
				setDealer(d);
				if (bjScore(p) === 21) {
					setPhase("done");
					setMsg("Blackjack! +3");
					setBal((b) => b + 3);
				} else {
					setPhase("player");
					setMsg(null);
				}
			};
			const hit = () => {
				if (phase !== "player") return;
				const p = [...player, drawCard()];
				setPlayer(p);
				const s = bjScore(p);
				if (s > 21) {
					setPhase("done");
					setMsg("爆牌");
				} else if (s === 21) stand(p);
			};
			const stand = (p = player) => {
				if (phase !== "player") return;
				setPhase("dealer");
				let d = [...dealer];
				while (bjScore(d) < 17) d = [...d, drawCard()];
				setDealer(d);
				const ps = bjScore(p);
				const ds = bjScore(d);
				let payout = 0;
				let m = "";
				if (ds > 21 || ps > ds) {
					payout = 2;
					m = "你赢了 +2";
				} else if (ps === ds) {
					payout = 1;
					m = "平局 +1";
				} else m = "庄家赢";
				if (payout > 0) setBal((b) => b + payout);
				setMsg(m);
				setPhase("done");
			};
			const reset = () => {
				setBal(credits);
				setPlayer([]);
				setDealer([]);
				setPhase("idle");
				setMsg(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "21点",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["余额: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: bal })] })
					}),
					phase !== "idle" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.col,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.hint,
							children: [
								"庄家 (",
								phase === "dealer" || phase === "done" ? bjScore(dealer) : "?",
								")"
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							children: dealer.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: classMap$1.tag,
								style: {
									fontSize: "20px",
									padding: "4px 10px"
								},
								children: [c.s, c.r]
							}, i))
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.col,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.hint,
							children: [
								"你 (",
								bjScore(player),
								")"
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							children: player.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: classMap$1.tag,
								style: {
									fontSize: "20px",
									padding: "4px 10px"
								},
								children: [c.s, c.r]
							}, i))
						})]
					})] }),
					msg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: msg.includes("赢") || msg.includes("Blackjack") ? "win" : msg.includes("平") ? "info" : "lose",
						text: msg
					}),
					phase === "idle" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: start,
						disabled: bal < 1,
						children: "投 1 开始"
					}),
					phase === "player" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: hit,
							children: "要牌"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn + " " + classMap$1.secondary,
							onClick: () => stand(),
							children: "停牌"
						})]
					}),
					phase === "done" && bal >= 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: start,
						children: "再来一局"
					}),
					phase === "done" && bal < 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "重置"
					})
				]
			});
		}
		/** Card high/low guess game. */
		function HighLow({ credits, onClose }) {
			const [bal, setBal] = (0, react.useState)(credits);
			const [card, setCard] = (0, react.useState)(null);
			const [msg, setMsg] = (0, react.useState)(null);
			const [streak, setStreak] = (0, react.useState)(0);
			const start = () => {
				if (bal < 1) return;
				setBal((b) => b - 1);
				setCard(drawCard());
				setMsg(null);
				setStreak(0);
			};
			const guess = (g) => {
				if (card === null) return;
				const next = drawCard();
				const cur = cardValue(card.r);
				const nxt = cardValue(next.r);
				const correct = g === "higher" ? nxt > cur : nxt < cur;
				setCard(next);
				if (correct) {
					setStreak((s) => s + 1);
					setBal((b) => b + 1);
					setMsg(`对！连胜 ${streak + 1}`);
				} else {
					setMsg("错了");
					setStreak(0);
				}
			};
			const reset = () => {
				setBal(credits);
				setCard(null);
				setMsg(null);
				setStreak(0);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: "大小猜牌",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["余额: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: bal })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["连胜: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: streak })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.huge,
						children: card === null ? "—" : `${card.s}${card.r}`
					}),
					msg !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.result,
						children: msg
					}),
					card === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: start,
						disabled: bal < 1,
						children: "投 1 抽牌"
					}) : bal < 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "lose",
						text: "破产！"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "重置"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => guess("higher"),
							children: "更大 ↑"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn + " " + classMap$1.secondary,
							onClick: () => guess("lower"),
							children: "更小 ↓"
						})]
					})
				]
			});
		}
		/** War card game: higher card wins. */
		function War({ rounds, onClose }) {
			const [round, setRound] = (0, react.useState)(0);
			const [pCard, setPCard] = (0, react.useState)(null);
			const [dCard, setDCard] = (0, react.useState)(null);
			const [pScore, setPScore] = (0, react.useState)(0);
			const [dScore, setDScore] = (0, react.useState)(0);
			const [done, setDone] = (0, react.useState)(false);
			const play = () => {
				const p = drawCard();
				const d = drawCard();
				setPCard(p);
				setDCard(d);
				if (cardValue(p.r) > cardValue(d.r)) setPScore((s) => s + 1);
				else if (cardValue(p.r) < cardValue(d.r)) setDScore((s) => s + 1);
				const r = round + 1;
				setRound(r);
				if (r >= rounds) setDone(true);
			};
			const reset = () => {
				setRound(0);
				setPCard(null);
				setDCard(null);
				setPScore(0);
				setDScore(0);
				setDone(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: `战争 ${rounds} 轮`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["你: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: pScore })] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["庄: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: dScore })] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								"第 ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: round }),
								"/",
								rounds
							] })
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.col,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.hint,
								children: "你"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.huge,
								children: pCard === null ? "—" : `${pCard.s}${pCard.r}`
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.col,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.hint,
								children: "庄"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.huge,
								children: dCard === null ? "—" : `${dCard.s}${dCard.r}`
							})]
						})]
					}),
					done ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: pScore > dScore ? "win" : pScore < dScore ? "lose" : "info",
						text: pScore > dScore ? "你赢了！" : pScore < dScore ? "庄家赢" : "平局"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: play,
						disabled: done,
						children: "抽牌"
					})
				]
			});
		}
		/** Idle clicker with upgrade threshold. */
		function CatClicker({ emoji, name, onClose }) {
			const [count, setCount] = (0, react.useState)(0);
			const [perClick, setPerClick] = (0, react.useState)(1);
			const upgradeCost = 10 + perClick * 5;
			const click = () => setCount((c) => c + perClick);
			const upgrade = () => {
				if (count < upgradeCost) return;
				setCount((c) => c - upgradeCost);
				setPerClick((p) => p + 1);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: name,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["总数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: count })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["每次: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: perClick })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						style: {
							fontSize: "48px",
							padding: "20px"
						},
						onClick: click,
						children: emoji
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: classMap$1.btn + " " + classMap$1.secondary,
						onClick: upgrade,
						disabled: count < upgradeCost,
						children: [
							"升级 (花费 ",
							upgradeCost,
							")"
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.hint,
						children: [
							"点击 ",
							emoji,
							" 累计计数，升级提高每次产出"
						]
					})
				]
			});
		}
		//#endregion
		//#region src/client/games/mini/engines-strategy.tsx
		/**
		* Strategy/puzzle mini-game engines — sliding tiles, peg solitaire, lights
		* out, water-pouring, 24-game, knight's tour, mastermind, simon, etc.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/mini/engines-strategy
		*/
		function Header$1({ title, onClose, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.header,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
						className: classMap$1.title,
						children: title
					}),
					children,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.closeBtn,
						onClick: onClose,
						"aria-label": "close",
						children: "✕"
					})
				]
			});
		}
		function Banner$1({ kind, text }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: `${classMap$1.banner} ${classMap$1[kind]}`,
				children: text
			});
		}
		/** Tic-tac-toe on NxN board; first to winLen in a row wins. */
		function TicTacToe({ size, winLen, ai, onClose }) {
			const [board, setBoard] = (0, react.useState)(() => Array(size * size).fill(null));
			const [turn, setTurn] = (0, react.useState)("X");
			const [winner, setWinner] = (0, react.useState)(null);
			const checkWin = (b, lastIdx) => {
				const v = b[lastIdx];
				if (v === null || v === void 0) return null;
				const r = Math.floor(lastIdx / size);
				const c = lastIdx % size;
				for (const [dr, dc] of [
					[0, 1],
					[1, 0],
					[1, 1],
					[1, -1]
				]) {
					let cnt = 1;
					for (let i = 1; i < winLen; i++) {
						const nr = r + dr * i;
						const nc = c + dc * i;
						if (nr < 0 || nr >= size || nc < 0 || nc >= size) break;
						if (b[nr * size + nc] !== v) break;
						cnt++;
					}
					for (let i = 1; i < winLen; i++) {
						const nr = r - dr * i;
						const nc = c - dc * i;
						if (nr < 0 || nr >= size || nc < 0 || nc >= size) break;
						if (b[nr * size + nc] !== v) break;
						cnt++;
					}
					if (cnt >= winLen) return v;
				}
				if (b.every((x) => x !== null)) return "draw";
				return null;
			};
			const place = (i, mark) => {
				if (board[i] !== null || winner !== null) return false;
				const next = [...board];
				next[i] = mark;
				setBoard(next);
				const w = checkWin(next, i);
				if (w !== null) {
					setWinner(w);
					return true;
				}
				setTurn(mark === "X" ? "O" : "X");
				return true;
			};
			(0, react.useEffect)(() => {
				if (ai && turn === "O" && winner === null) {
					const empties = board.map((v, i) => v === null ? i : -1).filter((i) => i >= 0);
					if (empties.length > 0) {
						const t = window.setTimeout(() => place(pick(empties), "O"), 400);
						return () => window.clearTimeout(t);
					}
				}
			}, [
				ai,
				turn,
				winner,
				board
			]);
			const click = (i) => {
				if (ai && turn === "O") return;
				place(i, "X");
			};
			const reset = () => {
				setBoard(Array(size * size).fill(null));
				setTurn("X");
				setWinner(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `${size}×${size} 井字棋`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: winner === null ? `轮到 ${turn}` : winner === "draw" ? "平局" : `${winner} 胜` })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(240px, 70vw)"
						},
						children: board.map((v, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.cell} ${v === "X" ? classMap$1.x : v === "O" ? classMap$1.o : ""}`,
							onClick: () => click(i),
							disabled: v !== null || winner !== null || ai && turn === "O",
							children: v ?? ""
						}, i))
					}),
					winner !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.hint,
						children: [
							ai ? "对 AI（随机）" : "双人对战",
							" · ",
							winLen,
							" 连胜"
						]
					})
				]
			});
		}
		/** Memory match: find N pairs. */
		function Memory({ pairs, emojiSet, onClose }) {
			const [deck, setDeck] = (0, react.useState)(() => {
				const chosen = shuffle([...emojiSet]).slice(0, pairs);
				return shuffle([...chosen, ...chosen]);
			});
			const [flipped, setFlipped] = (0, react.useState)([]);
			const [matched, setMatched] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [moves, setMoves] = (0, react.useState)(0);
			const won = matched.size === deck.length;
			const flip = (i) => {
				if (matched.has(i)) return;
				if (flipped.length === 2) return;
				if (flipped.includes(i)) return;
				const next = [...flipped, i];
				setFlipped(next);
				if (next.length === 2) {
					setMoves((m) => m + 1);
					const a = next[0];
					const b = next[1];
					if (deck[a] === deck[b]) {
						const nm = new Set(matched);
						nm.add(a);
						nm.add(b);
						setMatched(nm);
						setFlipped([]);
					} else window.setTimeout(() => setFlipped([]), 800);
				}
			};
			const reset = () => {
				const chosen = shuffle([...emojiSet]).slice(0, pairs);
				setDeck(shuffle([...chosen, ...chosen]));
				setFlipped([]);
				setMatched(/* @__PURE__ */ new Set());
				setMoves(0);
			};
			const cols = Math.ceil(Math.sqrt(deck.length));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `记忆翻牌 ${pairs} 对`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"已配: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: matched.size / 2 }),
							"/",
							pairs
						] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${cols}, 1fr)`,
							width: "min(320px, 80vw)"
						},
						children: deck.map((emoji, i) => {
							const shown = flipped.includes(i) || matched.has(i);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.cell} ${shown ? classMap$1.on : ""}`,
								onClick: () => flip(i),
								style: { fontSize: "20px" },
								children: shown ? emoji : "?"
							}, i);
						})
					}),
					won && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `完成！用了 ${moves} 步`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] })
				]
			});
		}
		/** Simon memory sequence game. */
		function Simon({ rounds, onClose }) {
			const COLORS = [
				{
					id: 0,
					color: "#e74c3c",
					tone: "329.63"
				},
				{
					id: 1,
					color: "#2ecc71",
					tone: "261.63"
				},
				{
					id: 2,
					color: "#3498db",
					tone: "392.00"
				},
				{
					id: 3,
					color: "#f1c40f",
					tone: "440.00"
				}
			];
			const [seq, setSeq] = (0, react.useState)([]);
			const [userIdx, setUserIdx] = (0, react.useState)(0);
			const [active, setActive] = (0, react.useState)(null);
			const [playing, setPlaying] = (0, react.useState)(false);
			const [done, setDone] = (0, react.useState)(null);
			const [started, setStarted] = (0, react.useState)(false);
			const playSequence = (0, react.useCallback)(async (s) => {
				setPlaying(true);
				for (const id of s) {
					await new Promise((r) => window.setTimeout(r, 350));
					setActive(id);
					await new Promise((r) => window.setTimeout(r, 500));
					setActive(null);
				}
				setPlaying(false);
			}, []);
			const next = (0, react.useCallback)(async () => {
				const s = [...seq, randInt(0, 3)];
				setSeq(s);
				setUserIdx(0);
				await playSequence(s);
			}, [seq, playSequence]);
			const start = (0, react.useCallback)(async () => {
				setStarted(true);
				setDone(null);
				setSeq([]);
				const s = [randInt(0, 3)];
				setSeq(s);
				setUserIdx(0);
				await playSequence(s);
			}, [playSequence]);
			const tap = (id) => {
				if (playing || done !== null) return;
				setActive(id);
				window.setTimeout(() => setActive(null), 200);
				if (seq[userIdx] !== id) {
					setDone("lose");
					return;
				}
				const nextIdx = userIdx + 1;
				if (nextIdx >= seq.length) {
					if (seq.length >= rounds) setDone("win");
					else window.setTimeout(() => {
						next();
					}, 600);
				} else setUserIdx(nextIdx);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: "西蒙记忆",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"回合: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: seq.length }),
							"/",
							rounds
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: {
								width: "min(280px, 75vw)",
								aspectRatio: "1",
								display: "grid",
								gridTemplateColumns: "1fr 1fr",
								gap: "6px"
							},
							children: COLORS.map((c) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => tap(c.id),
								disabled: playing || done !== null || !started,
								style: {
									background: c.color,
									opacity: active === c.id ? 1 : .45,
									border: "none",
									borderRadius: "8px",
									cursor: "pointer",
									transition: "opacity 0.1s ease"
								},
								"aria-label": `simon ${c.id}`
							}, c.id))
						})
					}),
					done === "win" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `通关！${rounds} 回合全过`
					}),
					done === "lose" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "lose",
						text: `失败于第 ${seq.length} 回合`
					}),
					(done !== null || !started) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: () => void start(),
						children: started ? "再来" : "开始"
					}),
					started && done === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: playing ? "记住顺序…" : "按顺序点击"
					})
				]
			});
		}
		/** Lights Out puzzle: toggle cells to turn all off. */
		function LightsOut({ size, scrambleMoves, onClose }) {
			const total = size * size;
			const make = () => {
				const b = new Array(total).fill(false);
				for (let i = 0; i < scrambleMoves; i++) applyToggle(b, randInt(0, total - 1));
				return b;
			};
			function applyToggle(b, idx) {
				const r = Math.floor(idx / size);
				const c = idx % size;
				const toggle = (rr, cc) => {
					if (rr < 0 || rr >= size || cc < 0 || cc >= size) return;
					b[rr * size + cc] = !b[rr * size + cc];
				};
				toggle(r, c);
				toggle(r - 1, c);
				toggle(r + 1, c);
				toggle(r, c - 1);
				toggle(r, c + 1);
			}
			const [board, setBoard] = (0, react.useState)(make);
			const [moves, setMoves] = (0, react.useState)(0);
			const won = board.every((v) => !v);
			const click = (i) => {
				if (won) return;
				const next = [...board];
				applyToggle(next, i);
				setBoard(next);
				setMoves((m) => m + 1);
			};
			const reset = () => {
				setBoard(make());
				setMoves(0);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `熄灯 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: board.map((on, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.cell} ${on ? classMap$1.on : classMap$1.off}`,
							onClick: () => click(i),
							disabled: won
						}, i))
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `完成！${moves} 步`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					})
				]
			});
		}
		/** NxN sliding puzzle. */
		function SlidePuzzle({ size, onClose }) {
			const total = size * size;
			const make = () => {
				const arr = range(total - 1).map((i) => i + 1);
				arr.push(0);
				for (let i = 0; i < 200; i++) {
					const zero = arr.indexOf(0);
					const r = Math.floor(zero / size);
					const c = zero % size;
					const moves = [];
					if (r > 0) moves.push(zero - size);
					if (r < size - 1) moves.push(zero + size);
					if (c > 0) moves.push(zero - 1);
					if (c < size - 1) moves.push(zero + 1);
					const sw = pick(moves);
					const tmp = arr[zero];
					arr[zero] = arr[sw];
					arr[sw] = tmp;
				}
				return arr;
			};
			const [board, setBoard] = (0, react.useState)(make);
			const [moves, setMoves] = (0, react.useState)(0);
			const won = board.every((v, i) => i === total - 1 ? v === 0 : v === i + 1);
			const click = (i) => {
				if (won) return;
				const zero = board.indexOf(0);
				const r = Math.floor(i / size);
				const c = i % size;
				const zr = Math.floor(zero / size);
				const zc = zero % size;
				if (Math.abs(r - zr) + Math.abs(c - zc) !== 1) return;
				const next = [...board];
				next[zero] = next[i];
				next[i] = 0;
				setBoard(next);
				setMoves((m) => m + 1);
			};
			const reset = () => {
				setBoard(make());
				setMoves(0);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `数字华容道 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: board.map((v, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.cell} ${v === 0 ? classMap$1.empty : ""}`,
							onClick: () => click(i),
							disabled: v === 0,
							children: v === 0 ? "" : v
						}, i))
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `完成！${moves} 步`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					})
				]
			});
		}
		/** Cross peg solitaire (simplified to NxN with hole in middle). */
		function Peg({ size, onClose }) {
			const make = () => {
				const b = new Array(size * size).fill("peg");
				const mid = Math.floor(size / 2);
				b[mid * size + mid] = "hole";
				return b;
			};
			const [board, setBoard] = (0, react.useState)(make);
			const [sel, setSel] = (0, react.useState)(null);
			const pegCount = board.filter((c) => c === "peg").length;
			const won = pegCount === 1;
			const adjacentHole = (from, dir) => {
				const r = Math.floor(from / size);
				const c = from % size;
				const mid_r = r + dir[0];
				const mid_c = c + dir[1];
				const end_r = r + 2 * dir[0];
				const end_c = c + 2 * dir[1];
				if (mid_r < 0 || mid_r >= size || mid_c < 0 || mid_c >= size) return null;
				if (end_r < 0 || end_r >= size || end_c < 0 || end_c >= size) return null;
				const mid = mid_r * size + mid_c;
				const end = end_r * size + end_c;
				if (board[mid] !== "peg" || board[end] !== "hole") return null;
				return {
					jump: mid,
					land: end
				};
			};
			const click = (i) => {
				if (won) return;
				if (board[i] !== "peg") return;
				if (sel === null) {
					setSel(i);
					return;
				}
				if (sel === i) {
					setSel(null);
					return;
				}
				for (const d of [
					[-1, 0],
					[1, 0],
					[0, -1],
					[0, 1]
				]) {
					const res = adjacentHole(sel, d);
					if (res !== null && res.land === i) {
						const next = [...board];
						next[sel] = "hole";
						next[res.jump] = "hole";
						next[i] = "peg";
						setBoard(next);
						setSel(null);
						return;
					}
				}
				setSel(i);
			};
			const reset = () => {
				setBoard(make());
				setSel(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `独立钻石 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["剩余: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: pegCount })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: board.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.cell} ${sel === i ? classMap$1.flag : ""}`,
							onClick: () => click(i),
							style: c === "peg" ? { background: "#4a9eff" } : c === "hole" ? { background: "#1a1d24" } : {
								background: "transparent",
								border: "none",
								cursor: "default"
							},
							children: c === "peg" ? "●" : ""
						}, i))
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: "完美！只剩一颗"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "选一颗，跳过相邻珠子到空位（吃掉中间）"
					})
				]
			});
		}
		/** Mastermind codebreaker. */
		function Mastermind({ length, colors, guesses, onClose }) {
			const [answer, setAnswer] = (0, react.useState)(() => Array.from({ length }, () => randInt(0, colors - 1)));
			const [history, setHistory] = (0, react.useState)([]);
			const [current, setCurrent] = (0, react.useState)(() => new Array(length).fill(-1));
			const [done, setDone] = (0, react.useState)(null);
			const evaluate = (guess) => {
				let black = 0;
				let white = 0;
				const aPool = /* @__PURE__ */ new Map();
				const gPool = /* @__PURE__ */ new Map();
				for (let i = 0; i < length; i++) if (guess[i] === answer[i]) black++;
				else {
					aPool.set(answer[i], (aPool.get(answer[i]) ?? 0) + 1);
					gPool.set(guess[i], (gPool.get(guess[i]) ?? 0) + 1);
				}
				for (const [k, v] of gPool) {
					const av = aPool.get(k) ?? 0;
					white += Math.min(v, av);
				}
				return {
					black,
					white
				};
			};
			const setColor = (i, c) => {
				if (done !== null) return;
				const next = [...current];
				next[i] = c;
				setCurrent(next);
			};
			const submit = () => {
				if (current.some((c) => c === -1)) return;
				const r = evaluate(current);
				const next = [...history, {
					guess: [...current],
					...r
				}];
				setHistory(next);
				if (r.black === length) {
					setDone("win");
					return;
				}
				if (next.length >= guesses) {
					setDone("lose");
					return;
				}
				setCurrent(new Array(length).fill(-1));
			};
			const reset = () => {
				setAnswer(Array.from({ length }, () => randInt(0, colors - 1)));
				setHistory([]);
				setCurrent(new Array(length).fill(-1));
				setDone(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `大师码 ${length}位${colors}色`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"已猜: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: history.length }),
							"/",
							guesses
						] })
					}),
					history.map((h, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						style: {
							justifyContent: "space-between",
							padding: "4px 8px",
							background: "#1a1d24",
							borderRadius: "6px"
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							style: { gap: "4px" },
							children: h.guess.map((c, j) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: {
								width: "20px",
								height: "20px",
								borderRadius: "50%",
								background: PALETTE[c]
							} }, j))
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: { fontSize: "11px" },
							children: [
								"黑 ",
								h.black,
								" · 白 ",
								h.white
							]
						})]
					}, i)),
					done === null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							style: { gap: "6px" },
							children: current.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setColor(i, (c + 1) % colors),
								style: {
									width: "32px",
									height: "32px",
									borderRadius: "6px",
									background: c === -1 ? "#1a1d24" : PALETTE[c],
									border: "1px solid #2a2d36",
									cursor: "pointer"
								}
							}, i))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.hint,
							children: "点击切换颜色"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: submit,
								disabled: current.some((c) => c === -1),
								children: "提交"
							})
						})
					] }),
					done === "win" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `破解！用了 ${history.length} 次`
					}),
					done === "lose" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "lose",
						text: `失败！答案是 ${answer.join(" ")}`
					}),
					done !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "黑=对色对位 · 白=对色错位"
					})
				]
			});
		}
		/** Make 24 from 4 numbers using +, -, *, /. */
		function TwentyFour({ rounds, onClose }) {
			const makeNums = () => {
				for (let i = 0; i < 100; i++) {
					const nums = Array.from({ length: 4 }, () => randInt(1, 13));
					if (solve24(nums)) return nums;
				}
				return [
					3,
					3,
					8,
					8
				];
			};
			const [round, setRound] = (0, react.useState)(0);
			const [nums, setNums] = (0, react.useState)(makeNums);
			const [input, setInput] = (0, react.useState)("");
			const [correct, setCorrect] = (0, react.useState)(0);
			const [revealed, setRevealed] = (0, react.useState)(false);
			const [done, setDone] = (0, react.useState)(false);
			const submit = () => {
				let v;
				try {
					const replaced = input.replace(/×/g, "*").replace(/÷/g, "/");
					v = new Function(`return (${replaced})`)();
				} catch {
					setInput("");
					return;
				}
				if (Math.abs(v - 24) < 1e-6) {
					setCorrect((c) => c + 1);
					setRevealed(true);
				} else setInput("");
			};
			const next = () => {
				if (round + 1 >= rounds) {
					setDone(true);
					return;
				}
				setRound(round + 1);
				setNums(makeNums());
				setInput("");
				setRevealed(false);
			};
			const reset = () => {
				setRound(0);
				setNums(makeNums());
				setInput("");
				setCorrect(0);
				setRevealed(false);
				setDone(false);
			};
			if (done) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: "算24点",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "info",
						text: `${rounds} 轮答对 ${correct} 轮`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `算24点 第${round + 1}/${rounds}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.row,
						style: { gap: "12px" },
						children: nums.map((n, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.huge,
							style: { fontSize: "32px" },
							children: n
						}, i))
					}),
					revealed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: "答对！"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: next,
						children: round + 1 >= rounds ? "查看结果" : "下一题"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						className: classMap$1.input,
						style: { width: "100%" },
						value: input,
						onChange: (e) => setInput(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter") submit();
						},
						placeholder: "如: (3+3)*8/2",
						autoFocus: true
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: "提交"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.btn} ${classMap$1.secondary}`,
							onClick: () => setRevealed(true),
							children: "放弃"
						})]
					})] })
				]
			});
		}
		/**
		* Classic water-jug puzzle: measure exactly `target` L using jugs whose
		* capacities are given by `caps`. Jugs start empty; actions are fill (faucet),
		* empty (drain) and pour between two jugs. Solvable iff target is a positive
		* multiple of gcd(caps) and not larger than the biggest jug.
		*/
		function Water({ caps, target, onClose }) {
			const make = () => caps.map(() => 0);
			const [state, setState] = (0, react.useState)(make);
			const [sel, setSel] = (0, react.useState)(null);
			const [moves, setMoves] = (0, react.useState)(0);
			const won = state.some((v) => v === target);
			const feasible = canSolveWater(caps, target);
			const apply = (next) => {
				setState(next);
				setMoves((m) => m + 1);
			};
			const pour = (from, to) => {
				if (from === to) return;
				const src = state[from] ?? 0;
				if (src === 0) return;
				const space = (caps[to] ?? 0) - (state[to] ?? 0);
				if (space <= 0) return;
				const amount = Math.min(src, space);
				const next = [...state];
				next[from] = src - amount;
				next[to] = (next[to] ?? 0) + amount;
				apply(next);
			};
			const fill = (i) => {
				if ((state[i] ?? 0) === (caps[i] ?? 0)) return;
				const next = [...state];
				next[i] = caps[i];
				apply(next);
			};
			const empty = (i) => {
				if ((state[i] ?? 0) === 0) return;
				const next = [...state];
				next[i] = 0;
				apply(next);
			};
			const click = (i) => {
				if (won || !feasible) return;
				if (sel === null) {
					setSel(i);
					return;
				}
				if (sel === i) {
					setSel(null);
					return;
				}
				pour(sel, i);
				setSel(null);
			};
			const tool = (fn) => {
				if (sel !== null) fn(sel);
			};
			const reset = () => {
				setState(make());
				setSel(null);
				setMoves(0);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `倒水 目标${target}L`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.row,
						style: {
							gap: "8px",
							alignItems: "flex-end"
						},
						children: caps.map((cap, i) => {
							const v = state[i] ?? 0;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => click(i),
								disabled: !feasible,
								style: {
									width: "44px",
									height: `${v / cap * 120 + 26}px`,
									background: sel === i ? "#4a9eff" : "#3498db",
									border: "2px solid #2a2d36",
									borderRadius: "6px",
									display: "flex",
									flexDirection: "column",
									justifyContent: "flex-end",
									cursor: "pointer",
									color: "#fff",
									fontSize: "12px",
									lineHeight: "1.1"
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [v, "L"] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									style: {
										opacity: .7,
										fontSize: "10px"
									},
									children: [
										"/",
										cap,
										"L"
									]
								})]
							}, i);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								disabled: sel === null || won || !feasible,
								onClick: () => tool(fill),
								children: "灌满"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								disabled: sel === null || won || !feasible,
								onClick: () => tool(empty),
								children: "倒空"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: "重置"
							})
						]
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `完成！${moves} 步`
					}) : sel !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.hint,
						children: [
							"已选 ",
							sel + 1,
							" 号瓶（",
							caps[sel],
							"L）"
						]
					}),
					!feasible && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "info",
						text: "此配置无法量出目标，请选择其他谜题"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "先选源瓶，再选目标瓶倒入；或对已选瓶「灌满 / 倒空」"
					})
				]
			});
		}
		/** Tower of Hanoi. */
		function Hanoi({ disks, onClose }) {
			const [pegs, setPegs] = (0, react.useState)(() => [
				range(disks).map((i) => disks - i).reverse(),
				[],
				[]
			]);
			const [sel, setSel] = (0, react.useState)(null);
			const [moves, setMoves] = (0, react.useState)(0);
			const won = pegs[2].length === disks;
			const minMoves = 2 ** disks - 1;
			const click = (i) => {
				if (won) return;
				if (sel === null) {
					if (pegs[i].length === 0) return;
					setSel(i);
					return;
				}
				if (sel === i) {
					setSel(null);
					return;
				}
				const from = pegs[sel];
				const to = pegs[i];
				if (from.length === 0) {
					setSel(null);
					return;
				}
				const top = from[from.length - 1];
				if (to.length > 0 && to[to.length - 1] < top) {
					setSel(null);
					return;
				}
				const next = pegs.map((p) => [...p]);
				next[i].push(next[sel].pop());
				setPegs(next);
				setSel(null);
				setMoves((m) => m + 1);
			};
			const reset = () => {
				setPegs([
					range(disks).map((i) => disks - i).reverse(),
					[],
					[]
				]);
				setSel(null);
				setMoves(0);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `汉诺塔 ${disks}盘`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["最优: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: minMoves })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.row,
						style: {
							gap: "20px",
							alignItems: "flex-end",
							minHeight: "140px"
						},
						children: pegs.map((p, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => click(i),
							style: {
								width: "90px",
								height: "140px",
								background: "#1a1d24",
								border: sel === i ? "2px solid #4a9eff" : "2px solid #2a2d36",
								borderRadius: "6px",
								display: "flex",
								flexDirection: "column-reverse",
								alignItems: "center",
								padding: "4px",
								cursor: "pointer"
							},
							children: p.map((d, j) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
								width: `${d * 8 + 20}px`,
								height: "12px",
								background: PALETTE[(d - 1) % PALETTE.length],
								borderRadius: "2px",
								marginTop: "2px"
							} }, j))
						}, i))
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `完成！${moves} 步（最优 ${minMoves}）`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					})
				]
			});
		}
		/** Connect-4 drop game. */
		function Connect4({ cols, rows, ai, onClose }) {
			const [board, setBoard] = (0, react.useState)(() => new Array(cols * rows).fill(null));
			const [turn, setTurn] = (0, react.useState)("R");
			const [winner, setWinner] = (0, react.useState)(null);
			const dropIn = (col, mark, b) => {
				for (let r = rows - 1; r >= 0; r--) {
					const idx = r * cols + col;
					if (b[idx] === null) {
						const next = [...b];
						next[idx] = mark;
						return {
							ok: true,
							next,
							lastIdx: idx
						};
					}
				}
				return {
					ok: false,
					next: b,
					lastIdx: -1
				};
			};
			const checkWin = (b, lastIdx) => {
				const v = b[lastIdx];
				if (v === null || v === void 0) return null;
				const r = Math.floor(lastIdx / cols);
				const c = lastIdx % cols;
				for (const [dr, dc] of [
					[0, 1],
					[1, 0],
					[1, 1],
					[1, -1]
				]) {
					let cnt = 1;
					for (let i = 1; i < 4; i++) {
						const nr = r + dr * i;
						const nc = c + dc * i;
						if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) break;
						if (b[nr * cols + nc] !== v) break;
						cnt++;
					}
					for (let i = 1; i < 4; i++) {
						const nr = r - dr * i;
						const nc = c - dc * i;
						if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) break;
						if (b[nr * cols + nc] !== v) break;
						cnt++;
					}
					if (cnt >= 4) return v;
				}
				if (b.every((x) => x !== null)) return "draw";
				return null;
			};
			const play = (col, mark) => {
				if (winner !== null) return;
				const { ok, next, lastIdx } = dropIn(col, mark, board);
				if (!ok) return;
				setBoard(next);
				const w = checkWin(next, lastIdx);
				if (w !== null) {
					setWinner(w);
					return;
				}
				setTurn(mark === "R" ? "Y" : "R");
			};
			(0, react.useEffect)(() => {
				if (ai && turn === "Y" && winner === null) {
					const t = window.setTimeout(() => {
						let col;
						do
							col = randInt(0, cols - 1);
						while (board[col] !== null && board.some((v, i) => i % cols < cols && v === null));
						play(col, "Y");
					}, 400);
					return () => window.clearTimeout(t);
				}
			}, [
				ai,
				turn,
				winner,
				board,
				cols
			]);
			const click = (col) => {
				if (ai && turn === "Y") return;
				play(col, "R");
			};
			const reset = () => {
				setBoard(new Array(cols * rows).fill(null));
				setTurn("R");
				setWinner(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `四连棋 ${cols}×${rows}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: winner === null ? `轮到 ${turn === "R" ? "红" : "黄"}` : winner === "draw" ? "平局" : `${winner === "R" ? "红" : "黄"} 胜` })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${cols}, 1fr)`,
							width: "min(320px, 80vw)",
							gap: "2px"
						},
						children: board.map((v, i) => {
							const col = i % cols;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.cell,
								onClick: () => click(col),
								disabled: winner !== null || ai && turn === "Y",
								style: {
									background: "#1a1d24",
									border: "1px solid #2a2d36",
									borderRadius: "50%",
									color: v === "R" ? "#e74c3c" : v === "Y" ? "#f1c40f" : "#444",
									fontSize: "20px"
								},
								children: v !== null ? "●" : "○"
							}, i);
						})
					}),
					winner !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})
				]
			});
		}
		/** Knight's tour puzzle: visit every square. */
		function Knight({ size, onClose }) {
			const [pos, setPos] = (0, react.useState)(null);
			const [visited, setVisited] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const won = visited.size === size * size;
			const canMove = (r, c) => {
				if (pos === null) return !visited.has(`${r},${c}`);
				const dr = Math.abs(r - pos.r);
				const dc = Math.abs(c - pos.c);
				return !visited.has(`${r},${c}`) && (dr === 2 && dc === 1 || dr === 1 && dc === 2);
			};
			const click = (r, c) => {
				if (won) return;
				if (!canMove(r, c)) return;
				setPos({
					r,
					c
				});
				setVisited((prev) => /* @__PURE__ */ new Set([...prev, `${r},${c}`]));
			};
			const reset = () => {
				setPos(null);
				setVisited(/* @__PURE__ */ new Set());
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `骑士巡游 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"已走: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: visited.size }),
							"/",
							size * size
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: range(size * size).map((i) => {
							const r = Math.floor(i / size);
							const c = i % size;
							const isHere = pos !== null && pos.r === r && pos.c === c;
							const isVisited = visited.has(`${r},${c}`);
							const isLegal = canMove(r, c);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.cell,
								onClick: () => click(r, c),
								disabled: won,
								style: {
									background: isHere ? "#4a9eff" : isVisited ? "#2ecc71" : isLegal ? "#2a2d46" : "#1a1d24",
									color: "#fff",
									cursor: isLegal || pos === null ? "pointer" : "default"
								},
								children: isHere ? "♞" : ""
							}, i);
						})
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: "完成巡游！"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "点击起点 → 按 L 字走遍所有格子"
					})
				]
			});
		}
		/** Minesweeper. */
		function Mines({ size, mines, onClose }) {
			const make = () => {
				const b = new Array(size * size).fill(0).map(() => ({
					mine: false,
					revealed: false,
					flagged: false,
					count: 0
				}));
				let placed = 0;
				while (placed < mines) {
					const i = randInt(0, size * size - 1);
					if (b[i].mine) continue;
					b[i].mine = true;
					placed++;
				}
				for (let i = 0; i < size * size; i++) {
					if (b[i].mine) continue;
					const r = Math.floor(i / size);
					const c = i % size;
					let count = 0;
					for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
						const nr = r + dr;
						const nc = c + dc;
						if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
						if (b[nr * size + nc].mine) count++;
					}
					b[i].count = count;
				}
				return b;
			};
			const [board, setBoard] = (0, react.useState)(make);
			const [done, setDone] = (0, react.useState)(null);
			const reveal = (idx, b) => {
				if (b[idx].revealed || b[idx].flagged) return b;
				const next = b.map((x) => ({ ...x }));
				const stack = [idx];
				while (stack.length > 0) {
					const cur = stack.pop();
					const cell = next[cur];
					if (cell.revealed || cell.flagged) continue;
					cell.revealed = true;
					if (cell.count === 0 && !cell.mine) {
						const cr = Math.floor(cur / size);
						const cc = cur % size;
						for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
							const nr = cr + dr;
							const nc = cc + dc;
							if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
							stack.push(nr * size + nc);
						}
					}
				}
				return next;
			};
			const click = (i) => {
				if (done !== null) return;
				if (board[i].flagged) return;
				if (board[i].mine) {
					const next = board.map((x) => ({
						...x,
						revealed: x.mine ? true : x.revealed
					}));
					setBoard(next);
					setDone("lose");
					return;
				}
				const next = reveal(i, board);
				setBoard(next);
				if (next.every((c) => c.mine || c.revealed)) setDone("win");
			};
			const flag = (i, e) => {
				e.preventDefault();
				if (done !== null || board[i].revealed) return;
				const next = [...board];
				next[i] = {
					...next[i],
					flagged: !next[i].flagged
				};
				setBoard(next);
			};
			const reset = () => {
				setBoard(make());
				setDone(null);
			};
			const flags = board.filter((c) => c.flagged).length;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `扫雷 ${mines}雷`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"旗: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: flags }),
							"/",
							mines
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: board.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.cell} ${c.revealed ? c.mine ? classMap$1.mine : c.count === 0 ? classMap$1.empty : "" : ""} ${c.flagged ? classMap$1.flag : ""}`,
							onClick: () => click(i),
							onContextMenu: (e) => flag(i, e),
							disabled: done !== null,
							children: c.revealed ? c.mine ? "💣" : c.count > 0 ? c.count : "" : c.flagged ? "🚩" : ""
						}, i))
					}),
					done !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: done,
						text: done === "win" ? "通关！" : "踩雷了"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "左键揭示 · 右键插旗"
					})
				]
			});
		}
		/** Small sudoku (4 or 6 size). */
		function Sudoku({ size, onClose }) {
			const boxW = size === 4 ? 2 : 3;
			const boxH = size === 4 ? 2 : 2;
			const make = () => {
				const base = [];
				for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
					const v = (r * boxH + Math.floor(r / boxH) + c) % size + 1;
					base.push(v);
				}
				const sol = [...base];
				const hide = /* @__PURE__ */ new Set();
				while (hide.size < size * size / 2) hide.add(randInt(0, size * size - 1));
				return sol.map((v, i) => hide.has(i) ? 0 : v);
			};
			const [puzzle, setPuzzle] = (0, react.useState)(make);
			const [solution] = (0, react.useState)(() => {
				const sol = [];
				for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) sol.push((r * boxH + Math.floor(r / boxH) + c) % size + 1);
				return sol;
			});
			const [user, setUser] = (0, react.useState)(() => [...puzzle]);
			const [sel, setSel] = (0, react.useState)(null);
			const won = user.every((v, i) => v === solution[i]);
			const setVal = (i, v) => {
				if (puzzle[i] !== 0) return;
				const next = [...user];
				next[i] = v;
				setUser(next);
			};
			const reset = () => {
				setPuzzle(make());
				setUser([...puzzle]);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `数独 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: user.map((v, i) => {
							const fixed = puzzle[i] !== 0;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.cell,
								onClick: () => setSel(i),
								style: {
									background: fixed ? "#2a2d36" : sel === i ? "#4a9eff44" : "#1a1d24",
									color: fixed ? "#aaa" : v === solution[i] ? "#4a9eff" : "#e74c3c",
									borderRight: (i % size + 1) % boxW === 0 ? "2px solid #4a9eff" : "1px solid #1a1d24",
									borderBottom: (Math.floor(i / size) + 1) % boxH === 0 ? "2px solid #4a9eff" : "1px solid #1a1d24"
								},
								children: v === 0 ? "" : v
							}, i);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [range(size).map((n) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							style: { minWidth: "36px" },
							onClick: () => sel !== null && setVal(sel, n + 1),
							disabled: sel === null,
							children: n + 1
						}, n)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.btn} ${classMap$1.secondary}`,
							onClick: () => sel !== null && setVal(sel, 0),
							disabled: sel === null,
							children: "清"
						})]
					}),
					won && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: "完成！"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "新局"
					})
				]
			});
		}
		/** Mini nonogram puzzle. */
		function Nonogram({ size, onClose }) {
			const make = () => {
				const b = new Array(size * size).fill(false);
				for (let i = 0; i < size * size; i++) b[i] = Math.random() > .5;
				for (let r = 0; r < size; r++) {
					let has = false;
					for (let c = 0; c < size; c++) if (b[r * size + c]) {
						has = true;
						break;
					}
					if (!has) b[r * size + randInt(0, size - 1)] = true;
				}
				return b;
			};
			const [solution] = (0, react.useState)(make);
			const [marks, setMarks] = (0, react.useState)(() => new Array(size * size).fill(null));
			const rowHints = (0, react.useMemo)(() => {
				const out = [];
				for (let r = 0; r < size; r++) {
					const run = [];
					let cur = 0;
					for (let c = 0; c < size; c++) if (solution[r * size + c]) cur++;
					else {
						if (cur > 0) run.push(cur);
						cur = 0;
					}
					if (cur > 0) run.push(cur);
					out.push(run.length === 0 ? [0] : run);
				}
				return out;
			}, [solution, size]);
			const colHints = (0, react.useMemo)(() => {
				const out = [];
				for (let c = 0; c < size; c++) {
					const run = [];
					let cur = 0;
					for (let r = 0; r < size; r++) if (solution[r * size + c]) cur++;
					else {
						if (cur > 0) run.push(cur);
						cur = 0;
					}
					if (cur > 0) run.push(cur);
					out.push(run.length === 0 ? [0] : run);
				}
				return out;
			}, [solution, size]);
			const cycle = (i) => {
				const cur = marks[i];
				const next = [...marks];
				next[i] = cur === null ? "fill" : cur === "fill" ? "x" : null;
				setMarks(next);
			};
			const won = marks.every((m, i) => m === "fill" === solution[i]);
			const reset = () => setMarks(new Array(size * size).fill(null));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `数织 ${size}×${size}`,
						onClose
					}),
					won && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: "完成！"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "grid",
							gridTemplateColumns: `auto repeat(${size}, 24px)`,
							gap: "2px",
							justifyContent: "center"
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {}),
							colHints.map((h, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									flexDirection: "column",
									fontSize: "10px",
									color: "#aaa",
									textAlign: "center",
									justifyContent: "flex-end"
								},
								children: h.map((n, j) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: n }, j))
							}, `c${i}`)),
							range(size).map((r) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									fontSize: "10px",
									color: "#aaa",
									alignItems: "center",
									gap: "2px",
									justifyContent: "flex-end",
									paddingRight: "4px"
								},
								children: rowHints[r].map((n, j) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: n }, j))
							}, `r${r}`), range(size).map((c) => {
								const i = r * size + c;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => cycle(i),
									style: {
										width: "24px",
										height: "24px",
										padding: 0,
										background: marks[i] === "fill" ? "#4a9eff" : "#1a1d24",
										color: "#888",
										border: "1px solid #2a2d36",
										cursor: "pointer",
										fontSize: "14px"
									},
									children: marks[i] === "x" ? "×" : ""
								}, `cell${i}`);
							})] }))
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "点击循环：空 → 填 → 标记"
					})
				]
			});
		}
		/** Mini 2048. */
		function Game2048({ size, target, onClose }) {
			const empty = () => Array.from({ length: size }, () => new Array(size).fill(0));
			const addTile = (g) => {
				const empties = [];
				for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (g[r][c] === 0) empties.push([r, c]);
				if (empties.length === 0) return g;
				const [r, c] = pick(empties);
				const ng = g.map((row) => [...row]);
				ng[r][c] = Math.random() < .9 ? 2 : 4;
				return ng;
			};
			const make = () => addTile(addTile(empty()));
			const [grid, setGrid] = (0, react.useState)(make);
			const [score, setScore] = (0, react.useState)(0);
			const [won, setWon] = (0, react.useState)(false);
			const [over, setOver] = (0, react.useState)(false);
			const slide = (row) => {
				const filt = row.filter((v) => v !== 0);
				const out = [];
				let gain = 0;
				for (let i = 0; i < filt.length; i++) if (i + 1 < filt.length && filt[i] === filt[i + 1]) {
					const v = filt[i] * 2;
					out.push(v);
					gain += v;
					i++;
				} else out.push(filt[i]);
				while (out.length < size) out.push(0);
				return {
					row: out,
					gain
				};
			};
			const move = (dir) => {
				if (over) return;
				let g = grid.map((r) => [...r]);
				if (dir === "right") g = g.map((r) => r.reverse());
				if (dir === "up") g = g[0].map((_, c) => g.map((r) => r[c]));
				if (dir === "down") g = g[0].map((_, c) => g.map((r) => r[c]).reverse());
				let totalGain = 0;
				let ng = g.map((r) => {
					const s = slide(r);
					totalGain += s.gain;
					return s.row;
				});
				if (dir === "right") ng = ng.map((r) => r.reverse());
				if (dir === "up") ng = ng[0].map((_, c) => ng.map((r) => r[c]));
				if (dir === "down") ng = ng[0].map((_, c) => ng.map((r) => r[c]).reverse());
				if (JSON.stringify(ng) === JSON.stringify(grid)) return;
				ng = addTile(ng);
				setGrid(ng);
				setScore((s) => s + totalGain);
				if (!won && ng.some((r) => r.includes(target))) setWon(true);
				if (!ng.some((row, r) => row.some((v, c) => v === 0 || c + 1 < size && row[c + 1] === v || r + 1 < size && ng[r + 1][c] === v))) setOver(true);
			};
			(0, react.useEffect)(() => {
				const h = (e) => {
					if (e.key === "ArrowLeft") {
						e.preventDefault();
						move("left");
					} else if (e.key === "ArrowRight") {
						e.preventDefault();
						move("right");
					} else if (e.key === "ArrowUp") {
						e.preventDefault();
						move("up");
					} else if (e.key === "ArrowDown") {
						e.preventDefault();
						move("down");
					}
				};
				window.addEventListener("keydown", h);
				return () => window.removeEventListener("keydown", h);
			});
			const reset = () => {
				setGrid(make());
				setScore(0);
				setWon(false);
				setOver(false);
			};
			const color = (v) => v === 0 ? "#1a1d24" : PALETTE[(Math.log2(v) - 1) % PALETTE.length];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `2048 目标${target}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: grid.flat().map((v, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.cell,
							style: {
								background: color(v),
								color: "#fff",
								cursor: "default"
							},
							children: v === 0 ? "" : v
						}, i))
					}),
					won && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `达成 ${target}！`
					}),
					over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "lose",
						text: "无可移动"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => move("up"),
							children: "↑"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.row,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									onClick: () => move("left"),
									children: "←"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									onClick: () => move("down"),
									children: "↓"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									onClick: () => move("right"),
									children: "→"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					})
				]
			});
		}
		/** Place N queens without threats. */
		function NQueens({ size, onClose }) {
			const [queens, setQueens] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const placed = queens.size;
			const won = placed === size;
			const isThreat = (a, b) => {
				const ra = Math.floor(a / size);
				const ca = a % size;
				const rb = Math.floor(b / size);
				const cb = b % size;
				return ra === rb || ca === cb || Math.abs(ra - rb) === Math.abs(ca - cb);
			};
			const conflict = (0, react.useMemo)(() => {
				const arr = [...queens];
				for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) if (isThreat(arr[i], arr[j])) return true;
				return false;
			}, [queens, size]);
			const click = (i) => {
				if (won) return;
				const next = new Set(queens);
				if (next.has(i)) next.delete(i);
				else if (!conflict) {
					if ([...next].some((q) => isThreat(q, i))) return;
					next.add(i);
				} else return;
				setQueens(next);
			};
			const reset = () => setQueens(/* @__PURE__ */ new Set());
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `${size}皇后`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"已放: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: placed }),
							"/",
							size
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: range(size * size).map((i) => {
							const r = Math.floor(i / size);
							const c = i % size;
							const isQueen = queens.has(i);
							const threatened = [...queens].some((q) => q !== i && isThreat(q, i));
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.cell,
								onClick: () => click(i),
								disabled: won,
								style: {
									background: isQueen ? "#4a9eff" : (r + c) % 2 === 0 ? "#1a1d24" : "#232631",
									color: "#fff",
									fontSize: "20px",
									cursor: threatened && !isQueen ? "not-allowed" : "pointer"
								},
								children: isQueen ? "♛" : ""
							}, i);
						})
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: "完成！"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "放 N 个皇后互不攻击"
					})
				]
			});
		}
		/**
		* Hamiltonian-path puzzle: draw a single self-avoiding path that visits every
		* tile exactly once (a "one-stroke" path). Click a tile to extend the path
		* from the last tile; it can only continue onto an adjacent, unvisited tile.
		*/
		function Pathfind({ size, length, onClose }) {
			const [path, setPath] = (0, react.useState)([]);
			const won = path.length === length;
			const last = path[path.length - 1];
			const isAdj = (i) => {
				if (path.length === 0) return true;
				if (path.includes(i)) return false;
				const r = Math.floor(i / size);
				const c = i % size;
				const lr = Math.floor(last / size);
				const lc = last % size;
				return Math.abs(r - lr) + Math.abs(c - lc) === 1;
			};
			const stuck = !won && path.length > 0 && range(size * size).every((i) => !isAdj(i));
			const click = (i) => {
				if (won) return;
				if (!isAdj(i)) return;
				setPath([...path, i]);
			};
			const undo = () => setPath(path.slice(0, -1));
			const reset = () => setPath([]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: `一笔画 ${length}格`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"已走: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: path.length }),
							"/",
							length
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: range(size * size).map((i) => {
							const idx = path.indexOf(i);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.cell,
								onClick: () => click(i),
								disabled: won,
								style: {
									background: idx >= 0 ? "#4a9eff" : isAdj(i) ? "#2a2d46" : "#1a1d24",
									color: "#fff",
									cursor: isAdj(i) || won ? "pointer" : "default"
								},
								children: idx >= 0 ? idx + 1 : ""
							}, i);
						})
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: `完成！${path.length} 格全部连成一条线`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.btn} ${classMap$1.secondary}`,
							onClick: undo,
							disabled: path.length === 0,
							children: "撤销"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.btn} ${classMap$1.secondary}`,
							onClick: reset,
							children: "重置"
						})]
					}),
					stuck && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "info",
						text: "没有可走的格子了——撤销几步换条路线，或重置重来"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.hint,
						children: [
							"从任意格子开始，一格接一格走完全部 ",
							length,
							" 格（必须相邻、不能重复），亮格是可走的下一点"
						]
					})
				]
			});
		}
		//#endregion
		//#region src/client/games/mini/engines-arcade.tsx
		/**
		* Arcade/action mini-game engines — snake, breakout, flappy, asteroids,
		* dodge, runner, etc. Canvas + interval-based.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/mini/engines-arcade
		*/
		function Header({ title, onClose, children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.header,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
						className: classMap$1.title,
						children: title
					}),
					children,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.closeBtn,
						onClick: onClose,
						"aria-label": "close",
						children: "✕"
					})
				]
			});
		}
		function Banner({ kind, text }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: `${classMap$1.banner} ${classMap$1[kind]}`,
				children: text
			});
		}
		/** Classic snake on a grid. */
		function Snake({ size, speedMs, onClose }) {
			const [body, setBody] = (0, react.useState)(() => [[Math.floor(size / 2), Math.floor(size / 2)]]);
			const [food, setFood] = (0, react.useState)(() => [randInt(0, size - 1), randInt(0, size - 1)]);
			const [dir, setDir] = (0, react.useState)([0, 1]);
			const [score, setScore] = (0, react.useState)(0);
			const [over, setOver] = (0, react.useState)(false);
			const [running, setRunning] = (0, react.useState)(false);
			const dirRef = (0, react.useRef)(dir);
			const bodyRef = (0, react.useRef)(body);
			const foodRef = (0, react.useRef)(food);
			dirRef.current = dir;
			bodyRef.current = body;
			foodRef.current = food;
			(0, react.useEffect)(() => {
				const h = (e) => {
					if (!running) return;
					const k = e.key;
					const d = dirRef.current;
					if (k === "ArrowUp" && d[1] !== 0) setDir([-1, 0]);
					else if (k === "ArrowDown" && d[1] !== 0) setDir([1, 0]);
					else if (k === "ArrowLeft" && d[0] !== 0) setDir([0, -1]);
					else if (k === "ArrowRight" && d[0] !== 0) setDir([0, 1]);
				};
				window.addEventListener("keydown", h);
				return () => window.removeEventListener("keydown", h);
			}, [running]);
			(0, react.useEffect)(() => {
				if (!running || over) return;
				const id = window.setInterval(() => {
					const b = bodyRef.current;
					const d = dirRef.current;
					const f = foodRef.current;
					const head = b[0];
					const nh = [head[0] + d[0], head[1] + d[1]];
					if (nh[0] < 0 || nh[0] >= size || nh[1] < 0 || nh[1] >= size) {
						setOver(true);
						setRunning(false);
						return;
					}
					if (b.some((p) => p[0] === nh[0] && p[1] === nh[1])) {
						setOver(true);
						setRunning(false);
						return;
					}
					const ate = nh[0] === f[0] && nh[1] === f[1];
					const nb = [nh, ...b];
					if (!ate) nb.pop();
					else {
						setScore((s) => s + 1);
						let nf;
						do
							nf = [randInt(0, size - 1), randInt(0, size - 1)];
						while (nb.some((p) => p[0] === nf[0] && p[1] === nf[1]));
						setFood(nf);
					}
					setBody(nb);
				}, speedMs);
				return () => window.clearInterval(id);
			}, [
				running,
				over,
				size,
				speedMs
			]);
			const turn = (nd) => {
				const d = dirRef.current;
				if (nd[0] === -d[0] && nd[1] === -d[1]) return;
				setDir(nd);
			};
			const start = () => {
				if (over) {
					setBody([[Math.floor(size / 2), Math.floor(size / 2)]]);
					setFood([randInt(0, size - 1), randInt(0, size - 1)]);
					setDir([0, 1]);
					setScore(0);
					setOver(false);
				}
				setRunning(true);
			};
			const reset = () => {
				setBody([[Math.floor(size / 2), Math.floor(size / 2)]]);
				setFood([randInt(0, size - 1), randInt(0, size - 1)]);
				setDir([0, 1]);
				setScore(0);
				setOver(false);
				setRunning(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: `贪吃蛇 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)",
							aspectRatio: "1"
						},
						children: range(size * size).map((i) => {
							const r = Math.floor(i / size);
							const c = i % size;
							const isHead = body[0][0] === r && body[0][1] === c;
							const isBody = body.some((p) => p[0] === r && p[1] === c);
							const isFood = food[0] === r && food[1] === c;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.cell,
								style: {
									background: isHead ? "#4a9eff" : isBody ? "#3a8eef" : isFood ? "#e74c3c" : "#1a1d24",
									border: "none",
									borderRadius: "2px",
									cursor: "default"
								}
							}, i);
						})
					}),
					over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: `游戏结束！分数 ${score}`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							!running && !over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: "开始"
							}),
							running && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setRunning(false),
								children: "暂停"
							}),
							!running && over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: "再来"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: "重置"
							})
						]
					}),
					!over && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.col,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							style: { minWidth: "50px" },
							onClick: () => turn([-1, 0]),
							children: "↑"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.row,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									style: { minWidth: "50px" },
									onClick: () => turn([0, -1]),
									children: "←"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									style: { minWidth: "50px" },
									onClick: () => turn([1, 0]),
									children: "↓"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									style: { minWidth: "50px" },
									onClick: () => turn([0, 1]),
									children: "→"
								})
							]
						})]
					})
				]
			});
		}
		/** Breakout on canvas. */
		function Breakout({ rows, cols, lives, onClose }) {
			const W = 320;
			const H = 360;
			const brickW = 300 / cols;
			const brickH = 14;
			const canvasRef = (0, react.useRef)(null);
			const [score, setScore] = (0, react.useState)(0);
			const [life, setLife] = (0, react.useState)(lives);
			const [state, setState] = (0, react.useState)("idle");
			const stateRef = (0, react.useRef)(state);
			stateRef.current = state;
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				if (canvas === null) return;
				const ctx = canvas.getContext("2d");
				if (ctx === null) return;
				let bricks = new Array(rows * cols).fill(true);
				let ball = {
					x: W / 2,
					y: 330,
					vx: 2,
					vy: -2
				};
				let paddle = W / 2;
				let raf = 0;
				const keys = {
					left: false,
					right: false
				};
				const reset = () => {
					bricks = new Array(rows * cols).fill(true);
					ball = {
						x: W / 2,
						y: 330,
						vx: 2 * (Math.random() < .5 ? -1 : 1),
						vy: -2
					};
					paddle = W / 2;
				};
				reset();
				const onKeyDown = (e) => {
					if (e.key === "ArrowLeft") keys.left = true;
					if (e.key === "ArrowRight") keys.right = true;
				};
				const onKeyUp = (e) => {
					if (e.key === "ArrowLeft") keys.left = false;
					if (e.key === "ArrowRight") keys.right = false;
				};
				const onMove = (e) => {
					const rect = canvas.getBoundingClientRect();
					paddle = clamp((e.clientX - rect.left) * (W / rect.width), 30, 290);
				};
				canvas.addEventListener("mousemove", onMove);
				window.addEventListener("keydown", onKeyDown);
				window.addEventListener("keyup", onKeyUp);
				const loop = () => {
					if (stateRef.current !== "playing") {
						raf = window.requestAnimationFrame(loop);
						return;
					}
					if (keys.left) paddle = Math.max(30, paddle - 4);
					if (keys.right) paddle = Math.min(290, paddle + 4);
					ball.x += ball.vx;
					ball.y += ball.vy;
					if (ball.x < 6 || ball.x > 314) ball.vx = -ball.vx;
					if (ball.y < 6) ball.vy = -ball.vy;
					if (ball.y > 346 && Math.abs(ball.x - paddle) < 30) {
						ball.vy = -Math.abs(ball.vy);
						ball.vx = (ball.x - paddle) * .1;
					}
					if (ball.y > H) {
						const nl = lifeRef.current - 1;
						setLife(nl);
						if (nl <= 0) {
							setState("over");
							reset();
						} else ball = {
							x: W / 2,
							y: 330,
							vx: 2 * (Math.random() < .5 ? -1 : 1),
							vy: -2
						};
					}
					for (let i = 0; i < bricks.length; i++) {
						if (!bricks[i]) continue;
						const r = Math.floor(i / cols);
						const bx = 10 + i % cols * brickW;
						const by = 30 + r * brickH;
						if (ball.x > bx && ball.x < bx + brickW && ball.y > by && ball.y < by + brickH) {
							bricks[i] = false;
							ball.vy = -ball.vy;
							setScore((s) => s + 1);
							if (bricks.every((b) => !b)) setState("won");
						}
					}
					ctx.fillStyle = "#0f1117";
					ctx.fillRect(0, 0, W, H);
					ctx.fillStyle = "#4a9eff";
					ctx.fillRect(paddle - 30, 352, 60, 6);
					ctx.fillStyle = "#fff";
					ctx.beginPath();
					ctx.arc(ball.x, ball.y, 4, 0, Math.PI * 2);
					ctx.fill();
					for (let i = 0; i < bricks.length; i++) {
						if (!bricks[i]) continue;
						const r = Math.floor(i / cols);
						const bx = 10 + i % cols * brickW;
						const by = 30 + r * brickH;
						ctx.fillStyle = PALETTE[r % PALETTE.length];
						ctx.fillRect(bx + 1, by + 1, brickW - 2, 12);
					}
					raf = window.requestAnimationFrame(loop);
				};
				raf = window.requestAnimationFrame(loop);
				return () => {
					window.cancelAnimationFrame(raf);
					canvas.removeEventListener("mousemove", onMove);
					window.removeEventListener("keydown", onKeyDown);
					window.removeEventListener("keyup", onKeyUp);
				};
			}, [rows, cols]);
			const lifeRef = (0, react.useRef)(life);
			lifeRef.current = life;
			const start = () => {
				if (state === "over" || state === "won") {
					setScore(0);
					setLife(lives);
				}
				setState("playing");
			};
			const reset = () => {
				setState("idle");
				setScore(0);
				setLife(lives);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: "打砖块",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["命: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: life })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							className: classMap$1.canvas,
							width: W,
							height: H,
							style: {
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: `游戏结束！${score} 分`
					}),
					state === "won" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "win",
						text: `通关！${score} 分`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							state !== "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: state === "idle" ? "开始" : "再来"
							}),
							state === "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setState("idle"),
								children: "暂停"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: "重置"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "鼠标控制挡板 · 也可用 ← →"
					})
				]
			});
		}
		/** Solo Pong vs wall: keep ball alive. */
		function Pong({ speedMs, onClose }) {
			const W = 320;
			const H = 240;
			const canvasRef = (0, react.useRef)(null);
			const [score, setScore] = (0, react.useState)(0);
			const [best, setBest] = (0, react.useState)(0);
			const [state, setState] = (0, react.useState)("idle");
			const stateRef = (0, react.useRef)(state);
			stateRef.current = state;
			const scoreRef = (0, react.useRef)(score);
			scoreRef.current = score;
			const bestRef = (0, react.useRef)(best);
			bestRef.current = best;
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				if (canvas === null) return;
				const ctx = canvas.getContext("2d");
				if (ctx === null) return;
				let ball = {
					x: W / 2,
					y: H / 2,
					vx: 3,
					vy: 2
				};
				let paddle = W / 2;
				let raf = 0;
				let interval = 0;
				const onMove = (e) => {
					const rect = canvas.getBoundingClientRect();
					paddle = clamp((e.clientX - rect.left) * (W / rect.width), 30, 290);
				};
				canvas.addEventListener("mousemove", onMove);
				const draw = () => {
					ctx.fillStyle = "#0f1117";
					ctx.fillRect(0, 0, W, H);
					ctx.fillStyle = "#4a9eff";
					ctx.fillRect(paddle - 30, 232, 60, 6);
					ctx.fillStyle = "#fff";
					ctx.beginPath();
					ctx.arc(ball.x, ball.y, 4, 0, Math.PI * 2);
					ctx.fill();
					raf = window.requestAnimationFrame(draw);
				};
				raf = window.requestAnimationFrame(draw);
				interval = window.setInterval(() => {
					if (stateRef.current !== "playing") return;
					ball.x += ball.vx;
					ball.y += ball.vy;
					if (ball.x < 6 || ball.x > 314) ball.vx = -ball.vx;
					if (ball.y < 6) ball.vy = -ball.vy;
					if (ball.y > 226 && Math.abs(ball.x - paddle) < 30) {
						ball.vy = -Math.abs(ball.vy);
						ball.vx = (ball.x - paddle) * .1;
						setScore((s) => s + 1);
					}
					if (ball.y > H) {
						const sb = scoreRef.current;
						if (sb > bestRef.current) setBest(sb);
						setState("over");
						ball = {
							x: W / 2,
							y: H / 2,
							vx: 3 * (Math.random() < .5 ? -1 : 1),
							vy: 2
						};
					}
				}, speedMs);
				return () => {
					window.cancelAnimationFrame(raf);
					window.clearInterval(interval);
					canvas.removeEventListener("mousemove", onMove);
				};
			}, [speedMs]);
			const start = () => {
				if (state === "over") setScore(0);
				setState("playing");
			};
			const reset = () => {
				setState("idle");
				setScore(0);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: "弹球接龙",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["最高: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							className: classMap$1.canvas,
							width: W,
							height: H,
							style: {
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: `接了 ${score} 下`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							state !== "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: state === "idle" ? "开始" : "再来"
							}),
							state === "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setState("idle"),
								children: "暂停"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: "重置"
							})
						]
					})
				]
			});
		}
		/** Flappy-style tap to fly. */
		function Flappy({ gap, speed, onClose }) {
			const W = 320;
			const H = 360;
			const canvasRef = (0, react.useRef)(null);
			const [score, setScore] = (0, react.useState)(0);
			const [best, setBest] = (0, react.useState)(0);
			const [state, setState] = (0, react.useState)("idle");
			const stateRef = (0, react.useRef)(state);
			stateRef.current = state;
			const scoreRef = (0, react.useRef)(score);
			scoreRef.current = score;
			const bestRef = (0, react.useRef)(best);
			bestRef.current = best;
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				if (canvas === null) return;
				const ctx = canvas.getContext("2d");
				if (ctx === null) return;
				let y = H / 2;
				let vy = 0;
				let pipes = [];
				let frame = 0;
				let raf = 0;
				const reset = () => {
					y = H / 2;
					vy = 0;
					pipes = [];
					frame = 0;
				};
				const tap = () => {
					if (stateRef.current === "idle") {
						setState("playing");
						reset();
					}
					if (stateRef.current === "playing") vy = -5;
					else if (stateRef.current === "over") {
						setScore(0);
						setState("playing");
						reset();
					}
				};
				const onClick = () => tap();
				const onKey = (e) => {
					if (e.key === " " || e.key === "ArrowUp") {
						e.preventDefault();
						tap();
					}
				};
				canvas.addEventListener("click", onClick);
				window.addEventListener("keydown", onKey);
				const draw = () => {
					frame++;
					if (stateRef.current === "playing") {
						vy += .25;
						y += vy;
						if (frame % 90 === 0) pipes.push({
							x: W,
							gapY: randInt(60, 300 - gap),
							scored: false
						});
						pipes.forEach((p) => {
							p.x -= speed;
						});
						pipes = pipes.filter((p) => p.x > -40);
						for (const p of pipes) {
							if (p.x < 30 && p.x > 10 && (y < p.gapY || y > p.gapY + gap)) {
								if (scoreRef.current > bestRef.current) setBest(scoreRef.current);
								setState("over");
							}
							if (!p.scored && p.x < 20) {
								p.scored = true;
								setScore((s) => s + 1);
							}
						}
						if (y < 0 || y > H) {
							if (scoreRef.current > bestRef.current) setBest(scoreRef.current);
							setState("over");
						}
					}
					ctx.fillStyle = "#0f1117";
					ctx.fillRect(0, 0, W, H);
					ctx.fillStyle = "#2ecc71";
					pipes.forEach((p) => {
						ctx.fillRect(p.x, 0, 30, p.gapY);
						ctx.fillRect(p.x, p.gapY + gap, 30, H - p.gapY - gap);
					});
					ctx.fillStyle = "#f1c40f";
					ctx.beginPath();
					ctx.arc(20, y, 8, 0, Math.PI * 2);
					ctx.fill();
					raf = window.requestAnimationFrame(draw);
				};
				raf = window.requestAnimationFrame(draw);
				return () => {
					window.cancelAnimationFrame(raf);
					canvas.removeEventListener("click", onClick);
					window.removeEventListener("keydown", onKey);
				};
			}, [gap, speed]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: "飞翔小鸟",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["最高: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							className: classMap$1.canvas,
							width: W,
							height: H,
							style: {
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: `挂了！${score} 分`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "点击画布或空格起飞"
					})
				]
			});
		}
		/** Dodge falling obstacles on a grid. */
		function Dodge({ size, obstacles, speedMs, onClose }) {
			const [player, setPlayer] = (0, react.useState)(Math.floor(size / 2));
			const [obstacleRows, setObstacleRows] = (0, react.useState)([]);
			const [score, setScore] = (0, react.useState)(0);
			const [over, setOver] = (0, react.useState)(false);
			const [running, setRunning] = (0, react.useState)(false);
			const playerRef = (0, react.useRef)(player);
			playerRef.current = player;
			const obsRef = (0, react.useRef)(obstacleRows);
			obsRef.current = obstacleRows;
			(0, react.useEffect)(() => {
				if (!running || over) return;
				const id = window.setInterval(() => {
					const cols = /* @__PURE__ */ new Set();
					while (cols.size < obstacles) cols.add(randInt(0, size - 1));
					const newRows = [[...cols], ...obsRef.current];
					if (newRows.length > size + 1) newRows.pop();
					if ((newRows[size - 1] ?? []).includes(playerRef.current)) {
						setOver(true);
						setRunning(false);
						return;
					}
					if (obsRef.current.length >= size) setScore((s) => s + 1);
					setObstacleRows(newRows);
				}, speedMs);
				return () => window.clearInterval(id);
			}, [
				running,
				over,
				size,
				obstacles,
				speedMs
			]);
			const move = (d) => {
				setPlayer((p) => clamp(p + d, 0, size - 1));
			};
			const start = () => {
				if (over) {
					setPlayer(Math.floor(size / 2));
					setObstacleRows([]);
					setScore(0);
					setOver(false);
				}
				setRunning(true);
			};
			const reset = () => {
				setPlayer(Math.floor(size / 2));
				setObstacleRows([]);
				setScore(0);
				setOver(false);
				setRunning(false);
			};
			(0, react.useEffect)(() => {
				const h = (e) => {
					if (e.key === "ArrowLeft") move(-1);
					else if (e.key === "ArrowRight") move(1);
				};
				window.addEventListener("keydown", h);
				return () => window.removeEventListener("keydown", h);
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: `闪避 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: range(size * size).map((i) => {
							const r = Math.floor(i / size);
							const c = i % size;
							const isPlayer = r === size - 1 && c === player;
							const isObstacle = obstacleRows[r]?.includes(c) ?? false;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.cell,
								style: {
									background: isPlayer ? "#4a9eff" : isObstacle ? "#e74c3c" : "#1a1d24",
									border: "none",
									borderRadius: "2px"
								}
							}, i);
						})
					}),
					over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: `分数 ${score}`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							!running && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: over ? "再来" : "开始"
							}),
							running && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setRunning(false),
								children: "暂停"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: "重置"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => move(-1),
							children: "←"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => move(1),
							children: "→"
						})]
					})
				]
			});
		}
		/** Side-scrolling dino-style jump. */
		function Dino({ speed, onClose }) {
			const W = 320;
			const H = 180;
			const canvasRef = (0, react.useRef)(null);
			const [score, setScore] = (0, react.useState)(0);
			const [best, setBest] = (0, react.useState)(0);
			const [state, setState] = (0, react.useState)("idle");
			const stateRef = (0, react.useRef)(state);
			stateRef.current = state;
			const scoreRef = (0, react.useRef)(score);
			scoreRef.current = score;
			const bestRef = (0, react.useRef)(best);
			bestRef.current = best;
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				if (canvas === null) return;
				const ctx = canvas.getContext("2d");
				if (ctx === null) return;
				let y = 150;
				let vy = 0;
				let obs = [];
				let frame = 0;
				let raf = 0;
				const ground = 160;
				const jump = () => {
					if (stateRef.current === "idle") {
						setState("playing");
						y = ground;
						vy = 0;
						obs = [];
						frame = 0;
					}
					if (stateRef.current === "playing" && y >= ground) vy = -8;
					if (stateRef.current === "over") {
						setScore(0);
						setState("playing");
						y = ground;
						vy = 0;
						obs = [];
						frame = 0;
					}
				};
				const onKey = (e) => {
					if (e.key === " " || e.key === "ArrowUp") {
						e.preventDefault();
						jump();
					}
				};
				const onClick = () => jump();
				canvas.addEventListener("click", onClick);
				window.addEventListener("keydown", onKey);
				const draw = () => {
					frame++;
					if (stateRef.current === "playing") {
						vy += .4;
						y += vy;
						if (y > ground) y = ground;
						if (frame % 70 === 0) obs.push({
							x: W,
							w: randInt(10, 20),
							h: randInt(15, 30)
						});
						obs.forEach((o) => {
							o.x -= speed;
						});
						obs = obs.filter((o) => o.x > -30);
						for (const o of obs) if (o.x < 30 && o.x + o.w > 15 && y + 15 > ground - o.h) {
							if (scoreRef.current > bestRef.current) setBest(scoreRef.current);
							setState("over");
						}
						if (frame % 6 === 0) setScore((s) => s + 1);
					}
					ctx.fillStyle = "#0f1117";
					ctx.fillRect(0, 0, W, H);
					ctx.fillStyle = "#2a2d36";
					ctx.fillRect(0, 165, W, 2);
					ctx.fillStyle = "#2ecc71";
					ctx.fillRect(15, y - 15, 18, 15);
					ctx.fillStyle = "#e74c3c";
					obs.forEach((o) => ctx.fillRect(o.x, ground - o.h, o.w, o.h));
					raf = window.requestAnimationFrame(draw);
				};
				raf = window.requestAnimationFrame(draw);
				return () => {
					window.cancelAnimationFrame(raf);
					canvas.removeEventListener("click", onClick);
					window.removeEventListener("keydown", onKey);
				};
			}, [speed]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: "恐龙跑酷",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["最高: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							className: classMap$1.canvas,
							width: W,
							height: H,
							style: {
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: `挂了！${score} 分`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "点击或空格跳跃"
					})
				]
			});
		}
		/** Survival: avoid N asteroids for as long as possible. */
		function Asteroids({ count, onClose }) {
			const W = 320;
			const H = 320;
			const canvasRef = (0, react.useRef)(null);
			const [time, setTime] = (0, react.useState)(0);
			const [best, setBest] = (0, react.useState)(0);
			const [state, setState] = (0, react.useState)("idle");
			const stateRef = (0, react.useRef)(state);
			stateRef.current = state;
			const bestRef = (0, react.useRef)(best);
			bestRef.current = best;
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				if (canvas === null) return;
				const ctx = canvas.getContext("2d");
				if (ctx === null) return;
				let ship = {
					x: W / 2,
					y: H / 2
				};
				let rocks = Array.from({ length: count }, () => ({
					x: Math.random() * W,
					y: Math.random() * H,
					vx: (Math.random() - .5) * 2,
					vy: (Math.random() - .5) * 2,
					r: randInt(8, 16)
				}));
				let keys = {
					up: false,
					left: false,
					right: false
				};
				let angle = 0;
				let vx = 0;
				let vy = 0;
				let frame = 0;
				let raf = 0;
				const start = () => {
					ship = {
						x: W / 2,
						y: H / 2
					};
					rocks = Array.from({ length: count }, () => ({
						x: Math.random() * W,
						y: Math.random() * H,
						vx: (Math.random() - .5) * 3,
						vy: (Math.random() - .5) * 3,
						r: randInt(8, 16)
					}));
					angle = 0;
					vx = 0;
					vy = 0;
					setState("playing");
					frame = 0;
				};
				const onKey = (e, down) => {
					if (e.key === "ArrowUp") keys.up = down;
					if (e.key === "ArrowLeft") keys.left = down;
					if (e.key === "ArrowRight") keys.right = down;
					if (down && (e.key === " " || e.key === "Enter")) {
						if (stateRef.current !== "playing") start();
					}
				};
				const kd = (e) => onKey(e, true);
				const ku = (e) => onKey(e, false);
				window.addEventListener("keydown", kd);
				window.addEventListener("keyup", ku);
				const draw = () => {
					frame++;
					if (stateRef.current === "playing") {
						if (keys.left) angle -= .07;
						if (keys.right) angle += .07;
						if (keys.up) {
							vx += Math.cos(angle - Math.PI / 2) * .1;
							vy += Math.sin(angle - Math.PI / 2) * .1;
						}
						vx *= .99;
						vy *= .99;
						ship.x = (ship.x + vx + W) % W;
						ship.y = (ship.y + vy + H) % H;
						rocks.forEach((r) => {
							r.x = (r.x + r.vx + W) % W;
							r.y = (r.y + r.vy + H) % H;
						});
						for (const r of rocks) {
							const dx = r.x - ship.x;
							const dy = r.y - ship.y;
							if (Math.sqrt(dx * dx + dy * dy) < r.r + 6) {
								if (frame > bestRef.current) setBest(frame);
								setState("over");
							}
						}
						if (frame % 6 === 0) setTime(Math.floor(frame / 6));
					}
					ctx.fillStyle = "#0f1117";
					ctx.fillRect(0, 0, W, H);
					ctx.save();
					ctx.translate(ship.x, ship.y);
					ctx.rotate(angle);
					ctx.fillStyle = "#4a9eff";
					ctx.beginPath();
					ctx.moveTo(0, -8);
					ctx.lineTo(-5, 5);
					ctx.lineTo(5, 5);
					ctx.closePath();
					ctx.fill();
					ctx.restore();
					ctx.fillStyle = "#888";
					rocks.forEach((r) => {
						ctx.beginPath();
						ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
						ctx.fill();
					});
					raf = window.requestAnimationFrame(draw);
				};
				raf = window.requestAnimationFrame(draw);
				return () => {
					window.cancelAnimationFrame(raf);
					window.removeEventListener("keydown", kd);
					window.removeEventListener("keyup", ku);
				};
			}, [count]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: "陨石躲避",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"时间: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: time }),
							"s"
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"最佳: ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best }),
							"s"
						] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.canvasWrap,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							className: classMap$1.canvas,
							width: W,
							height: H,
							style: {
								width: "min(280px, 75vw)",
								aspectRatio: "1"
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: `存活 ${time} 秒`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: "↑ 推进 · ← → 转向 · 空格开始"
					})
				]
			});
		}
		/** Randomly generated maze; reach the exit. */
		function Maze({ size, onClose }) {
			const make = () => {
				const grid = range(size * size).map(() => ({
					walls: {
						n: true,
						s: true,
						e: true,
						w: true
					},
					visited: false
				}));
				const stack = [0];
				grid[0].visited = true;
				while (stack.length > 0) {
					const cur = stack[stack.length - 1];
					const r = Math.floor(cur / size);
					const c = cur % size;
					const neighbors = [];
					if (r > 0 && !grid[(r - 1) * size + c].visited) neighbors.push((r - 1) * size + c);
					if (r < size - 1 && !grid[(r + 1) * size + c].visited) neighbors.push((r + 1) * size + c);
					if (c > 0 && !grid[r * size + c - 1].visited) neighbors.push(r * size + c - 1);
					if (c < size - 1 && !grid[r * size + c + 1].visited) neighbors.push(r * size + c + 1);
					if (neighbors.length === 0) {
						stack.pop();
						continue;
					}
					const next = pick(neighbors);
					const nr = Math.floor(next / size);
					const nc = next % size;
					if (nr < r) {
						grid[cur].walls.n = false;
						grid[next].walls.s = false;
					}
					if (nr > r) {
						grid[cur].walls.s = false;
						grid[next].walls.n = false;
					}
					if (nc < c) {
						grid[cur].walls.w = false;
						grid[next].walls.e = false;
					}
					if (nc > c) {
						grid[cur].walls.e = false;
						grid[next].walls.w = false;
					}
					grid[next].visited = true;
					stack.push(next);
				}
				return grid;
			};
			const [grid, setGrid] = (0, react.useState)(make);
			const [pos, setPos] = (0, react.useState)(0);
			const [moves, setMoves] = (0, react.useState)(0);
			const won = pos === size * size - 1;
			const cellSize = Math.max(8, Math.min(20, 200 / size));
			const move = (dir) => {
				if (won) return;
				if (grid[pos].walls[dir]) return;
				const r = Math.floor(pos / size);
				const c = pos % size;
				let np = pos;
				if (dir === "n") np = (r - 1) * size + c;
				if (dir === "s") np = (r + 1) * size + c;
				if (dir === "e") np = r * size + c + 1;
				if (dir === "w") np = r * size + c - 1;
				setPos(np);
				setMoves((m) => m + 1);
			};
			const reset = () => {
				setGrid(make());
				setPos(0);
				setMoves(0);
			};
			(0, react.useEffect)(() => {
				const h = (e) => {
					if (e.key === "ArrowUp") move("n");
					else if (e.key === "ArrowDown") move("s");
					else if (e.key === "ArrowLeft") move("w");
					else if (e.key === "ArrowRight") move("e");
				};
				window.addEventListener("keydown", h);
				return () => window.removeEventListener("keydown", h);
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: `迷宫 ${size}×${size}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							display: "flex",
							justifyContent: "center"
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: {
								position: "relative",
								width: size * cellSize,
								height: size * cellSize,
								background: "#1a1d24"
							},
							children: grid.map((cell, i) => {
								const r = Math.floor(i / size);
								const c = i % size;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
									position: "absolute",
									left: c * cellSize,
									top: r * cellSize,
									width: cellSize,
									height: cellSize,
									boxSizing: "border-box",
									borderTop: cell.walls.n ? "1px solid #4a9eff" : "none",
									borderBottom: cell.walls.s ? "1px solid #4a9eff" : "none",
									borderLeft: cell.walls.w ? "1px solid #4a9eff" : "none",
									borderRight: cell.walls.e ? "1px solid #4a9eff" : "none",
									background: i === pos ? "#4a9eff" : i === size * size - 1 ? "#2ecc71" : "transparent"
								} }, i);
							})
						})
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "win",
						text: `通关！${moves} 步`
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.col,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							style: { minWidth: "50px" },
							onClick: () => move("n"),
							children: "↑"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.row,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									style: { minWidth: "50px" },
									onClick: () => move("w"),
									children: "←"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									style: { minWidth: "50px" },
									onClick: () => move("s"),
									children: "↓"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$1.btn,
									style: { minWidth: "50px" },
									onClick: () => move("e"),
									children: "→"
								})
							]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: "重置"
					})] })
				]
			});
		}
		/** Memorize a sequence of colors then tap them back. */
		function ColorSeq({ length, onClose }) {
			const [seq] = (0, react.useState)(() => Array.from({ length }, () => randInt(0, 3)));
			const [idx, setIdx] = (0, react.useState)(0);
			const [phase, setPhase] = (0, react.useState)("show");
			const [active, setActive] = (0, react.useState)(null);
			const [showIdx, setShowIdx] = (0, react.useState)(0);
			const COLORS = [
				"#e74c3c",
				"#2ecc71",
				"#3498db",
				"#f1c40f"
			];
			(0, react.useEffect)(() => {
				if (phase !== "show") return;
				if (showIdx >= seq.length) {
					setPhase("input");
					return;
				}
				const t1 = window.setTimeout(() => {
					setActive(seq[showIdx]);
					window.setTimeout(() => {
						setActive(null);
						setShowIdx((s) => s + 1);
					}, 500);
				}, 300);
				return () => window.clearTimeout(t1);
			}, [
				phase,
				showIdx,
				seq
			]);
			const tap = (c) => {
				if (phase !== "input") return;
				if (seq[idx] !== c) {
					setPhase("done");
					return;
				}
				if (idx + 1 >= seq.length) {
					setPhase("done");
					return;
				}
				setIdx(idx + 1);
			};
			const reset = () => {
				setIdx(0);
				setShowIdx(0);
				setPhase("show");
				setActive(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: `色序记忆 ${length}`,
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: phase === "show" ? "记住…" : phase === "input" ? `输入 ${idx + 1}/${seq.length}` : idx + 1 > seq.length ? "失败" : "完成"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.row,
						children: COLORS.map((c, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => tap(i),
							disabled: phase !== "input",
							style: {
								width: "60px",
								height: "60px",
								borderRadius: "8px",
								background: c,
								opacity: active === i ? 1 : .4,
								border: "none",
								cursor: "pointer",
								transition: "opacity 0.1s"
							}
						}, i))
					}),
					phase === "done" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: idx + 1 > seq.length ? "lose" : "win",
						text: idx + 1 > seq.length ? "错了！" : "通过！"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: "再来"
					})] })
				]
			});
		}
		/** Catch falling good items, avoid bad ones. */
		function Catch({ size, good, bad, durationSec, onClose }) {
			const [basket, setBasket] = (0, react.useState)(Math.floor(size / 2));
			const [items, setItems] = (0, react.useState)([]);
			const [score, setScore] = (0, react.useState)(0);
			const [time, setTime] = (0, react.useState)(durationSec);
			const [running, setRunning] = (0, react.useState)(false);
			const [over, setOver] = (0, react.useState)(false);
			const basketRef = (0, react.useRef)(basket);
			basketRef.current = basket;
			const itemsRef = (0, react.useRef)(items);
			itemsRef.current = items;
			const scoreRef = (0, react.useRef)(score);
			scoreRef.current = score;
			(0, react.useEffect)(() => {
				if (!running || over) return;
				const tick = window.setInterval(() => {
					const next = itemsRef.current.map((it) => ({
						...it,
						r: it.r + 1
					}));
					for (const it of next) if (it.r === size - 1 && it.c === basketRef.current) {
						if (it.good) setScore((s) => s + 1);
						else setScore((s) => s - 2);
					}
					if (Math.random() < .5) next.push({
						r: 0,
						c: randInt(0, size - 1),
						good: Math.random() > .25
					});
					setItems(next.filter((it) => it.r < size - 1 || !(it.c === basketRef.current)));
				}, 500);
				const timer = window.setInterval(() => {
					setTime((t) => {
						if (t <= 1) {
							setOver(true);
							setRunning(false);
							return 0;
						}
						return t - 1;
					});
				}, 1e3);
				return () => {
					window.clearInterval(tick);
					window.clearInterval(timer);
				};
			}, [
				running,
				over,
				size,
				durationSec
			]);
			(0, react.useEffect)(() => {
				const h = (e) => {
					if (e.key === "ArrowLeft") setBasket((b) => Math.max(0, b - 1));
					else if (e.key === "ArrowRight") setBasket((b) => Math.min(size - 1, b + 1));
				};
				window.addEventListener("keydown", h);
				return () => window.removeEventListener("keydown", h);
			});
			const start = () => {
				setBasket(Math.floor(size / 2));
				setItems([]);
				setScore(0);
				setTime(durationSec);
				setOver(false);
				setRunning(true);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: "接物品",
						onClose
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["时间: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: time })] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: {
							gridTemplateColumns: `repeat(${size}, 1fr)`,
							width: "min(280px, 75vw)"
						},
						children: range(size * size).map((i) => {
							const r = Math.floor(i / size);
							const c = i % size;
							const isBasket = r === size - 1 && c === basket;
							const item = items.find((it) => it.r === r && it.c === c);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.cell,
								style: {
									background: isBasket ? "#4a9eff" : "#1a1d24",
									border: "none",
									borderRadius: "2px",
									fontSize: "16px"
								},
								children: item ? item.good ? good : bad : ""
							}, i);
						})
					}),
					over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "info",
						text: `时间到！${score} 分`
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							!running && !over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: "开始"
							}),
							over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: "再来"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: () => setBasket((b) => Math.max(0, b - 1)),
								children: "←"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: () => setBasket((b) => Math.min(size - 1, b + 1)),
								children: "→"
							})
						]
					})
				]
			});
		}
		//#endregion
		//#region src/client/games/mini/catalog.ts
		/** Animal emojis for Memory. */
		const EMOJI_ANIMALS = [
			"🐱",
			"🐶",
			"🐰",
			"🐻",
			"🐼",
			"🐨",
			"🦁",
			"🐯",
			"🐸",
			"🐵",
			"🦊",
			"🦉"
		];
		/** Food emojis for Memory. */
		const EMOJI_FOOD = [
			"🍎",
			"🍌",
			"🍕",
			"🍔",
			"🍟",
			"🌭",
			"🍿",
			"🍩",
			"🍪",
			"🍫",
			"🍭",
			"🥐"
		];
		/** Symbol emojis for Memory. */
		const EMOJI_SYMBOLS = [
			"⭐",
			"🌙",
			"☀️",
			"⚡",
			"🔥",
			"💧",
			"❄️",
			"🌈",
			"💎",
			"🎈",
			"🎁",
			"🎃"
		];
		/** Fruit emojis for Memory. */
		const EMOJI_FRUITS = [
			"🍓",
			"🍇",
			"🍊",
			"🍋",
			"🍉",
			"🍒",
			"🥝",
			"🍑",
			"🥭",
			"🍍",
			"🥥",
			"🍈"
		];
		/**
		* The catalog: a frozen array of Game entries. Each entry's Component is a
		* bound engine (GameProps-only) ready for the registry.
		*/
		const MINI_CATALOG = Object.freeze([
			{
				id: "click-10",
				name: "连点 10",
				icon: "🖱️",
				Component: bind(Clicker, {
					target: 10,
					label: "次"
				})
			},
			{
				id: "click-25",
				name: "连点 25",
				icon: "🖱️",
				Component: bind(Clicker, {
					target: 25,
					label: "次"
				})
			},
			{
				id: "click-50",
				name: "连点 50",
				icon: "🖱️",
				Component: bind(Clicker, {
					target: 50,
					label: "次"
				})
			},
			{
				id: "click-100",
				name: "连点 100",
				icon: "🖱️",
				Component: bind(Clicker, {
					target: 100,
					label: "次"
				})
			},
			{
				id: "reaction-3",
				name: "反应 3 轮",
				icon: "⚡",
				Component: bind(Reaction, { rounds: 3 })
			},
			{
				id: "reaction-5",
				name: "反应 5 轮",
				icon: "⚡",
				Component: bind(Reaction, { rounds: 5 })
			},
			{
				id: "aim-15",
				name: "瞄准 15 靶",
				icon: "🎯",
				Component: bind(Aim, { targets: 15 })
			},
			{
				id: "aim-30",
				name: "瞄准 30 靶",
				icon: "🎯",
				Component: bind(Aim, { targets: 30 })
			},
			{
				id: "whack-30",
				name: "打地鼠 30s",
				icon: "🐹",
				Component: bind(WhackAMole, { durationSec: 30 })
			},
			{
				id: "whack-60",
				name: "打地鼠 60s",
				icon: "🐹",
				Component: bind(WhackAMole, { durationSec: 60 })
			},
			{
				id: "bubble-4",
				name: "泡泡 4×4",
				icon: "🫧",
				Component: bind(BubbleWrap, { size: 4 })
			},
			{
				id: "bubble-6",
				name: "泡泡 6×6",
				icon: "🫧",
				Component: bind(BubbleWrap, { size: 6 })
			},
			{
				id: "bubble-8",
				name: "泡泡 8×8",
				icon: "🫧",
				Component: bind(BubbleWrap, { size: 8 })
			},
			{
				id: "etch-16",
				name: "画板 16",
				icon: "✏️",
				Component: bind(Etch, { size: 16 })
			},
			{
				id: "etch-32",
				name: "画板 32",
				icon: "✏️",
				Component: bind(Etch, { size: 32 })
			},
			{
				id: "pixel-8",
				name: "像素 8×8",
				icon: "🎨",
				Component: bind(PixelArt, { size: 8 })
			},
			{
				id: "pixel-12",
				name: "像素 12×12",
				icon: "🎨",
				Component: bind(PixelArt, { size: 12 })
			},
			{
				id: "pixel-16",
				name: "像素 16×16",
				icon: "🎨",
				Component: bind(PixelArt, { size: 16 })
			},
			{
				id: "numguess-1-100",
				name: "猜数字 1-100",
				icon: "🔢",
				Component: bind(NumberGuess, {
					min: 1,
					max: 100
				})
			},
			{
				id: "numguess-1-500",
				name: "猜数字 1-500",
				icon: "🔢",
				Component: bind(NumberGuess, {
					min: 1,
					max: 500
				})
			},
			{
				id: "numguess-1-1000",
				name: "猜数字 1-1000",
				icon: "🔢",
				Component: bind(NumberGuess, {
					min: 1,
					max: 1e3
				})
			},
			{
				id: "math-add-10",
				name: "加法 10 题",
				icon: "➕",
				Component: bind(MathQuiz, {
					op: "+",
					maxOperand: 20,
					questions: 10
				})
			},
			{
				id: "math-add-20",
				name: "加法 20 题",
				icon: "➕",
				Component: bind(MathQuiz, {
					op: "+",
					maxOperand: 50,
					questions: 20
				})
			},
			{
				id: "math-sub-10",
				name: "减法 10 题",
				icon: "➖",
				Component: bind(MathQuiz, {
					op: "-",
					maxOperand: 50,
					questions: 10
				})
			},
			{
				id: "math-sub-20",
				name: "减法 20 题",
				icon: "➖",
				Component: bind(MathQuiz, {
					op: "-",
					maxOperand: 100,
					questions: 20
				})
			},
			{
				id: "math-mul-10",
				name: "乘法 10 题",
				icon: "✖️",
				Component: bind(MathQuiz, {
					op: "*",
					maxOperand: 9,
					questions: 10
				})
			},
			{
				id: "math-mul-20",
				name: "乘法 20 题",
				icon: "✖️",
				Component: bind(MathQuiz, {
					op: "*",
					maxOperand: 12,
					questions: 20
				})
			},
			{
				id: "math-div-10",
				name: "除法 10 题",
				icon: "➗",
				Component: bind(MathQuiz, {
					op: "/",
					maxOperand: 9,
					questions: 10
				})
			},
			{
				id: "math-div-20",
				name: "除法 20 题",
				icon: "➗",
				Component: bind(MathQuiz, {
					op: "/",
					maxOperand: 12,
					questions: 20
				})
			},
			{
				id: "trivia-history",
				name: "历史问答",
				icon: "📜",
				Component: bind(Trivia, {
					category: "history",
					questions: 6
				})
			},
			{
				id: "trivia-science",
				name: "科学问答",
				icon: "🔬",
				Component: bind(Trivia, {
					category: "science",
					questions: 6
				})
			},
			{
				id: "trivia-geography",
				name: "地理问答",
				icon: "🌍",
				Component: bind(Trivia, {
					category: "geography",
					questions: 6
				})
			},
			{
				id: "trivia-sports",
				name: "体育问答",
				icon: "⚽",
				Component: bind(Trivia, {
					category: "sports",
					questions: 6
				})
			},
			{
				id: "trivia-movies",
				name: "电影问答",
				icon: "🎬",
				Component: bind(Trivia, {
					category: "movies",
					questions: 6
				})
			},
			{
				id: "trivia-literature",
				name: "文学问答",
				icon: "📚",
				Component: bind(Trivia, {
					category: "literature",
					questions: 6
				})
			},
			{
				id: "hangman-animals",
				name: "猜词·动物",
				icon: "🐾",
				Component: bind(Hangman, {
					words: WORDS_ANIMALS,
					lives: 6
				})
			},
			{
				id: "hangman-countries",
				name: "猜词·国家",
				icon: "🗺️",
				Component: bind(Hangman, {
					words: WORDS_COUNTRIES,
					lives: 6
				})
			},
			{
				id: "hangman-food",
				name: "猜词·食物",
				icon: "🍔",
				Component: bind(Hangman, {
					words: WORDS_FOOD,
					lives: 6
				})
			},
			{
				id: "hangman-movies",
				name: "猜词·电影",
				icon: "🎥",
				Component: bind(Hangman, {
					words: WORDS_MOVIES,
					lives: 5
				})
			},
			{
				id: "hangman-tech",
				name: "猜词·科技",
				icon: "💻",
				Component: bind(Hangman, {
					words: WORDS_TECH,
					lives: 6
				})
			},
			{
				id: "hangman-animals-hard",
				name: "猜词·动物(难)",
				icon: "🐾",
				Component: bind(Hangman, {
					words: WORDS_ANIMALS,
					lives: 4
				})
			},
			{
				id: "hangman-countries-hard",
				name: "猜词·国家(难)",
				icon: "🗺️",
				Component: bind(Hangman, {
					words: WORDS_COUNTRIES,
					lives: 4
				})
			},
			{
				id: "hangman-food-hard",
				name: "猜词·食物(难)",
				icon: "🍔",
				Component: bind(Hangman, {
					words: WORDS_FOOD,
					lives: 4
				})
			},
			{
				id: "scramble-animals",
				name: "重组·动物",
				icon: "🔤",
				Component: bind(WordScramble, { words: WORDS_ANIMALS })
			},
			{
				id: "scramble-countries",
				name: "重组·国家",
				icon: "🔤",
				Component: bind(WordScramble, { words: WORDS_COUNTRIES })
			},
			{
				id: "scramble-food",
				name: "重组·食物",
				icon: "🔤",
				Component: bind(WordScramble, { words: WORDS_FOOD })
			},
			{
				id: "scramble-movies",
				name: "重组·电影",
				icon: "🔤",
				Component: bind(WordScramble, { words: WORDS_MOVIES })
			},
			{
				id: "scramble-tech",
				name: "重组·科技",
				icon: "🔤",
				Component: bind(WordScramble, { words: WORDS_TECH })
			},
			{
				id: "typing-short-3",
				name: "打字·短 3 段",
				icon: "⌨️",
				Component: bind(Typing, {
					difficulty: "short",
					count: 3
				})
			},
			{
				id: "typing-short-5",
				name: "打字·短 5 段",
				icon: "⌨️",
				Component: bind(Typing, {
					difficulty: "short",
					count: 5
				})
			},
			{
				id: "typing-long-2",
				name: "打字·长 2 段",
				icon: "⌨️",
				Component: bind(Typing, {
					difficulty: "long",
					count: 2
				})
			},
			{
				id: "typing-long-3",
				name: "打字·长 3 段",
				icon: "⌨️",
				Component: bind(Typing, {
					difficulty: "long",
					count: 3
				})
			},
			{
				id: "typing-pangram-3",
				name: "打字·全字母句 3",
				icon: "⌨️",
				Component: bind(Typing, {
					difficulty: "pangram",
					count: 3
				})
			},
			{
				id: "typing-pangram-5",
				name: "打字·全字母句 5",
				icon: "⌨️",
				Component: bind(Typing, {
					difficulty: "pangram",
					count: 5
				})
			},
			{
				id: "stroop-word",
				name: "斯特鲁普·读字",
				icon: "🧠",
				Component: bind(Stroop, {
					rounds: 10,
					mode: "word"
				})
			},
			{
				id: "stroop-color",
				name: "斯特鲁普·说色",
				icon: "🧠",
				Component: bind(Stroop, {
					rounds: 10,
					mode: "color"
				})
			},
			{
				id: "riddles",
				name: "脑筋急转弯",
				icon: "🤔",
				Component: bind(Riddle, { riddles: RIDDLES_CLASSIC })
			},
			{
				id: "coin-3",
				name: "硬币 3 连",
				icon: "🪙",
				Component: bind(Coin, { streakTarget: 3 })
			},
			{
				id: "coin-5",
				name: "硬币 5 连",
				icon: "🪙",
				Component: bind(Coin, { streakTarget: 5 })
			},
			{
				id: "coin-7",
				name: "硬币 7 连",
				icon: "🪙",
				Component: bind(Coin, { streakTarget: 7 })
			},
			{
				id: "dice-2-20",
				name: "双骰 20 分",
				icon: "🎲",
				Component: bind(Dice, {
					count: 2,
					targetSum: 20
				})
			},
			{
				id: "dice-3-30",
				name: "三骰 30 分",
				icon: "🎲",
				Component: bind(Dice, {
					count: 3,
					targetSum: 30
				})
			},
			{
				id: "dice-4-50",
				name: "四骰 50 分",
				icon: "🎲",
				Component: bind(Dice, {
					count: 4,
					targetSum: 50
				})
			},
			{
				id: "dice-5-80",
				name: "五骰 80 分",
				icon: "🎲",
				Component: bind(Dice, {
					count: 5,
					targetSum: 80
				})
			},
			{
				id: "spinner-4",
				name: "轮盘 4 格",
				icon: "🎡",
				Component: bind(Spinner, { segments: 4 })
			},
			{
				id: "spinner-6",
				name: "轮盘 6 格",
				icon: "🎡",
				Component: bind(Spinner, { segments: 6 })
			},
			{
				id: "spinner-8",
				name: "轮盘 8 格",
				icon: "🎡",
				Component: bind(Spinner, { segments: 8 })
			},
			{
				id: "spinner-12",
				name: "轮盘 12 格",
				icon: "🎡",
				Component: bind(Spinner, { segments: 12 })
			},
			{
				id: "color-5",
				name: "辨色 5 轮",
				icon: "🌈",
				Component: bind(ColorPick, { rounds: 5 })
			},
			{
				id: "color-10",
				name: "辨色 10 轮",
				icon: "🌈",
				Component: bind(ColorPick, { rounds: 10 })
			},
			{
				id: "slots-fruit",
				name: "水果机",
				icon: "🎰",
				Component: bind(Slots, {
					symbols: [
						"🍎",
						"🍊",
						"🍇",
						"🍋",
						"🍒"
					],
					credits: 20
				})
			},
			{
				id: "slots-numbers",
				name: "数字机",
				icon: "🎰",
				Component: bind(Slots, {
					symbols: [
						"7",
						"8",
						"9",
						"★",
						"♦"
					],
					credits: 30
				})
			},
			{
				id: "slots-emoji",
				name: "表情机",
				icon: "🎰",
				Component: bind(Slots, {
					symbols: [
						"😂",
						"😎",
						"🥳",
						"🤩",
						"😴"
					],
					credits: 25
				})
			},
			{
				id: "blackjack",
				name: "21点",
				icon: "🃏",
				Component: bind(Blackjack, { credits: 20 })
			},
			{
				id: "highlow",
				name: "大小猜牌",
				icon: "🃏",
				Component: bind(HighLow, { credits: 20 })
			},
			{
				id: "war-5",
				name: "战争 5 轮",
				icon: "⚔️",
				Component: bind(War, { rounds: 5 })
			},
			{
				id: "war-10",
				name: "战争 10 轮",
				icon: "⚔️",
				Component: bind(War, { rounds: 10 })
			},
			{
				id: "cat-clicker",
				name: "摸猫计数",
				icon: "🐱",
				Component: bind(CatClicker, {
					emoji: "🐱",
					name: "摸猫计数"
				})
			},
			{
				id: "dog-clicker",
				name: "摸狗计数",
				icon: "🐶",
				Component: bind(CatClicker, {
					emoji: "🐶",
					name: "摸狗计数"
				})
			},
			{
				id: "panda-clicker",
				name: "摸熊猫计数",
				icon: "🐼",
				Component: bind(CatClicker, {
					emoji: "🐼",
					name: "摸熊猫计数"
				})
			},
			{
				id: "fox-clicker",
				name: "摸狐狸计数",
				icon: "🦊",
				Component: bind(CatClicker, {
					emoji: "🦊",
					name: "摸狐狸计数"
				})
			},
			{
				id: "frog-clicker",
				name: "摸青蛙计数",
				icon: "🐸",
				Component: bind(CatClicker, {
					emoji: "🐸",
					name: "摸青蛙计数"
				})
			},
			{
				id: "bear-clicker",
				name: "摸熊计数",
				icon: "🐻",
				Component: bind(CatClicker, {
					emoji: "🐻",
					name: "摸熊计数"
				})
			},
			{
				id: "ttt-3",
				name: "井字棋 3×3",
				icon: "⭕",
				Component: bind(TicTacToe, {
					size: 3,
					winLen: 3,
					ai: false
				})
			},
			{
				id: "ttt-3-ai",
				name: "井字棋 vs AI",
				icon: "⭕",
				Component: bind(TicTacToe, {
					size: 3,
					winLen: 3,
					ai: true
				})
			},
			{
				id: "ttt-4",
				name: "井字棋 4×4",
				icon: "⭕",
				Component: bind(TicTacToe, {
					size: 4,
					winLen: 4,
					ai: false
				})
			},
			{
				id: "ttt-5",
				name: "五子 5×5",
				icon: "⭕",
				Component: bind(TicTacToe, {
					size: 5,
					winLen: 4,
					ai: false
				})
			},
			{
				id: "ttt-6",
				name: "五子 6×6",
				icon: "⭕",
				Component: bind(TicTacToe, {
					size: 6,
					winLen: 5,
					ai: false
				})
			},
			{
				id: "memory-animals-6",
				name: "记忆·动物 6 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 6,
					emojiSet: EMOJI_ANIMALS
				})
			},
			{
				id: "memory-animals-8",
				name: "记忆·动物 8 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 8,
					emojiSet: EMOJI_ANIMALS
				})
			},
			{
				id: "memory-animals-12",
				name: "记忆·动物 12 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 12,
					emojiSet: EMOJI_ANIMALS
				})
			},
			{
				id: "memory-food-6",
				name: "记忆·食物 6 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 6,
					emojiSet: EMOJI_FOOD
				})
			},
			{
				id: "memory-food-8",
				name: "记忆·食物 8 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 8,
					emojiSet: EMOJI_FOOD
				})
			},
			{
				id: "memory-symbols-6",
				name: "记忆·符号 6 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 6,
					emojiSet: EMOJI_SYMBOLS
				})
			},
			{
				id: "memory-symbols-8",
				name: "记忆·符号 8 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 8,
					emojiSet: EMOJI_SYMBOLS
				})
			},
			{
				id: "memory-fruits-8",
				name: "记忆·水果 8 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 8,
					emojiSet: EMOJI_FRUITS
				})
			},
			{
				id: "memory-fruits-12",
				name: "记忆·水果 12 对",
				icon: "🃏",
				Component: bind(Memory, {
					pairs: 12,
					emojiSet: EMOJI_FRUITS
				})
			},
			{
				id: "simon-5",
				name: "西蒙 5 回合",
				icon: "🎵",
				Component: bind(Simon, { rounds: 5 })
			},
			{
				id: "simon-10",
				name: "西蒙 10 回合",
				icon: "🎵",
				Component: bind(Simon, { rounds: 10 })
			},
			{
				id: "simon-15",
				name: "西蒙 15 回合",
				icon: "🎵",
				Component: bind(Simon, { rounds: 15 })
			},
			{
				id: "colorseq-3",
				name: "色序 3",
				icon: "💡",
				Component: bind(ColorSeq, { length: 3 })
			},
			{
				id: "colorseq-5",
				name: "色序 5",
				icon: "💡",
				Component: bind(ColorSeq, { length: 5 })
			},
			{
				id: "colorseq-8",
				name: "色序 8",
				icon: "💡",
				Component: bind(ColorSeq, { length: 8 })
			},
			{
				id: "lights-3",
				name: "熄灯 3×3",
				icon: "💡",
				Component: bind(LightsOut, {
					size: 3,
					scrambleMoves: 3
				})
			},
			{
				id: "lights-4",
				name: "熄灯 4×4",
				icon: "💡",
				Component: bind(LightsOut, {
					size: 4,
					scrambleMoves: 5
				})
			},
			{
				id: "lights-5",
				name: "熄灯 5×5",
				icon: "💡",
				Component: bind(LightsOut, {
					size: 5,
					scrambleMoves: 8
				})
			},
			{
				id: "slide-3",
				name: "华容道 3×3",
				icon: "🔢",
				Component: bind(SlidePuzzle, { size: 3 })
			},
			{
				id: "slide-4",
				name: "华容道 4×4",
				icon: "🔢",
				Component: bind(SlidePuzzle, { size: 4 })
			},
			{
				id: "slide-5",
				name: "华容道 5×5",
				icon: "🔢",
				Component: bind(SlidePuzzle, { size: 5 })
			},
			{
				id: "peg-5",
				name: "钻石 5×5",
				icon: "💎",
				Component: bind(Peg, { size: 5 })
			},
			{
				id: "peg-7",
				name: "钻石 7×7",
				icon: "💎",
				Component: bind(Peg, { size: 7 })
			},
			{
				id: "mastermind-3-4",
				name: "大师码 3位4色",
				icon: "🧩",
				Component: bind(Mastermind, {
					length: 3,
					colors: 4,
					guesses: 8
				})
			},
			{
				id: "mastermind-4-4",
				name: "大师码 4位4色",
				icon: "🧩",
				Component: bind(Mastermind, {
					length: 4,
					colors: 4,
					guesses: 8
				})
			},
			{
				id: "mastermind-4-6",
				name: "大师码 4位6色",
				icon: "🧩",
				Component: bind(Mastermind, {
					length: 4,
					colors: 6,
					guesses: 10
				})
			},
			{
				id: "mastermind-5-6",
				name: "大师码 5位6色",
				icon: "🧩",
				Component: bind(Mastermind, {
					length: 5,
					colors: 6,
					guesses: 12
				})
			},
			{
				id: "24game-3",
				name: "算24点 3 题",
				icon: "🔢",
				Component: bind(TwentyFour, { rounds: 3 })
			},
			{
				id: "24game-5",
				name: "算24点 5 题",
				icon: "🔢",
				Component: bind(TwentyFour, { rounds: 5 })
			},
			{
				id: "24game-10",
				name: "算24点 10 题",
				icon: "🔢",
				Component: bind(TwentyFour, { rounds: 10 })
			},
			...[
				{
					id: "water-2-3-1",
					name: "倒水 3·2 目标1L",
					caps: [3, 2],
					target: 1
				},
				{
					id: "water-3-5-4",
					name: "倒水 5·3·2 目标4L",
					caps: [
						5,
						3,
						2
					],
					target: 4
				},
				{
					id: "water-3-8-4",
					name: "倒水 8·5·3 目标4L",
					caps: [
						8,
						5,
						3
					],
					target: 4
				},
				{
					id: "water-4-6-3",
					name: "倒水 6·5·2·1 目标3L",
					caps: [
						6,
						5,
						2,
						1
					],
					target: 3
				}
			].map((p) => ({
				id: p.id,
				name: p.name,
				icon: "🚰",
				Component: bind(Water, {
					caps: [...p.caps],
					target: p.target
				})
			})),
			{
				id: "hanoi-3",
				name: "汉诺塔 3盘",
				icon: "🗼",
				Component: bind(Hanoi, { disks: 3 })
			},
			{
				id: "hanoi-4",
				name: "汉诺塔 4盘",
				icon: "🗼",
				Component: bind(Hanoi, { disks: 4 })
			},
			{
				id: "hanoi-5",
				name: "汉诺塔 5盘",
				icon: "🗼",
				Component: bind(Hanoi, { disks: 5 })
			},
			{
				id: "hanoi-6",
				name: "汉诺塔 6盘",
				icon: "🗼",
				Component: bind(Hanoi, { disks: 6 })
			},
			{
				id: "connect4-7-6",
				name: "四连棋 7×6",
				icon: "🔴",
				Component: bind(Connect4, {
					cols: 7,
					rows: 6,
					ai: false
				})
			},
			{
				id: "connect4-ai",
				name: "四连棋 vs AI",
				icon: "🔴",
				Component: bind(Connect4, {
					cols: 7,
					rows: 6,
					ai: true
				})
			},
			{
				id: "connect4-5-5",
				name: "四连棋 5×5",
				icon: "🔴",
				Component: bind(Connect4, {
					cols: 5,
					rows: 5,
					ai: false
				})
			},
			{
				id: "connect4-6-5",
				name: "四连棋 6×5",
				icon: "🔴",
				Component: bind(Connect4, {
					cols: 6,
					rows: 5,
					ai: false
				})
			},
			{
				id: "knight-5",
				name: "骑士 5×5",
				icon: "♞",
				Component: bind(Knight, { size: 5 })
			},
			{
				id: "knight-6",
				name: "骑士 6×6",
				icon: "♞",
				Component: bind(Knight, { size: 6 })
			},
			{
				id: "knight-7",
				name: "骑士 7×7",
				icon: "♞",
				Component: bind(Knight, { size: 7 })
			},
			{
				id: "knight-8",
				name: "骑士 8×8",
				icon: "♞",
				Component: bind(Knight, { size: 8 })
			},
			{
				id: "mines-5-3",
				name: "扫雷 5×5·3",
				icon: "💣",
				Component: bind(Mines, {
					size: 5,
					mines: 3
				})
			},
			{
				id: "mines-5-5",
				name: "扫雷 5×5·5",
				icon: "💣",
				Component: bind(Mines, {
					size: 5,
					mines: 5
				})
			},
			{
				id: "mines-6-6",
				name: "扫雷 6×6·6",
				icon: "💣",
				Component: bind(Mines, {
					size: 6,
					mines: 6
				})
			},
			{
				id: "mines-6-8",
				name: "扫雷 6×6·8",
				icon: "💣",
				Component: bind(Mines, {
					size: 6,
					mines: 8
				})
			},
			{
				id: "mines-7-8",
				name: "扫雷 7×7·8",
				icon: "💣",
				Component: bind(Mines, {
					size: 7,
					mines: 8
				})
			},
			{
				id: "mines-7-10",
				name: "扫雷 7×7·10",
				icon: "💣",
				Component: bind(Mines, {
					size: 7,
					mines: 10
				})
			},
			{
				id: "mines-8-10",
				name: "扫雷 8×8·10",
				icon: "💣",
				Component: bind(Mines, {
					size: 8,
					mines: 10
				})
			},
			{
				id: "mines-8-15",
				name: "扫雷 8×8·15",
				icon: "💣",
				Component: bind(Mines, {
					size: 8,
					mines: 15
				})
			},
			{
				id: "sudoku-4",
				name: "数独 4×4",
				icon: "🔢",
				Component: bind(Sudoku, { size: 4 })
			},
			{
				id: "sudoku-6",
				name: "数独 6×6",
				icon: "🔢",
				Component: bind(Sudoku, { size: 6 })
			},
			{
				id: "nonogram-5",
				name: "数织 5×5",
				icon: "🖼️",
				Component: bind(Nonogram, { size: 5 })
			},
			{
				id: "nonogram-7",
				name: "数织 7×7",
				icon: "🖼️",
				Component: bind(Nonogram, { size: 7 })
			},
			{
				id: "nonogram-8",
				name: "数织 8×8",
				icon: "🖼️",
				Component: bind(Nonogram, { size: 8 })
			},
			{
				id: "2048-3-128",
				name: "2048 目标128",
				icon: "🔢",
				Component: bind(Game2048, {
					size: 3,
					target: 128
				})
			},
			{
				id: "2048-4-256",
				name: "2048 目标256",
				icon: "🔢",
				Component: bind(Game2048, {
					size: 4,
					target: 256
				})
			},
			{
				id: "2048-4-512",
				name: "2048 目标512",
				icon: "🔢",
				Component: bind(Game2048, {
					size: 4,
					target: 512
				})
			},
			{
				id: "2048-4-1024",
				name: "2048 目标1024",
				icon: "🔢",
				Component: bind(Game2048, {
					size: 4,
					target: 1024
				})
			},
			{
				id: "2048-5-2048",
				name: "2048 目标2048",
				icon: "🔢",
				Component: bind(Game2048, {
					size: 5,
					target: 2048
				})
			},
			{
				id: "nqueens-4",
				name: "4皇后",
				icon: "♛",
				Component: bind(NQueens, { size: 4 })
			},
			{
				id: "nqueens-5",
				name: "5皇后",
				icon: "♛",
				Component: bind(NQueens, { size: 5 })
			},
			{
				id: "nqueens-6",
				name: "6皇后",
				icon: "♛",
				Component: bind(NQueens, { size: 6 })
			},
			{
				id: "nqueens-7",
				name: "7皇后",
				icon: "♛",
				Component: bind(NQueens, { size: 7 })
			},
			{
				id: "nqueens-8",
				name: "8皇后",
				icon: "♛",
				Component: bind(NQueens, { size: 8 })
			},
			{
				id: "pathfind-4-16",
				name: "寻路 4×4·16",
				icon: "🛤️",
				Component: bind(Pathfind, {
					size: 4,
					length: 16
				})
			},
			{
				id: "pathfind-5-25",
				name: "寻路 5×5·25",
				icon: "🛤️",
				Component: bind(Pathfind, {
					size: 5,
					length: 25
				})
			},
			{
				id: "pathfind-6-36",
				name: "寻路 6×6·36",
				icon: "🛤️",
				Component: bind(Pathfind, {
					size: 6,
					length: 36
				})
			},
			{
				id: "pathfind-7-49",
				name: "寻路 7×7·49",
				icon: "🛤️",
				Component: bind(Pathfind, {
					size: 7,
					length: 49
				})
			},
			{
				id: "snake-10",
				name: "贪吃蛇 10×10",
				icon: "🐍",
				Component: bind(Snake, {
					size: 10,
					speedMs: 200
				})
			},
			{
				id: "snake-12",
				name: "贪吃蛇 12×12",
				icon: "🐍",
				Component: bind(Snake, {
					size: 12,
					speedMs: 180
				})
			},
			{
				id: "snake-15",
				name: "贪吃蛇 15×15",
				icon: "🐍",
				Component: bind(Snake, {
					size: 15,
					speedMs: 160
				})
			},
			{
				id: "snake-15-fast",
				name: "贪吃蛇 15·快",
				icon: "🐍",
				Component: bind(Snake, {
					size: 15,
					speedMs: 100
				})
			},
			{
				id: "snake-20",
				name: "贪吃蛇 20×20",
				icon: "🐍",
				Component: bind(Snake, {
					size: 20,
					speedMs: 140
				})
			},
			{
				id: "breakout-easy",
				name: "打砖块·易",
				icon: "🧱",
				Component: bind(Breakout, {
					rows: 3,
					cols: 6,
					lives: 5
				})
			},
			{
				id: "breakout-med",
				name: "打砖块·中",
				icon: "🧱",
				Component: bind(Breakout, {
					rows: 4,
					cols: 8,
					lives: 3
				})
			},
			{
				id: "breakout-hard",
				name: "打砖块·难",
				icon: "🧱",
				Component: bind(Breakout, {
					rows: 5,
					cols: 10,
					lives: 2
				})
			},
			{
				id: "pong-slow",
				name: "弹球·慢",
				icon: "🏓",
				Component: bind(Pong, { speedMs: 30 })
			},
			{
				id: "pong-fast",
				name: "弹球·快",
				icon: "🏓",
				Component: bind(Pong, { speedMs: 16 })
			},
			{
				id: "flappy-easy",
				name: "飞翔·易",
				icon: "🐤",
				Component: bind(Flappy, {
					gap: 120,
					speed: 2
				})
			},
			{
				id: "flappy-med",
				name: "飞翔·中",
				icon: "🐤",
				Component: bind(Flappy, {
					gap: 90,
					speed: 3
				})
			},
			{
				id: "flappy-hard",
				name: "飞翔·难",
				icon: "🐤",
				Component: bind(Flappy, {
					gap: 70,
					speed: 4
				})
			},
			{
				id: "dodge-5",
				name: "闪避 5×5",
				icon: "⬇️",
				Component: bind(Dodge, {
					size: 5,
					obstacles: 1,
					speedMs: 500
				})
			},
			{
				id: "dodge-7",
				name: "闪避 7×7",
				icon: "⬇️",
				Component: bind(Dodge, {
					size: 7,
					obstacles: 2,
					speedMs: 400
				})
			},
			{
				id: "dodge-9",
				name: "闪避 9×9",
				icon: "⬇️",
				Component: bind(Dodge, {
					size: 9,
					obstacles: 3,
					speedMs: 300
				})
			},
			{
				id: "dino-slow",
				name: "恐龙·慢",
				icon: "🦖",
				Component: bind(Dino, { speed: 3 })
			},
			{
				id: "dino-med",
				name: "恐龙·中",
				icon: "🦖",
				Component: bind(Dino, { speed: 5 })
			},
			{
				id: "dino-fast",
				name: "恐龙·快",
				icon: "🦖",
				Component: bind(Dino, { speed: 7 })
			},
			{
				id: "asteroids-3",
				name: "陨石·3 颗",
				icon: "☄️",
				Component: bind(Asteroids, { count: 3 })
			},
			{
				id: "asteroids-5",
				name: "陨石·5 颗",
				icon: "☄️",
				Component: bind(Asteroids, { count: 5 })
			},
			{
				id: "asteroids-8",
				name: "陨石·8 颗",
				icon: "☄️",
				Component: bind(Asteroids, { count: 8 })
			},
			{
				id: "maze-5",
				name: "迷宫 5×5",
				icon: "🌀",
				Component: bind(Maze, { size: 5 })
			},
			{
				id: "maze-8",
				name: "迷宫 8×8",
				icon: "🌀",
				Component: bind(Maze, { size: 8 })
			},
			{
				id: "maze-10",
				name: "迷宫 10×10",
				icon: "🌀",
				Component: bind(Maze, { size: 10 })
			},
			{
				id: "maze-12",
				name: "迷宫 12×12",
				icon: "🌀",
				Component: bind(Maze, { size: 12 })
			},
			{
				id: "catch-5",
				name: "接物品 5×5",
				icon: "🧺",
				Component: bind(Catch, {
					size: 5,
					good: "⭐",
					bad: "💣",
					durationSec: 30
				})
			},
			{
				id: "catch-7",
				name: "接物品 7×7",
				icon: "🧺",
				Component: bind(Catch, {
					size: 7,
					good: "🍎",
					bad: "🍂",
					durationSec: 45
				})
			},
			{
				id: "catch-9",
				name: "接物品 9×9",
				icon: "🧺",
				Component: bind(Catch, {
					size: 9,
					good: "🪙",
					bad: "💀",
					durationSec: 60
				})
			},
			{
				id: "codebase-trivia",
				name: "代码库选择题",
				icon: "🧑‍💻",
				Component: bind(Trivia, {
					category: "codebase",
					questions: 10
				})
			},
			{
				id: "codebase-fillblank",
				name: "代码库填空题",
				icon: "✍️",
				Component: bind(Riddle, {
					riddles: QUIZ_CODEBASE,
					title: "代码库填空"
				})
			}
		]);
		/**
		* Fold rules: same-family variants collapse into one menu group.
		* Order matters — the FIRST matching rule wins, so longer/specific
		* prefixes (e.g. `colorseq-` before `color-`) must come first.
		* Games matching no rule render as standalone entries.
		*/
		const GROUP_RULES = Object.freeze([
			{
				prefix: "click-",
				group: {
					id: "grp-click",
					name: "连点",
					icon: "🖱️"
				}
			},
			{
				prefix: "reaction-",
				group: {
					id: "grp-reaction",
					name: "反应测试",
					icon: "⚡"
				}
			},
			{
				prefix: "aim-",
				group: {
					id: "grp-aim",
					name: "瞄准训练",
					icon: "🎯"
				}
			},
			{
				prefix: "whack-",
				group: {
					id: "grp-whack",
					name: "打地鼠",
					icon: "🐹"
				}
			},
			{
				prefix: "bubble-",
				group: {
					id: "grp-bubble",
					name: "泡泡纸",
					icon: "🫧"
				}
			},
			{
				prefix: "etch-",
				group: {
					id: "grp-etch",
					name: "画板",
					icon: "✏️"
				}
			},
			{
				prefix: "pixel-",
				group: {
					id: "grp-pixel",
					name: "像素画",
					icon: "🎨"
				}
			},
			{
				prefix: "numguess-",
				group: {
					id: "grp-numguess",
					name: "猜数字",
					icon: "🔢"
				}
			},
			{
				prefix: "math-",
				group: {
					id: "grp-math",
					name: "数学测验",
					icon: "➗"
				}
			},
			{
				prefix: "trivia-",
				group: {
					id: "grp-trivia",
					name: "知识问答",
					icon: "📚"
				}
			},
			{
				prefix: "hangman-",
				group: {
					id: "grp-hangman",
					name: "猜单词",
					icon: "🕵️"
				}
			},
			{
				prefix: "scramble-",
				group: {
					id: "grp-scramble",
					name: "字母重组",
					icon: "🔤"
				}
			},
			{
				prefix: "typing-",
				group: {
					id: "grp-typing",
					name: "打字测试",
					icon: "⌨️"
				}
			},
			{
				prefix: "stroop-",
				group: {
					id: "grp-stroop",
					name: "斯特鲁普",
					icon: "🧠"
				}
			},
			{
				prefix: "coin-",
				group: {
					id: "grp-coin",
					name: "硬币连胜",
					icon: "🪙"
				}
			},
			{
				prefix: "dice-",
				group: {
					id: "grp-dice",
					name: "骰子",
					icon: "🎲"
				}
			},
			{
				prefix: "spinner-",
				group: {
					id: "grp-spinner",
					name: "轮盘",
					icon: "🎡"
				}
			},
			{
				prefix: "colorseq-",
				group: {
					id: "grp-colorseq",
					name: "色序记忆",
					icon: "💡"
				}
			},
			{
				prefix: "color-",
				group: {
					id: "grp-colorpick",
					name: "辨色",
					icon: "🌈"
				}
			},
			{
				prefix: "slots-",
				group: {
					id: "grp-slots",
					name: "老虎机",
					icon: "🎰"
				}
			},
			{
				prefix: "war-",
				group: {
					id: "grp-war",
					name: "战争卡牌",
					icon: "⚔️"
				}
			},
			{
				suffix: "-clicker",
				group: {
					id: "grp-clicker",
					name: "摸宠物",
					icon: "🐾"
				}
			},
			{
				prefix: "riddles",
				group: {
					id: "grp-riddles",
					name: "脑筋急转弯",
					icon: "🤔"
				}
			},
			{
				prefix: "blackjack",
				group: {
					id: "grp-blackjack",
					name: "21点",
					icon: "🃏"
				}
			},
			{
				prefix: "highlow",
				group: {
					id: "grp-highlow",
					name: "大小猜牌",
					icon: "🃏"
				}
			},
			{
				prefix: "ttt-",
				group: {
					id: "grp-ttt",
					name: "井字棋",
					icon: "⭕"
				}
			},
			{
				prefix: "memory-",
				group: {
					id: "grp-memory",
					name: "记忆翻牌",
					icon: "🃏"
				}
			},
			{
				prefix: "simon-",
				group: {
					id: "grp-simon",
					name: "西蒙",
					icon: "🎵"
				}
			},
			{
				prefix: "lights-",
				group: {
					id: "grp-lights",
					name: "熄灯",
					icon: "💡"
				}
			},
			{
				prefix: "slide-",
				group: {
					id: "grp-slide",
					name: "华容道",
					icon: "🔢"
				}
			},
			{
				prefix: "peg-",
				group: {
					id: "grp-peg",
					name: "独立钻石",
					icon: "💎"
				}
			},
			{
				prefix: "mastermind-",
				group: {
					id: "grp-mastermind",
					name: "大师码",
					icon: "🧩"
				}
			},
			{
				prefix: "24game-",
				group: {
					id: "grp-24",
					name: "算24点",
					icon: "🔢"
				}
			},
			{
				prefix: "water-",
				group: {
					id: "grp-water",
					name: "倒水",
					icon: "🚰"
				}
			},
			{
				prefix: "hanoi-",
				group: {
					id: "grp-hanoi",
					name: "汉诺塔",
					icon: "🗼"
				}
			},
			{
				prefix: "connect4-",
				group: {
					id: "grp-connect4",
					name: "四连棋",
					icon: "🔴"
				}
			},
			{
				prefix: "knight-",
				group: {
					id: "grp-knight",
					name: "骑士巡游",
					icon: "♞"
				}
			},
			{
				prefix: "mines-",
				group: {
					id: "grp-mines",
					name: "扫雷",
					icon: "💣"
				}
			},
			{
				prefix: "sudoku-",
				group: {
					id: "grp-sudoku",
					name: "数独",
					icon: "🔢"
				}
			},
			{
				prefix: "nonogram-",
				group: {
					id: "grp-nonogram",
					name: "数织",
					icon: "🖼️"
				}
			},
			{
				prefix: "2048-",
				group: {
					id: "grp-2048",
					name: "2048",
					icon: "🔢"
				}
			},
			{
				prefix: "nqueens-",
				group: {
					id: "grp-nqueens",
					name: "N皇后",
					icon: "♛"
				}
			},
			{
				prefix: "pathfind-",
				group: {
					id: "grp-pathfind",
					name: "寻路",
					icon: "🛤️"
				}
			},
			{
				prefix: "snake-",
				group: {
					id: "grp-snake",
					name: "贪吃蛇",
					icon: "🐍"
				}
			},
			{
				prefix: "breakout-",
				group: {
					id: "grp-breakout",
					name: "打砖块",
					icon: "🧱"
				}
			},
			{
				prefix: "pong-",
				group: {
					id: "grp-pong",
					name: "弹球",
					icon: "🏓"
				}
			},
			{
				prefix: "flappy-",
				group: {
					id: "grp-flappy",
					name: "飞翔小鸟",
					icon: "🐤"
				}
			},
			{
				prefix: "dodge-",
				group: {
					id: "grp-dodge",
					name: "闪避",
					icon: "⬇️"
				}
			},
			{
				prefix: "dino-",
				group: {
					id: "grp-dino",
					name: "恐龙跑酷",
					icon: "🦖"
				}
			},
			{
				prefix: "asteroids-",
				group: {
					id: "grp-asteroids",
					name: "陨石躲避",
					icon: "☄️"
				}
			},
			{
				prefix: "maze-",
				group: {
					id: "grp-maze",
					name: "迷宫",
					icon: "🌀"
				}
			},
			{
				prefix: "catch-",
				group: {
					id: "grp-catch",
					name: "接物品",
					icon: "🧺"
				}
			},
			{
				prefix: "codebase-",
				group: {
					id: "grp-codebase",
					name: "代码库问答",
					icon: "🧑‍💻"
				}
			}
		]);
		/** Resolve the fold group for a catalog id (first matching rule, or null). */
		function applyGroupRule(id) {
			for (const rule of GROUP_RULES) {
				if (rule.prefix !== void 0 && id.startsWith(rule.prefix)) return rule.group;
				if (rule.suffix !== void 0 && id.endsWith(rule.suffix)) return rule.group;
			}
			return null;
		}
		//#endregion
		//#region src/client/games/mini/index.ts
		/** Register every game in the mini catalog; returns a disposer that removes all. */
		function registerMiniGames(registry) {
			const disposers = MINI_CATALOG.map((game) => {
				const group = applyGroupRule(game.id);
				return group === null ? game : {
					...game,
					group
				};
			}).map((game) => registry.register(game));
			return () => {
				for (const d of disposers) d();
			};
		}
		//#endregion
		//#region src/client/games/index.ts
		/** Register the built-in game set; returns a disposer that removes all. */
		function registerBuiltinGames(registry) {
			const disposers = [
				registry.register({
					id: "wordle",
					name: "Wordle",
					icon: "📖",
					Component: Wordle
				}),
				registry.register({
					id: "match3",
					name: "消消乐",
					icon: "💎",
					Component: Match3
				}),
				registerMiniGames(registry)
			];
			return () => {
				for (const d of disposers) d();
			};
		}
		//#endregion
		//#region \0dsh-css:D:\Projects\deepseek-harness\dsh-d399\src\client\games\webframe\WebFrame.module.css.mjs
		const css = ".d14ghev_wrap {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 360px;\n  background: #0f1117;\n  font-family: ui-sans-serif, system-ui, sans-serif;\n}\n\n.d14ghev_frame {\n  flex: 1;\n  width: 100%;\n  min-height: 360px;\n  border: none;\n  background: #fff;\n  pointer-events: auto;\n}\n\n.d14ghev_openExternal {\n  position: absolute;\n  right: 8px;\n  bottom: 8px;\n  padding: 4px 10px;\n  background: #0009;\n  color: #e8e8e8;\n  border-radius: 6px;\n  font-size: 11px;\n  text-decoration: none;\n  pointer-events: auto;\n  backdrop-filter: blur(4px);\n}\n.d14ghev_openExternal:hover { background: #000c; color: #fff; }\n";
		const classMap = {
			"wrap": "d14ghev_wrap",
			"frame": "d14ghev_frame",
			"openExternal": "d14ghev_openExternal"
		};
		const tagId = "@huanlin/dsh-plugin-d399/WebFrame.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@huanlin/dsh-plugin-d399";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/games/webframe/WebFrame.tsx
		/**
		* @param url - the page URL to embed.
		* @param onClose - close the game modal (unused by the iframe itself, but required by GameProps).
		*/
		function WebFrame({ url, allowOpenExternal = true }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("iframe", {
					className: classMap.frame,
					src: url,
					title: url,
					sandbox: "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation",
					referrerPolicy: "no-referrer",
					allow: "clipboard-read; clipboard-write; fullscreen"
				}), allowOpenExternal && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
					className: classMap.openExternal,
					href: url,
					target: "_blank",
					rel: "noopener noreferrer",
					children: "↗ 在新标签页打开"
				})]
			});
		}
		//#endregion
		//#region src/client/games/webframe/bookmarks.ts
		/**
		* Bookmark store: persists user-added webpage bookmarks to localStorage and
		* re-registers them as d399Games entries (one WebFrame per bookmark).
		*
		* Each bookmark becomes a game with id `webframe:<key>`, so the user can
		* add/remove/rename bookmarks at runtime and the menu updates live.
		*
		* @module @huanlin/dsh-plugin-d399/client/games/webframe/bookmarks
		*/
		/** localStorage key for the bookmark list. */
		const STORAGE_KEY = "dsh-d399:bookmarks";
		/** Read the persisted bookmark list (empty on first use / parse failure). */
		function loadBookmarks() {
			try {
				const raw = localStorage.getItem(STORAGE_KEY);
				if (raw === null) return [];
				const parsed = JSON.parse(raw);
				if (!Array.isArray(parsed)) return [];
				return parsed.filter(isBookmark);
			} catch {
				return [];
			}
		}
		/** Persist the bookmark list. */
		function saveBookmarks(bookmarks) {
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
			} catch {}
		}
		/** Type guard for a persisted bookmark entry. */
		function isBookmark(value) {
			if (value === null || typeof value !== "object") return false;
			const v = value;
			return typeof v.key === "string" && v.key !== "" && typeof v.name === "string" && v.name !== "" && typeof v.url === "string" && v.url !== "";
		}
		/** Generate a unique key for a new bookmark. */
		function newKey() {
			return `bm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
		}
		/**
		* The live bookmark store: holds the list, syncs to localStorage, and
		* re-registers game entries with the d399Games service on every change.
		*/
		var BookmarkStore = class {
			bookmarks;
			registry;
			registered = /* @__PURE__ */ new Map();
			listeners = /* @__PURE__ */ new Set();
			constructor(registry) {
				this.registry = registry;
				this.bookmarks = loadBookmarks();
				this.syncRegistrations();
			}
			/** Current bookmark list snapshot. */
			list() {
				return this.bookmarks;
			}
			/** Subscribe to bookmark changes; returns unsubscribe. */
			subscribe(listener) {
				this.listeners.add(listener);
				return () => {
					this.listeners.delete(listener);
				};
			}
			/** Add a bookmark; returns the new bookmark's key. */
			add(input) {
				const name = input.name.trim();
				let url = input.url.trim();
				if (name === "" || url === "") throw new Error("name and url are required");
				if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
				const bookmark = {
					key: newKey(),
					name,
					url,
					icon: input.icon
				};
				this.bookmarks = [...this.bookmarks, bookmark];
				this.persistAndSync();
				return bookmark.key;
			}
			/** Remove a bookmark by key. */
			remove(key) {
				this.bookmarks = this.bookmarks.filter((b) => b.key !== key);
				this.persistAndSync();
			}
			/** Dispose all registrations (called on plugin teardown). */
			dispose() {
				for (const dispose of this.registered.values()) dispose();
				this.registered.clear();
			}
			persistAndSync() {
				saveBookmarks(this.bookmarks);
				this.syncRegistrations();
				for (const fn of this.listeners) fn();
			}
			/** Reconcile the registry with the current bookmark list. */
			syncRegistrations() {
				const seen = /* @__PURE__ */ new Set();
				for (const bookmark of this.bookmarks) {
					seen.add(bookmark.key);
					if (this.registered.has(bookmark.key)) continue;
					const game = this.toGame(bookmark);
					const dispose = this.registry.register(game);
					this.registered.set(bookmark.key, dispose);
				}
				for (const [key, dispose] of this.registered) if (!seen.has(key)) {
					dispose();
					this.registered.delete(key);
				}
			}
			/** Build a d399Games Game entry for one bookmark. */
			toGame(bookmark) {
				const id = `webframe:${bookmark.key}`;
				const name = bookmark.name;
				const icon = bookmark.icon ?? "🌐";
				const url = bookmark.url;
				const Component = (_props) => (0, react.createElement)(WebFrame, {
					url,
					onClose: _props.onClose
				});
				return {
					id,
					name,
					icon,
					Component
				};
			}
		};
		//#endregion
		//#region src/client/index.tsx
		/** Required services: the client runtime (sessions + effect + provide). */
		const inject = ["sessions"];
		/** Default config (overridable via cordis.patch.yml `config` block). */
		const DEFAULT_CONFIG = {
			enabled: true,
			message: "❤深❤夜❤寂❤寞❤，❤来❤玩❤ D399❤",
			buttonText: "来♂"
		};
		/** Resolve the config from the (loosely-typed) cordis row config. */
		function resolveConfig(raw) {
			if (raw === null || typeof raw !== "object") return DEFAULT_CONFIG;
			const r = raw;
			return {
				enabled: typeof r.enabled === "boolean" ? r.enabled : DEFAULT_CONFIG.enabled,
				message: typeof r.message === "string" && r.message !== "" ? r.message : DEFAULT_CONFIG.message,
				buttonText: typeof r.buttonText === "string" && r.buttonText !== "" ? r.buttonText : DEFAULT_CONFIG.buttonText
			};
		}
		/**
		* Client plugin body: provide the d399Games service, register built-in
		* games, and mount the overlay.
		* @param ctx - client root context.
		* @param config - cordis row config (loosely typed; resolved to D399Config).
		*/
		function apply(ctx, config) {
			const resolved = resolveConfig(config);
			const registry = createGameRegistry();
			const bookmarkStore = new BookmarkStore(registry);
			ctx.provide("d399Games", registry);
			ctx.effect(() => registerBuiltinGames(registry), "dsh-d399: built-in games");
			ctx.effect(() => () => bookmarkStore.dispose(), "dsh-d399: bookmark store");
			ctx.effect(() => {
				let disposed = false;
				let root;
				let host;
				(async () => {
					if (disposed) return;
					try {
						host = document.createElement("div");
						host.setAttribute("data-dsh-d399", "");
						document.body.appendChild(host);
						root = (0, import_client.createRoot)(host);
						root.render((0, react.createElement)(D399Overlay, {
							ctx,
							registry,
							config: resolved,
							bookmarkStore
						}));
						console.log("[dsh-d399] overlay mounted ✓ (games:", registry.list().map((g) => g.id).join(","), ")");
					} catch (error) {
						console.error("[dsh-d399] mount error:", error);
					}
				})();
				return () => {
					disposed = true;
					root?.unmount();
					host?.remove();
				};
			}, "dsh-d399: overlay mount");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map