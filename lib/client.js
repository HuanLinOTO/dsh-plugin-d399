window.__ModuleLoader__.load({
	id: "@dsh-external/dsh-d399",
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
		* @module @dsh-external/dsh-d399/client/useSessionRunning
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
		const css$4 = ".dta76uo_wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px;\n  border-top: 1px solid #1e2128;\n  font-family: ui-sans-serif, system-ui, sans-serif;\n}\n\n.dta76uo_sectionTitle {\n  font-size: 12px;\n  font-weight: 700;\n  color: #888;\n  text-transform: uppercase;\n  letter-spacing: 1px;\n}\n\n.dta76uo_form {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n.dta76uo_input {\n  flex: 1;\n  min-width: 80px;\n  padding: 6px 10px;\n  background: #1a1d24;\n  border: 1px solid #2a2d36;\n  border-radius: 6px;\n  color: #e8e8e8;\n  font-size: 12px;\n  font-family: inherit;\n  pointer-events: auto;\n}\n.dta76uo_input:focus {\n  outline: none;\n  border-color: #4a9eff;\n}\n.dta76uo_input::placeholder { color: #555; }\n\n.dta76uo_addBtn {\n  padding: 6px 12px;\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  border-radius: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  pointer-events: auto;\n  white-space: nowrap;\n}\n.dta76uo_addBtn:hover:not(:disabled) { background: #3a8eef; }\n.dta76uo_addBtn:disabled { background: #2a2d36; color: #555; cursor: not-allowed; }\n\n.dta76uo_error {\n  font-size: 11px;\n  color: #e74c3c;\n  padding: 2px 4px;\n}\n\n.dta76uo_list {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-height: 120px;\n  overflow-y: auto;\n}\n\n.dta76uo_row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 8px;\n  background: #1a1d24;\n  border-radius: 6px;\n  font-size: 12px;\n}\n\n.dta76uo_rowIcon { font-size: 14px; }\n.dta76uo_rowName { flex: 1; color: #e8e8e8; }\n\n.dta76uo_rowDelete {\n  background: transparent;\n  border: none;\n  color: #666;\n  font-size: 12px;\n  cursor: pointer;\n  padding: 2px 6px;\n  border-radius: 4px;\n  pointer-events: auto;\n}\n.dta76uo_rowDelete:hover { color: #e74c3c; background: #ffffff14; }\n";
		const classMap$4 = {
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
		const tagId$4 = "@dsh-external/dsh-d399/BookmarkPanel.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$4) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-external/dsh-d399";
			tag.dataset.pluginCss = tagId$4;
			tag.textContent = css$4;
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
		* @module @dsh-external/dsh-d399/client/games/webframe/BookmarkPanel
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
				className: classMap$4.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$4.sectionTitle,
						children: "🌐 自定义网页"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$4.form,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: classMap$4.input,
								type: "text",
								placeholder: "名称（如：2048）",
								value: name,
								onChange: (e) => setName(e.target.value),
								onKeyDown: handleKeyDown
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: classMap$4.input,
								type: "text",
								placeholder: "网址（如：play2048.co）",
								value: url,
								onChange: (e) => setUrl(e.target.value),
								onKeyDown: handleKeyDown
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$4.addBtn,
								onClick: handleAdd,
								disabled: name.trim() === "" || url.trim() === "",
								children: "+ 添加"
							})
						]
					}),
					error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$4.error,
						children: error
					}),
					bookmarks.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$4.list,
						children: bookmarks.map((b) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$4.row,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: classMap$4.rowIcon,
									children: b.icon ?? "🌐"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: classMap$4.rowName,
									children: b.name
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$4.rowDelete,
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
		const css$3 = ".del8w0p_overlay {\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  z-index: 2147483000;\n}\n\n/* ── Teaser ─────────────────────────────────────────── */\n.del8w0p_teaser {\n  position: absolute;\n  right: 16px;\n  bottom: 16px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 10px 14px;\n  background: linear-gradient(135deg, #1a1d24 0%, #2a1d3a 100%);\n  color: #e8e8e8;\n  border: 1px solid #4a3a6a;\n  border-radius: 12px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(74, 158, 255, 0.1);\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  font-size: 13px;\n  pointer-events: auto;\n  animation: d399-slide-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n\n@keyframes d399-slide-in {\n  from { transform: translateY(20px) scale(0.95); opacity: 0; }\n  to   { transform: translateY(0) scale(1); opacity: 1; }\n}\n\n.del8w0p_teaserMsg {\n  white-space: pre-wrap;\n  color: #c9b8e8;\n  font-weight: 500;\n}\n\n.del8w0p_teaserBtn {\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  padding: 6px 14px;\n  border-radius: 8px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background 0.15s ease, transform 0.1s ease;\n}\n.del8w0p_teaserBtn:hover { background: #3a8eef; }\n.del8w0p_teaserBtn:active { transform: scale(0.95); }\n\n.del8w0p_teaserClose {\n  background: transparent;\n  border: none;\n  color: #666;\n  font-size: 14px;\n  cursor: pointer;\n  padding: 2px 6px;\n  border-radius: 4px;\n  line-height: 1;\n}\n.del8w0p_teaserClose:hover { color: #fff; background: #ffffff14; }\n\n/* ── Menu ───────────────────────────────────────────── */\n.del8w0p_menu {\n  position: absolute;\n  right: 16px;\n  bottom: 16px;\n  width: min(320px, 90vw);\n  max-height: 70vh;\n  display: flex;\n  flex-direction: column;\n  background: #0f1117;\n  color: #e8e8e8;\n  border: 1px solid #2a2d36;\n  border-radius: 14px;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  pointer-events: auto;\n  overflow: hidden;\n  animation: d399-pop 0.2s ease;\n}\n\n@keyframes d399-pop {\n  from { transform: scale(0.9); opacity: 0; }\n  to   { transform: scale(1); opacity: 1; }\n}\n\n.del8w0p_menuHeader {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 14px;\n  border-bottom: 1px solid #1e2128;\n}\n\n.del8w0p_menuTitle {\n  font-size: 15px;\n  font-weight: 700;\n}\n\n.del8w0p_closeBtn {\n  background: transparent;\n  border: none;\n  color: #888;\n  font-size: 16px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n}\n.del8w0p_closeBtn:hover { color: #fff; background: #ffffff14; }\n\n.del8w0p_gameList {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px;\n  overflow-y: auto;\n  flex: 1;\n  min-height: 0;\n}\n\n.del8w0p_empty {\n  color: #666;\n  font-size: 13px;\n  text-align: center;\n  padding: 20px 0;\n}\n\n.del8w0p_gameCard {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  background: #1a1d24;\n  border: 1px solid #2a2d36;\n  border-radius: 10px;\n  color: #e8e8e8;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease;\n  text-align: left;\n}\n.del8w0p_gameCard:hover {\n  background: #232631;\n  border-color: #4a9eff;\n}\n\n.del8w0p_gameIcon {\n  font-size: 20px;\n  line-height: 1;\n}\n\n.del8w0p_gameName {\n  flex: 1;\n}\n\n/* ── Game modal ─────────────────────────────────────── */\n.del8w0p_gameModal {\n  position: absolute;\n  right: 16px;\n  bottom: 16px;\n  width: min(480px, 92vw);\n  max-height: 85vh;\n  display: flex;\n  flex-direction: column;\n  background: #0f1117;\n  color: #e8e8e8;\n  border: 1px solid #2a2d36;\n  border-radius: 14px;\n  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7);\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  pointer-events: auto;\n  overflow: hidden;\n  animation: d399-pop 0.2s ease;\n}\n\n.del8w0p_gameHeader {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-bottom: 1px solid #1e2128;\n}\n\n.del8w0p_backBtn {\n  background: transparent;\n  border: none;\n  color: #4a9eff;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n  font-weight: 600;\n}\n.del8w0p_backBtn:hover { background: #ffffff14; }\n\n.del8w0p_gameTitle {\n  flex: 1;\n  font-size: 14px;\n  font-weight: 700;\n  text-align: center;\n}\n\n.del8w0p_gameBody {\n  flex: 1;\n  overflow-y: auto;\n}\n";
		const classMap$3 = {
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
			"gameModal": "del8w0p_gameModal",
			"gameHeader": "del8w0p_gameHeader",
			"backBtn": "del8w0p_backBtn",
			"gameTitle": "del8w0p_gameTitle",
			"gameBody": "del8w0p_gameBody"
		};
		const tagId$3 = "@dsh-external/dsh-d399/D399.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$3) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-external/dsh-d399";
			tag.dataset.pluginCss = tagId$3;
			tag.textContent = css$3;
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
		* @module @dsh-external/dsh-d399/client/D399Overlay
		*/
		/** Subscribe to the game registry snapshot (useSyncExternalStore glue). */
		function useGames(registry) {
			return (0, react.useSyncExternalStore)((cb) => subscribeRegistry(registry, cb), () => getRegistrySnapshot(registry), () => getRegistrySnapshot(registry));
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
				className: classMap$3.overlay,
				children: [
					mode === "teaser" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$3.teaser,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: classMap$3.teaserMsg,
								children: config.message
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$3.teaserBtn,
								onClick: openMenu,
								children: config.buttonText
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$3.teaserClose,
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
						className: classMap$3.menu,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: classMap$3.menuHeader,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: classMap$3.menuTitle,
									children: "🎮 贪玩蓝鲸"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$3.closeBtn,
									onClick: closeAll,
									children: "✕"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: classMap$3.gameList,
								children: [games.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: classMap$3.empty,
									children: "暂无可用游戏"
								}), games.map((g) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: classMap$3.gameCard,
									onClick: () => startGame(g.id),
									children: [g.icon !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: classMap$3.gameIcon,
										children: g.icon
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: classMap$3.gameName,
										children: g.name
									})]
								}, g.id))]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BookmarkPanel, {
								store: bookmarkStore,
								onOpenBookmark: (key) => startGame(`webframe:${key}`)
							})
						]
					}),
					mode === "playing" && activeGame !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$3.gameModal,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$3.gameHeader,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$3.backBtn,
									onClick: backToMenu,
									children: "← 菜单"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: classMap$3.gameTitle,
									children: [activeGame.icon !== void 0 ? `${activeGame.icon} ` : "", activeGame.name]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: classMap$3.closeBtn,
									onClick: closeAll,
									children: "✕"
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$3.gameBody,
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
		* @module @dsh-external/dsh-d399/client/games/wordle/words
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
		const css$2 = ".dr4kjnr_wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  background: #0f1117;\n  color: #e8e8e8;\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  user-select: none;\n}\n\n.dr4kjnr_header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.dr4kjnr_title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: 2px;\n}\n\n.dr4kjnr_closeBtn {\n  background: transparent;\n  border: none;\n  color: #888;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n}\n.dr4kjnr_closeBtn:hover { color: #fff; background: #ffffff14; }\n\n.dr4kjnr_grid {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  align-items: center;\n}\n\n.dr4kjnr_row {\n  display: flex;\n  gap: 6px;\n}\n\n.dr4kjnr_cell {\n  width: 38px;\n  height: 38px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  font-weight: 700;\n  text-transform: uppercase;\n  border: 2px solid #2a2d36;\n  border-radius: 4px;\n  background: #1a1d24;\n  color: #e8e8e8;\n}\n\n.dr4kjnr_empty { /* default cell look */ }\n.dr4kjnr_correct { background: #538d4e; border-color: #538d4e; color: #fff; }\n.dr4kjnr_present { background: #b59f3b; border-color: #b59f3b; color: #fff; }\n.dr4kjnr_absent  { background: #3a3d44; border-color: #3a3d44; color: #888; }\n\n.dr4kjnr_shake {\n  animation: d399-shake 0.4s ease;\n}\n@keyframes d399-shake {\n  0%, 100% { transform: translateX(0); }\n  25% { transform: translateX(-6px); }\n  75% { transform: translateX(6px); }\n}\n\n.dr4kjnr_footer {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.dr4kjnr_resultText {\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.dr4kjnr_actionBtn {\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  padding: 6px 14px;\n  border-radius: 6px;\n  font-size: 13px;\n  cursor: pointer;\n  font-weight: 600;\n}\n.dr4kjnr_actionBtn:hover { background: #3a8eef; }\n\n.dr4kjnr_keyboard {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  align-items: center;\n  margin-top: 4px;\n}\n\n.dr4kjnr_kbRow {\n  display: flex;\n  gap: 5px;\n}\n\n.dr4kjnr_key {\n  min-width: 28px;\n  height: 40px;\n  padding: 0 6px;\n  background: #2a2d36;\n  color: #e8e8e8;\n  border: none;\n  border-radius: 5px;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.dr4kjnr_key:hover { background: #3a3d46; }\n.dr4kjnr_keyAction { min-width: 48px; font-size: 11px; }\n\n.dr4kjnr_key.dr4kjnr_correct { background: #538d4e; color: #fff; }\n.dr4kjnr_key.dr4kjnr_present { background: #b59f3b; color: #fff; }\n.dr4kjnr_key.dr4kjnr_absent  { background: #1a1d24; color: #666; }\n";
		const classMap$2 = {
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
		const tagId$2 = "@dsh-external/dsh-d399/Wordle.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$2) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-external/dsh-d399";
			tag.dataset.pluginCss = tagId$2;
			tag.textContent = css$2;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/games/wordle/Wordle.tsx
		/**
		* Wordle game component. The player guesses a 5-letter word in 6 tries;
		* each guess gets per-letter feedback (correct/present/absent). Keyboard
		* input + on-screen keyboard both supported.
		*
		* @module @dsh-external/dsh-d399/client/games/wordle/Wordle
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
				className: classMap$2.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$2.header,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
							className: classMap$2.title,
							children: "Wordle"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$2.closeBtn,
							onClick: onClose,
							"aria-label": "close",
							children: "✕"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$2.grid,
						children: rows.map((row, ri) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: `${classMap$2.row} ${ri === activeRow && shake ? classMap$2.shake : ""}`,
							children: Array.from({ length: wordLength }).map((_, ci) => {
								const letter = ri === activeRow ? current[ci] ?? "" : row.guess[ci] ?? "";
								const state = (row.results?.[ci])?.state ?? "empty";
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: `${classMap$2.cell} ${classMap$2[state]}`,
									children: letter
								}, ci);
							})
						}, ri))
					}),
					status !== "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$2.footer,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: classMap$2.resultText,
							children: status === "won" ? "🎉 猜对了！" : `答案: ${answer}`
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$2.actionBtn,
							onClick: restart,
							children: "再来一局"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$2.keyboard,
						children: KB_ROWS.map((rrow, ri) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$2.kbRow,
							children: rrow.map((key) => {
								const isAction = key === "ENTER" || key === "BACK";
								const state = keys[key];
								return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `${classMap$2.key} ${isAction ? classMap$2.keyAction : ""} ${state ? classMap$2[state] : ""}`,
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
		const css$1 = ".dee5ezd_wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  background: #0f1117;\n  color: #e8e8e8;\n  font-family: ui-sans-serif, system-ui, sans-serif;\n  user-select: none;\n}\n\n.dee5ezd_header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.dee5ezd_title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  flex: 1;\n}\n\n.dee5ezd_stats {\n  display: flex;\n  gap: 12px;\n  font-size: 13px;\n  color: #aaa;\n}\n.dee5ezd_stats b { color: #4a9eff; }\n\n.dee5ezd_closeBtn {\n  background: transparent;\n  border: none;\n  color: #888;\n  font-size: 18px;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 6px;\n}\n.dee5ezd_closeBtn:hover { color: #fff; background: #ffffff14; }\n\n.dee5ezd_grid {\n  display: grid;\n  grid-template-columns: repeat(var(--match3-size, 8), 1fr);\n  grid-template-rows: repeat(var(--match3-size, 8), 1fr);\n  gap: 4px;\n  width: min(320px, 70vw);\n  aspect-ratio: 1;\n  margin: 0 auto;\n  background: #1a1d24;\n  padding: 6px;\n  border-radius: 8px;\n  pointer-events: auto;\n}\n\n.dee5ezd_tile {\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  pointer-events: auto;\n  transition: transform 0.1s ease, box-shadow 0.1s ease;\n  padding: 0;\n  min-width: 0;\n  min-height: 0;\n}\n.dee5ezd_tile:hover { transform: scale(0.95); }\n.dee5ezd_tile:active { transform: scale(0.88); }\n\n.dee5ezd_selected {\n  transform: scale(0.92);\n  box-shadow: 0 0 0 3px #fff, 0 0 0 5px #4a9eff;\n}\n\n.dee5ezd_footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.dee5ezd_hint {\n  font-size: 12px;\n  color: #777;\n}\n\n.dee5ezd_actionBtn {\n  background: #4a9eff;\n  color: #fff;\n  border: none;\n  padding: 6px 14px;\n  border-radius: 6px;\n  font-size: 13px;\n  cursor: pointer;\n  font-weight: 600;\n}\n.dee5ezd_actionBtn:hover { background: #3a8eef; }\n";
		const classMap$1 = {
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
		const tagId$1 = "@dsh-external/dsh-d399/Match3.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId$1) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-external/dsh-d399";
			tag.dataset.pluginCss = tagId$1;
			tag.textContent = css$1;
			document.head.appendChild(tag);
		}
		//#endregion
		//#region src/client/games/match3/Match3.tsx
		/**
		* 消消乐 (Match-3) game component. 8×8 grid of colored tiles. Click one
		* tile then click an adjacent tile to swap; 3+ in a row/column clears them
		* and tiles fall down. Cascades chain automatically. Score = total cleared.
		*
		* @module @dsh-external/dsh-d399/client/games/match3/Match3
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
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.header,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
								className: classMap$1.title,
								children: "消消乐"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: classMap$1.stats,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["分数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["步数: ", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })] })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.closeBtn,
								onClick: onClose,
								"aria-label": "close",
								children: "✕"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.grid,
						style: { "--match3-size": String(8) },
						children: tiles.map(({ r, c, color }) => {
							const isSelected = selected !== null && selected.r === r && selected.c === c;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.tile} ${isSelected ? classMap$1.selected : ""}`,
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
						className: classMap$1.footer,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: classMap$1.hint,
							children: "点选相邻方块交换 · 三个同色消除"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.actionBtn,
							onClick: restart,
							children: "重开"
						})]
					})
				]
			});
		}
		//#endregion
		//#region src/client/games/index.ts
		/** Register the built-in game set; returns a disposer that removes all. */
		function registerBuiltinGames(registry) {
			const disposers = [registry.register({
				id: "wordle",
				name: "Wordle",
				icon: "📖",
				Component: Wordle
			}), registry.register({
				id: "match3",
				name: "消消乐",
				icon: "💎",
				Component: Match3
			})];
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
		const tagId = "@dsh-external/dsh-d399/WebFrame.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-external/dsh-d399";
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
		* @module @dsh-external/dsh-d399/client/games/webframe/bookmarks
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