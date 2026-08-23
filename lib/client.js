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
		* @param t - locale translate function.
		* @param onOpenBookmark - callback to immediately open a just-added bookmark.
		*/
		function BookmarkPanel({ store, t, onOpenBookmark }) {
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
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$5.sectionTitle,
						children: ["🌐 ", t("webframe.sectionTitle")]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$5.form,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: classMap$5.input,
								type: "text",
								placeholder: t("webframe.namePlaceholder"),
								value: name,
								onChange: (e) => setName(e.target.value),
								onKeyDown: handleKeyDown
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								className: classMap$5.input,
								type: "text",
								placeholder: t("webframe.urlPlaceholder"),
								value: url,
								onChange: (e) => setUrl(e.target.value),
								onKeyDown: handleKeyDown
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: classMap$5.addBtn,
								onClick: handleAdd,
								disabled: name.trim() === "" || url.trim() === "",
								children: ["+ ", t("webframe.add")]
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
									"aria-label": t("webframe.deleteAria", { name: b.name }),
									children: "✕"
								})
							]
						}, b.key))
					})
				]
			});
		}
		//#endregion
		//#region src/client/locales.ts
		/** Locale namespace id (matches the `cordis.patch.yml` plugin `id`). */
		const NS = "dsh-d399";
		/** English dictionary. */
		const en = {
			"menu.title": "🎮 Playful Games",
			"menu.dismiss": "Dismiss",
			"menu.back": "Menu",
			"menu.expandAll": "Expand all",
			"menu.collapseAll": "Collapse all",
			"menu.empty": "No games available",
			"wordle.won": "You got it!",
			"wordle.answer": "Answer: {answer}",
			"match3.title": "Match-3",
			"match3.hint": "Tap two adjacent tiles to swap · clear 3 in a row",
			"webframe.openExternal": "Open in new tab",
			"webframe.sectionTitle": "Custom webpages",
			"webframe.namePlaceholder": "Name (e.g. 2048)",
			"webframe.urlPlaceholder": "URL (e.g. play2048.co)",
			"webframe.add": "Add",
			"webframe.deleteAria": "Delete {name}",
			"common.close": "Close",
			"common.replay": "Play again",
			"common.start": "Start",
			"common.reset": "Reset",
			"common.submit": "Submit",
			"common.giveUp": "Give up",
			"common.clear": "Clear",
			"common.nextQuestion": "Next question",
			"common.viewResult": "See results",
			"common.pause": "Pause",
			"common.undo": "Undo",
			"common.new": "New round",
			"common.guess": "Guess",
			"common.roll": "Roll",
			"common.done": "Done",
			"common.score": "Score",
			"common.moves": "Moves",
			"common.remaining": "Left",
			"common.hits": "Hits",
			"common.current": "Current",
			"common.best": "Best",
			"common.total": "Total",
			"common.balance": "Balance",
			"common.you": "You",
			"common.dealer": "Dealer",
			"common.draw": "Draw",
			"common.target": "Target",
			"common.broke": "Broke!",
			"common.doneElapsed": "Done! Took {s}s",
			"common.doneMoves": "Done! {n} moves",
			"common.complete": "Complete!",
			"common.revealAnswer": "The answer is {answer}",
			"common.yourAnswer": "Your answer",
			"common.nextOne": "Next one",
			"common.correctLabel": "right",
			"clicker.title": "Click {target} times",
			"clicker.click": "Click me!",
			"reaction.title": "Reaction",
			"reaction.round": "Round {round}/{total} · click to start",
			"reaction.waiting": "Wait for green…",
			"reaction.go": "Now!",
			"reaction.tooEarly": "Too early! Click to retry",
			"reaction.avg": "Average {avg}ms",
			"reaction.roundsList": "Rounds: ",
			"reaction.hint": "Click the moment it turns green; clicking while red is a violation",
			"aim.title": "Aim at {target} targets",
			"whack.title": "Whack-a-Mole",
			"whack.timeUp": "Time up! Score {score}",
			"bubble.title": "Bubble wrap {size}×{size}",
			"bubble.popped": "Popped",
			"bubble.allDone": "All popped! Satisfying~",
			"etch.title": "Etch-a-Sketch {size}×{size}",
			"pixel.title": "Pixel art {size}×{size}",
			"numguess.title": "Guess the number {min}-{max}",
			"numguess.enterNumber": "Enter a number",
			"numguess.range": "Range {min}-{max}",
			"numguess.tooSmall": "{g} is too small",
			"numguess.tooBig": "{g} is too big",
			"numguess.won": "Correct! The answer is {answer} ({n} tries)",
			"numguess.guessed": "Guessed",
			"math.opAdd": "Addition",
			"math.opSub": "Subtraction",
			"math.opMul": "Multiplication",
			"math.opDiv": "Division",
			"math.title": "{op} quiz",
			"math.result": "{correct} of {total} correct",
			"math.progress": "Question {n}/{total}",
			"trivia.history": "History",
			"trivia.science": "Science",
			"trivia.geography": "Geography",
			"trivia.sports": "Sports",
			"trivia.movies": "Movies",
			"trivia.literature": "Literature",
			"trivia.codebase": "Codebase",
			"trivia.title": "{cat} quiz",
			"trivia.result": "Finished {total} questions, {score} correct",
			"trivia.progress": "{n}/{total}",
			"hangman.title": "Hangman",
			"hangman.won": "You got it!",
			"scramble.title": "Word scramble",
			"scramble.correct": "Correct! {answer}",
			"typing.title": "Typing test",
			"typing.done": "Done! Average {avg} WPM",
			"typing.segments": "Segments: ",
			"typing.progress": "Passage {n}/{total}",
			"typing.hint": "Type the text above (case-sensitive)",
			"stroop.red": "Red",
			"stroop.green": "Green",
			"stroop.blue": "Blue",
			"stroop.yellow": "Yellow",
			"stroop.purple": "Purple",
			"stroop.orange": "Orange",
			"stroop.titleWord": "Stroop: read the word",
			"stroop.titleColor": "Stroop: name the color",
			"stroop.progress": "Round {n}/{total}",
			"stroop.result": "{score}/{total} rounds",
			"stroop.hintWord": "Click the word meaning",
			"stroop.hintColor": "Click the color the word is shown in",
			"riddle.title": "Riddles",
			"riddle.result": "{score} correct",
			"riddle.progress": "#{n}",
			"riddle.revealed": "Answer: {a}",
			"coin.title": "Coin streak {target}",
			"coin.heads": "Heads",
			"coin.tails": "Tails",
			"coin.won": "Reached {target} in a row!",
			"coin.hint": "Guess right to keep the streak; wrong resets it",
			"dice.title": "{count} dice · {target} pts",
			"dice.rollsLabel": "Rolls",
			"dice.won": "Reached {target} points!",
			"spinner.title": "Spinner · {segments} segments",
			"spinner.hit": "Hit! {n}",
			"spinner.landed": "Landed on {landed}; target {target}",
			"spinner.spinning": "Spinning…",
			"spinner.spin": "Spin",
			"colorpick.title": "Color match",
			"colorpick.progress": "{n}/{total}",
			"colorpick.result": "{score}/{total} rounds",
			"colorpick.word": "Color",
			"colorpick.hint": "Tap the swatch matching the word color",
			"slots.title": "Slots",
			"slots.triple": "Triple! +{win}",
			"slots.smallWin": "Small win +{win}",
			"slots.again": "Try again",
			"slots.spinOne": "Bet 1 & spin",
			"blackjack.title": "Blackjack",
			"blackjack.dealerScore": "Dealer ({score})",
			"blackjack.playerScore": "You ({score})",
			"blackjack.bust": "Bust",
			"blackjack.win": "You win +{n}",
			"blackjack.push": "Push +{n}",
			"blackjack.dealerWins": "Dealer wins",
			"blackjack.betStart": "Bet 1 & deal",
			"blackjack.hit": "Hit",
			"blackjack.stand": "Stand",
			"highlow.title": "High or Low",
			"highlow.streak": "Streak",
			"highlow.correct": "Right! Streak {n}",
			"highlow.wrong": "Wrong",
			"highlow.betDraw": "Bet 1 & draw",
			"highlow.higher": "Higher ↑",
			"highlow.lower": "Lower ↓",
			"war.title": "War · {rounds} rounds",
			"war.dealer": "House",
			"war.progress": "{n}/{total}",
			"war.won": "You win!",
			"war.drawCard": "Draw",
			"catclick.total": "Total",
			"catclick.perClick": "Per click",
			"catclick.upgrade": "Upgrade (costs {cost})",
			"catclick.hint": "Click {emoji} to accumulate; upgrades raise output per click",
			"ttt.title": "{size}×{size} Tic-Tac-Toe",
			"ttt.turn": "{turn} turn",
			"ttt.winner": "{winner} wins",
			"ttt.hintAi": "vs AI (random)",
			"ttt.hintPvp": "Two players",
			"ttt.winLen": "{n} in a row",
			"memory.title": "Memory · {pairs} pairs",
			"memory.matchedLabel": "Matched",
			"memory.done": "Done in {n} moves",
			"simon.title": "Simon",
			"simon.roundsLabel": "Rounds",
			"simon.won": "Passed all {n} rounds!",
			"simon.lost": "Failed on round {n}",
			"simon.memorize": "Memorize the sequence…",
			"simon.tap": "Tap in order",
			"lights.title": "Lights Out {size}×{size}",
			"slide.title": "15-puzzle {size}×{size}",
			"peg.title": "Peg solitaire {size}×{size}",
			"peg.perfect": "Perfect! One peg left",
			"peg.hint": "Pick a peg, jump over an adjacent one into an empty hole",
			"mastermind.title": "Mastermind · {length} slots, {colors} colors",
			"mastermind.hintRow": "{black} black · {white} white",
			"mastermind.clickColor": "Click to cycle colors",
			"mastermind.won": "Cracked in {n} guesses",
			"mastermind.lost": "Failed! The answer is {answer}",
			"mastermind.legend": "Black=right color & spot · White=right color, wrong spot",
			"twentyfour.title": "24 Game",
			"twentyfour.result": "{correct}/{total} rounds",
			"twentyfour.progress": "24 Game {n}/{total}",
			"twentyfour.correct": "Correct!",
			"twentyfour.placeholder": "e.g. (3+3)*8/2",
			"water.title": "Pouring · target {target}L",
			"water.fill": "Fill",
			"water.empty": "Empty",
			"water.selected": "Selected jug {sel} ({cap}L)",
			"water.infeasible": "This setup cannot measure the target; choose another puzzle",
			"water.hint": "Select a source jug, then a target to pour into; or use Fill / Empty on the selected jug",
			"hanoi.title": "Hanoi · {disks} disks",
			"hanoi.optimal": "Optimal",
			"hanoi.done": "Done in {n} moves (optimal {min})",
			"connect4.title": "Connect Four {cols}×{rows}",
			"connect4.red": "Red",
			"connect4.yellow": "Yellow",
			"connect4.turn": "{color} turn",
			"connect4.winner": "{color} wins",
			"knight.title": "Knight tour {size}×{size}",
			"knight.visited": "Visited",
			"knight.done": "Tour complete!",
			"knight.hint": "Click a start square, then walk every square in L-shapes",
			"mines.title": "Minesweeper · {mines} mines",
			"mines.flagsLabel": "Flags",
			"mines.won": "Cleared!",
			"mines.lost": "Boom!",
			"mines.hint": "Left click reveals · right click flags",
			"sudoku.title": "Sudoku {size}×{size}",
			"sudoku.erase": "Erase",
			"nonogram.title": "Nonogram {size}×{size}",
			"nonogram.hint": "Click to cycle: empty → fill → mark",
			"game2048.title": "2048 · reach {target}",
			"game2048.won": "Reached {target}!",
			"game2048.over": "No moves left",
			"nqueens.title": "{size} Queens",
			"nqueens.placed": "Placed",
			"nqueens.hint": "Place {n} queens that do not attack each other",
			"pathfind.title": "One-stroke path · {length} tiles",
			"pathfind.done": "Done! All {n} tiles linked in one line",
			"pathfind.stuck": "No reachable tiles left — undo a few steps or reset",
			"pathfind.hint": "Start anywhere, walk all {length} tiles consecutively (adjacent, no repeats); lit tiles are the next moves",
			"snake.title": "Snake {size}×{size}",
			"snake.over": "Game over! Score {score}",
			"breakout.title": "Breakout",
			"breakout.livesLabel": "Lives",
			"breakout.over": "Game over! {score} pts",
			"breakout.won": "Cleared! {score} pts",
			"breakout.hint": "Mouse controls the paddle · or use ← →",
			"pong.title": "Pong",
			"arcade.best": "Best",
			"pong.done": "Kept the ball alive {score} times",
			"flappy.title": "Flappy",
			"flappy.hint": "Click the canvas or press Space to fly",
			"dodge.title": "Dodge {size}×{size}",
			"dodge.over": "Score {score}",
			"dino.title": "Dino Run",
			"dino.hint": "Click or press Space to jump",
			"asteroids.title": "Asteroids",
			"asteroids.timeLabel": "Time",
			"asteroids.survived": "Survived {time}s",
			"asteroids.hint": "↑ thrust · ← → steer · Space to start",
			"maze.title": "Maze {size}×{size}",
			"maze.done": "Cleared! {n} steps",
			"colorseq.title": "Color sequence · {length}",
			"colorseq.memorize": "Memorize…",
			"colorseq.input": "Enter {n}/{total}",
			"colorseq.failed": "Failed",
			"colorseq.wrong": "Wrong!",
			"colorseq.passed": "Passed!",
			"catch.title": "Catch",
			"catch.timeUp": "Time up! {score} pts",
			"arcade.crashed": "Crashed! {score} pts"
		};
		/** Chinese dictionary. */
		const zh = {
			"menu.title": "🎮 贪玩蓝鲸",
			"menu.dismiss": "关闭提醒",
			"menu.back": "菜单",
			"menu.expandAll": "全部展开",
			"menu.collapseAll": "全部收起",
			"menu.empty": "暂无可用游戏",
			"wordle.won": "猜对了！",
			"wordle.answer": "答案: {answer}",
			"match3.title": "消消乐",
			"match3.hint": "点选相邻方块交换 · 三个同色消除",
			"webframe.openExternal": "在新标签页打开",
			"webframe.sectionTitle": "自定义网页",
			"webframe.namePlaceholder": "名称（如：2048）",
			"webframe.urlPlaceholder": "网址（如：play2048.co）",
			"webframe.add": "添加",
			"webframe.deleteAria": "删除 {name}",
			"common.close": "关闭",
			"common.replay": "再来",
			"common.start": "开始",
			"common.reset": "重置",
			"common.submit": "提交",
			"common.giveUp": "放弃",
			"common.clear": "清空",
			"common.nextQuestion": "下一题",
			"common.viewResult": "查看结果",
			"common.pause": "暂停",
			"common.undo": "撤销",
			"common.new": "新局",
			"common.guess": "猜",
			"common.roll": "投掷",
			"common.done": "完成",
			"common.score": "分数",
			"common.moves": "步数",
			"common.remaining": "剩余",
			"common.hits": "命中",
			"common.current": "当前",
			"common.best": "最佳",
			"common.total": "累计",
			"common.balance": "余额",
			"common.you": "你",
			"common.dealer": "庄家",
			"common.draw": "平局",
			"common.target": "目标",
			"common.broke": "破产！",
			"common.doneElapsed": "完成！用时 {s}s",
			"common.doneMoves": "完成！{n} 步",
			"common.complete": "完成！",
			"common.revealAnswer": "答案是 {answer}",
			"common.yourAnswer": "你的答案",
			"common.nextOne": "下一个",
			"common.correctLabel": "对",
			"clicker.title": "连点 {target} 次",
			"clicker.click": "点我！",
			"reaction.title": "反应速度",
			"reaction.round": "第 {round}/{total} 轮 · 点击开始",
			"reaction.waiting": "等待绿色…",
			"reaction.go": "点！",
			"reaction.tooEarly": "太早了！点击重试",
			"reaction.avg": "平均 {avg}ms",
			"reaction.roundsList": "各轮: ",
			"reaction.hint": "看到绿色立即点击；红时点算违规",
			"aim.title": "瞄准 {target} 目标",
			"whack.title": "打地鼠",
			"whack.timeUp": "时间到！得分 {score}",
			"bubble.title": "泡泡纸 {size}×{size}",
			"bubble.popped": "已戳",
			"bubble.allDone": "全部戳完！治愈~",
			"etch.title": "画板 {size}×{size}",
			"pixel.title": "像素画 {size}×{size}",
			"numguess.title": "猜数字 {min}-{max}",
			"numguess.enterNumber": "请输入数字",
			"numguess.range": "范围 {min}-{max}",
			"numguess.tooSmall": "{g} 太小",
			"numguess.tooBig": "{g} 太大",
			"numguess.won": "猜对！答案是 {answer}（{n} 次）",
			"numguess.guessed": "已猜",
			"math.opAdd": "加法",
			"math.opSub": "减法",
			"math.opMul": "乘法",
			"math.opDiv": "除法",
			"math.title": "{op}测验",
			"math.result": "{total} 题对 {correct} 题",
			"math.progress": "第 {n}/{total} 题",
			"trivia.history": "历史",
			"trivia.science": "科学",
			"trivia.geography": "地理",
			"trivia.sports": "体育",
			"trivia.movies": "电影",
			"trivia.literature": "文学",
			"trivia.codebase": "代码库",
			"trivia.title": "{cat}问答",
			"trivia.result": "完成 {total} 题，对 {score} 题",
			"trivia.progress": "第 {n}/{total}",
			"hangman.title": "猜单词",
			"hangman.won": "猜对了！",
			"scramble.title": "字母重组",
			"scramble.correct": "对了！{answer}",
			"typing.title": "打字测试",
			"typing.done": "完成！平均 {avg} WPM",
			"typing.segments": "各段: ",
			"typing.progress": "第 {n}/{total} 段",
			"typing.hint": "输入上方文本（区分大小写）",
			"stroop.red": "红",
			"stroop.green": "绿",
			"stroop.blue": "蓝",
			"stroop.yellow": "黄",
			"stroop.purple": "紫",
			"stroop.orange": "橙",
			"stroop.titleWord": "斯特鲁普：读字",
			"stroop.titleColor": "斯特鲁普：说色",
			"stroop.progress": "第 {n}/{total} 轮",
			"stroop.result": "{total} 轮对 {score} 轮",
			"stroop.hintWord": "点击字面意思",
			"stroop.hintColor": "点击字的显示颜色",
			"riddle.title": "脑筋急转弯",
			"riddle.result": "答对 {score} 题",
			"riddle.progress": "第 {n}",
			"riddle.revealed": "答案：{a}",
			"coin.title": "硬币连胜 {target}",
			"coin.heads": "正",
			"coin.tails": "反",
			"coin.won": "达成 {target} 连胜！",
			"coin.hint": "猜对继续连胜，猜错归零",
			"dice.title": "{count}骰子 {target}分",
			"dice.rollsLabel": "投掷",
			"dice.won": "达成 {target} 分！",
			"spinner.title": "轮盘 {segments} 格",
			"spinner.hit": "中了！{n}",
			"spinner.landed": "落在 {landed}，目标是 {target}",
			"spinner.spinning": "旋转中…",
			"spinner.spin": "旋转",
			"colorpick.title": "辨色",
			"colorpick.progress": "第 {n}/{total}",
			"colorpick.result": "{total} 轮对 {score}",
			"colorpick.word": "颜色",
			"colorpick.hint": "点击与文字颜色匹配的色块",
			"slots.title": "老虎机",
			"slots.triple": "三连！+{win}",
			"slots.smallWin": "小奖 +{win}",
			"slots.again": "再来一次",
			"slots.spinOne": "投 1 旋转",
			"blackjack.title": "21点",
			"blackjack.dealerScore": "庄家 ({score})",
			"blackjack.playerScore": "你 ({score})",
			"blackjack.bust": "爆牌",
			"blackjack.win": "你赢了 +{n}",
			"blackjack.push": "平局 +{n}",
			"blackjack.dealerWins": "庄家赢",
			"blackjack.betStart": "投 1 开始",
			"blackjack.hit": "要牌",
			"blackjack.stand": "停牌",
			"highlow.title": "大小猜牌",
			"highlow.streak": "连胜",
			"highlow.correct": "对！连胜 {n}",
			"highlow.wrong": "错了",
			"highlow.betDraw": "投 1 抽牌",
			"highlow.higher": "更大 ↑",
			"highlow.lower": "更小 ↓",
			"war.title": "战争 {rounds} 轮",
			"war.dealer": "庄",
			"war.progress": "第 {n}/{total}",
			"war.won": "你赢了！",
			"war.drawCard": "抽牌",
			"catclick.total": "总数",
			"catclick.perClick": "每次",
			"catclick.upgrade": "升级 (花费 {cost})",
			"catclick.hint": "点击 {emoji} 累计计数，升级提高每次产出",
			"ttt.title": "{size}×{size} 井字棋",
			"ttt.turn": "轮到 {turn}",
			"ttt.winner": "{winner} 胜",
			"ttt.hintAi": "对 AI（随机）",
			"ttt.hintPvp": "双人对战",
			"ttt.winLen": "{n} 连胜",
			"memory.title": "记忆翻牌 {pairs} 对",
			"memory.matchedLabel": "已配",
			"memory.done": "完成！用了 {n} 步",
			"simon.title": "西蒙记忆",
			"simon.roundsLabel": "回合",
			"simon.won": "通关！{n} 回合全过",
			"simon.lost": "失败于第 {n} 回合",
			"simon.memorize": "记住顺序…",
			"simon.tap": "按顺序点击",
			"lights.title": "熄灯 {size}×{size}",
			"slide.title": "数字华容道 {size}×{size}",
			"peg.title": "独立钻石 {size}×{size}",
			"peg.perfect": "完美！只剩一颗",
			"peg.hint": "选一颗，跳过相邻珠子到空位（吃掉中间）",
			"mastermind.title": "大师码 {length}位{colors}色",
			"mastermind.hintRow": "黑 {black} · 白 {white}",
			"mastermind.clickColor": "点击切换颜色",
			"mastermind.won": "破解！用了 {n} 次",
			"mastermind.lost": "失败！答案是 {answer}",
			"mastermind.legend": "黑=对色对位 · 白=对色错位",
			"twentyfour.title": "算24点",
			"twentyfour.result": "{total} 轮答对 {correct} 轮",
			"twentyfour.progress": "算24点 第{n}/{total}",
			"twentyfour.correct": "答对！",
			"twentyfour.placeholder": "如: (3+3)*8/2",
			"water.title": "倒水 目标{target}L",
			"water.fill": "灌满",
			"water.empty": "倒空",
			"water.selected": "已选 {sel} 号瓶（{cap}L）",
			"water.infeasible": "此配置无法量出目标，请选择其他谜题",
			"water.hint": "先选源瓶，再选目标瓶倒入；或对已选瓶「灌满 / 倒空」",
			"hanoi.title": "汉诺塔 {disks}盘",
			"hanoi.optimal": "最优",
			"hanoi.done": "完成！{n} 步（最优 {min}）",
			"connect4.title": "四连棋 {cols}×{rows}",
			"connect4.red": "红",
			"connect4.yellow": "黄",
			"connect4.turn": "轮到 {color}",
			"connect4.winner": "{color} 胜",
			"knight.title": "骑士巡游 {size}×{size}",
			"knight.visited": "已走",
			"knight.done": "完成巡游！",
			"knight.hint": "点击起点 → 按 L 字走遍所有格子",
			"mines.title": "扫雷 {mines}雷",
			"mines.flagsLabel": "旗",
			"mines.won": "通关！",
			"mines.lost": "踩雷了",
			"mines.hint": "左键揭示 · 右键插旗",
			"sudoku.title": "数独 {size}×{size}",
			"sudoku.erase": "清",
			"nonogram.title": "数织 {size}×{size}",
			"nonogram.hint": "点击循环：空 → 填 → 标记",
			"game2048.title": "2048 目标{target}",
			"game2048.won": "达成 {target}！",
			"game2048.over": "无可移动",
			"nqueens.title": "{size}皇后",
			"nqueens.placed": "已放",
			"nqueens.hint": "放 {n} 个皇后互不攻击",
			"pathfind.title": "一笔画 {length}格",
			"pathfind.done": "完成！{n} 格全部连成一条线",
			"pathfind.stuck": "没有可走的格子了——撤销几步换条路线，或重置重来",
			"pathfind.hint": "从任意格子开始，一格接一格走完全部 {length} 格（必须相邻、不能重复），亮格是可走的下一点",
			"snake.title": "贪吃蛇 {size}×{size}",
			"snake.over": "游戏结束！分数 {score}",
			"breakout.title": "打砖块",
			"breakout.livesLabel": "命",
			"breakout.over": "游戏结束！{score} 分",
			"breakout.won": "通关！{score} 分",
			"breakout.hint": "鼠标控制挡板 · 也可用 ← →",
			"pong.title": "弹球接龙",
			"arcade.best": "最高",
			"pong.done": "接了 {score} 下",
			"flappy.title": "飞翔小鸟",
			"flappy.hint": "点击画布或空格起飞",
			"dodge.title": "闪避 {size}×{size}",
			"dodge.over": "分数 {score}",
			"dino.title": "恐龙跑酷",
			"dino.hint": "点击或空格跳跃",
			"asteroids.title": "陨石躲避",
			"asteroids.timeLabel": "时间",
			"asteroids.survived": "存活 {time} 秒",
			"asteroids.hint": "↑ 推进 · ← → 转向 · 空格开始",
			"maze.title": "迷宫 {size}×{size}",
			"maze.done": "通关！{n} 步",
			"colorseq.title": "色序记忆 {length}",
			"colorseq.memorize": "记住…",
			"colorseq.input": "输入 {n}/{total}",
			"colorseq.failed": "失败",
			"colorseq.wrong": "错了！",
			"colorseq.passed": "通过！",
			"catch.title": "接物品",
			"catch.timeUp": "时间到！{score} 分",
			"arcade.crashed": "挂了！{score} 分"
		};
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
		/**
		* Bind the plugin's translate function and re-render on locale changes
		* (DSH locale switch or a better-locale override bump both notify the
		* locale service subscribers). The bound `t` reads the active locale at
		* call time, so a fresh render picks up the new language immediately.
		*/
		function useLocaleT(ctx) {
			const [revision, setRevision] = (0, react.useState)(0);
			(0, react.useEffect)(() => ctx.locale.subscribe(() => setRevision((r) => r + 1)), [ctx]);
			return (0, react.useMemo)(() => ctx.locale.bind(NS), [ctx]);
		}
		/** Menu display name: localized titleKey (e.g. match3) or the literal name. */
		function gameTitle(g, t) {
			return g.titleKey !== void 0 ? t(g.titleKey) : g.name;
		}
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
			const t = useLocaleT(ctx);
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
								"aria-label": t("menu.dismiss"),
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
									children: t("menu.title")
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
										children: t("menu.empty")
									}),
									groups.length > 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: classMap$4.foldAll,
										onClick: toggleAll,
										children: allCollapsed ? t("menu.expandAll") : t("menu.collapseAll")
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
											children: gameTitle(g, t)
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
														children: gameTitle(g, t)
													})
												}, g.id))
											})]
										}, group.id);
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BookmarkPanel, {
								store: bookmarkStore,
								t,
								onOpenBookmark: (key) => startGame(`webframe:${key}`)
							})
						]
					}),
					mode === "playing" && activeGame !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$4.gameModal,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$4.gameHeader,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: classMap$4.backBtn,
									onClick: backToMenu,
									children: ["← ", t("menu.back")]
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
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(activeGame.Component, {
								onClose: backToMenu,
								t
							})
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
		* @param t - locale translate function.
		*/
		function Wordle({ onClose, t }) {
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
							"aria-label": t("common.close"),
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
							children: status === "won" ? `🎉 ${t("wordle.won")}` : t("wordle.answer", { answer })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$3.actionBtn,
							onClick: restart,
							children: t("common.replay")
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
		* @param t - locale translate function.
		*/
		function Match3({ onClose, t }) {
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
								children: t("match3.title")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: classMap$2.stats,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
									t("common.score"),
									": ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
								] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
									t("common.moves"),
									": ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })
								] })]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$2.closeBtn,
								onClick: onClose,
								"aria-label": t("common.close"),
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
							children: t("match3.hint")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$2.actionBtn,
							onClick: restart,
							children: t("common.replay")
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
		* All user-visible copy runs through the `t` prop (`ctx.locale.bind(NS)`);
		* per-engine content data (trivia banks, riddle/typing datasets, stroop
		* color names) lives in `shared.ts` and stays untouched.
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
		function Header$2({ title, onClose, t, children }) {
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
						"aria-label": t("common.close"),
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
		function Clicker({ target, onClose, t }) {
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
					title: t("clicker.title", { target }),
					onClose,
					t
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
					children: t("clicker.click")
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
					kind: "win",
					text: t("common.doneElapsed", { s: elapsed.toFixed(2) })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: t("common.replay")
				})] })]
			});
		}
		/** Wait for green, then click; measures reaction time over N rounds. */
		function Reaction({ rounds, onClose, t }) {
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
			const label = state === "idle" ? t("reaction.round", {
				round: times.length + 1,
				total: rounds
			}) : state === "waiting" ? t("reaction.waiting") : state === "go" ? t("reaction.go") : state === "tooEarly" ? t("reaction.tooEarly") : t("common.done");
			const avg = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
					title: t("reaction.title"),
					onClose,
					t
				}), state === "done" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: t("reaction.avg", { avg })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.hint,
						children: [t("reaction.roundsList"), times.map((x) => `${x}ms`).join(" · ")]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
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
					children: t("reaction.hint")
				})] })]
			});
		}
		/** Click N moving targets; measures total time. */
		function Aim({ targets, onClose, t }) {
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
					title: t("aim.title", { target: targets }),
					onClose,
					t
				}), elapsed === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: classMap$1.stats,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
						t("common.hits"),
						": ",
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
					text: t("common.doneElapsed", { s: elapsed.toFixed(2) })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: t("common.replay")
				})] })]
			});
		}
		/** Whack moles for N seconds; counts hits. */
		function WhackAMole({ durationSec, onClose, t }) {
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
						title: t("whack.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.remaining"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("b", { children: [timeLeft, "s"] })
						] })]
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
						text: t("whack.timeUp", { score })
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: startGame,
						disabled: running,
						children: done ? t("common.replay") : t("common.start")
					})
				]
			});
		}
		/** Pop all bubbles; measures satisfaction (no time pressure). */
		function BubbleWrap({ size, onClose, t }) {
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
						title: t("bubble.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("bubble.popped"),
							": ",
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
						text: t("bubble.allDone")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.reset")
					})
				]
			});
		}
		/** Drawing canvas with clear button. */
		function Etch({ size, onClose, t }) {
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
						title: t("etch.title", { size }),
						onClose,
						t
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
							children: t("common.clear")
						})
					})
				]
			});
		}
		/** Pixel editor with palette. */
		function PixelArt({ size, onClose, t }) {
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
						title: t("pixel.title", { size }),
						onClose,
						t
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
						children: t("common.clear")
					})
				]
			});
		}
		/** Guess a number with higher/lower feedback. */
		function NumberGuess({ min, max, onClose, t }) {
			const [answer, setAnswer] = (0, react.useState)(() => randInt(min, max));
			const [guesses, setGuesses] = (0, react.useState)(0);
			const [input, setInput] = (0, react.useState)("");
			const [hint, setHint] = (0, react.useState)(null);
			const [won, setWon] = (0, react.useState)(false);
			const submit = () => {
				const g = Number.parseInt(input, 10);
				if (!Number.isFinite(g)) {
					setHint(t("numguess.enterNumber"));
					return;
				}
				if (g < min || g > max) {
					setHint(t("numguess.range", {
						min,
						max
					}));
					return;
				}
				const n = guesses + 1;
				setGuesses(n);
				if (g === answer) {
					setWon(true);
					setHint(null);
				} else if (g < answer) setHint(t("numguess.tooSmall", { g }));
				else setHint(t("numguess.tooBig", { g }));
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
					title: t("numguess.title", {
						min,
						max
					}),
					onClose,
					t
				}), won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
					kind: "win",
					text: t("numguess.won", {
						answer,
						n: guesses
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: t("common.replay")
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("numguess.guessed"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: guesses })
						] })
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
							children: t("common.guess")
						})]
					})
				] })]
			});
		}
		/** Solve N math problems; counts correct. */
		function MathQuiz({ op, maxOperand, questions, onClose, t }) {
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
			const opLabel = op === "+" ? t("math.opAdd") : op === "-" ? t("math.opSub") : op === "*" ? t("math.opMul") : t("math.opDiv");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
					title: t("math.title", { op: opLabel }),
					onClose,
					t
				}), finished ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
					kind: "info",
					text: t("math.result", {
						total: questions,
						correct
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: classMap$1.btn,
					onClick: reset,
					children: t("common.replay")
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("math.progress", {
							n: done + 1,
							total: questions
						}) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.correctLabel"),
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: correct })
						] })]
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
							children: t("common.submit")
						})]
					})
				] })]
			});
		}
		/** Multiple-choice trivia. */
		function Trivia({ category, questions, onClose, t }) {
			const pool = (0, react.useMemo)(() => {
				const src = category === "history" ? TRIVIA_HISTORY : category === "science" ? TRIVIA_SCIENCE : category === "geography" ? TRIVIA_GEOGRAPHY : category === "sports" ? TRIVIA_SPORTS : category === "movies" ? TRIVIA_MOVIES : category === "literature" ? TRIVIA_LITERATURE : TRIVIA_CODEBASE;
				return shuffle(src).slice(0, Math.min(questions, src.length));
			}, [category, questions]);
			const [idx, setIdx] = (0, react.useState)(0);
			const [score, setScore] = (0, react.useState)(0);
			const [chosen, setChosen] = (0, react.useState)(null);
			const [finished, setFinished] = (0, react.useState)(false);
			const q = pool[idx];
			const catLabel = category === "history" ? t("trivia.history") : category === "science" ? t("trivia.science") : category === "geography" ? t("trivia.geography") : category === "sports" ? t("trivia.sports") : category === "movies" ? t("trivia.movies") : category === "literature" ? t("trivia.literature") : t("trivia.codebase");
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
						title: t("trivia.title", { cat: catLabel }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: t("trivia.result", {
							total: pool.length,
							score
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: t("trivia.title", { cat: catLabel }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("trivia.progress", {
							n: idx + 1,
							total: pool.length
						}) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.correctLabel"),
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] })]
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
						children: idx + 1 >= pool.length ? t("common.viewResult") : t("common.nextQuestion")
					})
				]
			});
		}
		/** Hangman: guess letters to reveal the word. */
		function Hangman({ words, lives, onClose, t }) {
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
						title: t("hangman.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.remaining"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: lives - wrong })
						] })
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
						text: won ? t("hangman.won") : t("common.revealAnswer", { answer })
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
						children: t("common.replay")
					})
				]
			});
		}
		/** Unscramble a shuffled word. */
		function WordScramble({ words, onClose, t }) {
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
						title: t("scramble.title"),
						onClose,
						t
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
						text: t("scramble.correct", { answer })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.nextOne")
					})] }) : revealed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "lose",
						text: t("common.revealAnswer", { answer })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.nextOne")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: classMap$1.input,
							value: input,
							onChange: (e) => setInput(e.target.value.toUpperCase()),
							onKeyDown: (e) => {
								if (e.key === "Enter") submit();
							},
							placeholder: t("common.yourAnswer")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: t("common.submit")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn + " " + classMap$1.secondary,
						onClick: () => setRevealed(true),
						children: t("common.giveUp")
					})] })
				]
			});
		}
		/** Type the displayed text; measures WPM and accuracy. */
		function Typing({ difficulty, count, onClose, t }) {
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
							title: t("typing.title"),
							onClose,
							t
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
							kind: "win",
							text: t("typing.done", { avg })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.hint,
							children: [t("typing.segments"), done.map((w) => `${w}`).join(" · ")]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: reset,
							children: t("common.replay")
						})
					]
				});
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: t("typing.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("typing.progress", {
							n: idx + 1,
							total: pool.length
						}) })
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
						children: t("typing.hint")
					})
				]
			});
		}
		/** Stroop test: name the word's text or its color. */
		function Stroop({ rounds, mode, onClose, t }) {
			const COLORS = [
				{
					name: t("stroop.red"),
					color: "#e74c3c"
				},
				{
					name: t("stroop.green"),
					color: "#2ecc71"
				},
				{
					name: t("stroop.blue"),
					color: "#3498db"
				},
				{
					name: t("stroop.yellow"),
					color: "#f1c40f"
				},
				{
					name: t("stroop.purple"),
					color: "#9b59b6"
				},
				{
					name: t("stroop.orange"),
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
						title: mode === "word" ? t("stroop.titleWord") : t("stroop.titleColor"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("stroop.progress", {
							n: idx + 1,
							total: rounds
						}) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.correctLabel"),
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] })]
					}),
					finished ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: t("stroop.result", {
							total: rounds,
							score
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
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
							children: mode === "word" ? t("stroop.hintWord") : t("stroop.hintColor")
						})
					] })
				]
			});
		}
		/** Solve text riddles (or any question-answer fill-in-the-blank quiz). */
		function Riddle({ riddles, title, onClose, t }) {
			const [pool, setPool] = (0, react.useState)(() => shuffle(riddles));
			const [idx, setIdx] = (0, react.useState)(0);
			const [input, setInput] = (0, react.useState)("");
			const [revealed, setRevealed] = (0, react.useState)(false);
			const [score, setScore] = (0, react.useState)(0);
			const r = pool[idx];
			const resolvedTitle = title ?? t("riddle.title");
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
						title: resolvedTitle,
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: t("riddle.result", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: resolvedTitle,
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("riddle.progress", { n: idx + 1 }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.correctLabel"),
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.big,
						children: r.q
					}),
					revealed ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: t("riddle.revealed", { a: r.a })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: next,
						children: t("common.nextQuestion")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: classMap$1.input,
							value: input,
							onChange: (e) => setInput(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter") submit();
							},
							placeholder: t("common.yourAnswer")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: t("common.submit")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: () => setRevealed(true),
						children: t("common.giveUp")
					})] })
				]
			});
		}
		/** Flip a coin; try to build a streak of N. */
		function Coin({ streakTarget, onClose, t }) {
			const [streak, setStreak] = (0, react.useState)(0);
			const [best, setBest] = (0, react.useState)(0);
			const [last, setLast] = (0, react.useState)(null);
			const [won, setWon] = (0, react.useState)(false);
			const flip = (g) => {
				if (won) return;
				const result = Math.random() < .5 ? "H" : "T";
				setLast(result);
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
				setWon(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: t("coin.title", { target: streakTarget }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.current"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: streak })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.best"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })
						] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.huge,
						children: last === null ? "—" : last === "H" ? `🪙 ${t("coin.heads")}` : `🪙 ${t("coin.tails")}`
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "win",
						text: t("coin.won", { target: streakTarget })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => flip("H"),
							children: t("coin.heads")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => flip("T"),
							children: t("coin.tails")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("coin.hint")
					})] })
				]
			});
		}
		/** Roll N dice; reach target sum total. */
		function Dice({ count, targetSum, onClose, t }) {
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
						title: t("dice.title", {
							count,
							target: targetSum
						}),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.total"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: total }),
							" / ",
							targetSum
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("dice.rollsLabel"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: rollsCount })
						] })]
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
						text: t("dice.won", { target: targetSum })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: roll,
						children: t("common.roll")
					})
				]
			});
		}
		/** Spin a wheel; land on target segment for the win. */
		function Spinner({ segments, onClose, t }) {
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
						title: t("spinner.title", { segments }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.target"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: target + 1 })
						] })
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
						text: won ? t("spinner.hit", { n: target + 1 }) : t("spinner.landed", {
							landed: landed + 1,
							target: target + 1
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: landed === null ? spin : reset,
						disabled: spinning,
						children: spinning ? t("spinner.spinning") : landed === null ? t("spinner.spin") : t("common.replay")
					})
				]
			});
		}
		/** Guess the named color from swatches. */
		function ColorPick({ rounds, onClose, t }) {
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
						title: t("colorpick.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("colorpick.progress", {
							n: idx + 1,
							total: rounds
						}) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.correctLabel"),
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] })]
					}),
					finished ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "info",
						text: t("colorpick.result", {
							total: rounds,
							score
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.huge,
							style: { color: round.answer },
							children: t("colorpick.word")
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
							children: t("colorpick.hint")
						})
					] })
				]
			});
		}
		/** Slot machine: spin 3 reels, win on triple match. */
		function Slots({ symbols, credits, onClose, t }) {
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
						setMsg(t("slots.triple", { win }));
					} else if (next[0] === next[1] || next[1] === next[2] || next[0] === next[2]) {
						const win = 2;
						setBal((b) => b + win);
						setMsg(t("slots.smallWin", { win }));
					} else setMsg(t("slots.again"));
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
						title: t("slots.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.balance"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: bal })
						] })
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
						text: t("common.broke")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.reset")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: spin,
						disabled: spinning,
						children: t("slots.spinOne")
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
		function Blackjack({ credits, onClose, t }) {
			const [bal, setBal] = (0, react.useState)(credits);
			const [player, setPlayer] = (0, react.useState)([]);
			const [dealer, setDealer] = (0, react.useState)([]);
			const [phase, setPhase] = (0, react.useState)("idle");
			const [result, setResult] = (0, react.useState)(null);
			const start = () => {
				if (bal < 1) return;
				setBal((b) => b - 1);
				const p = [drawCard(), drawCard()];
				const d = [drawCard(), drawCard()];
				setPlayer(p);
				setDealer(d);
				if (bjScore(p) === 21) {
					setPhase("done");
					setResult({
						kind: "win",
						text: "Blackjack! +3"
					});
					setBal((b) => b + 3);
				} else {
					setPhase("player");
					setResult(null);
				}
			};
			const hit = () => {
				if (phase !== "player") return;
				const p = [...player, drawCard()];
				setPlayer(p);
				const s = bjScore(p);
				if (s > 21) {
					setPhase("done");
					setResult({
						kind: "lose",
						text: t("blackjack.bust")
					});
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
				let res;
				if (ds > 21 || ps > ds) {
					payout = 2;
					res = {
						kind: "win",
						text: t("blackjack.win", { n: 2 })
					};
				} else if (ps === ds) {
					payout = 1;
					res = {
						kind: "info",
						text: t("blackjack.push", { n: 1 })
					};
				} else res = {
					kind: "lose",
					text: t("blackjack.dealerWins")
				};
				if (payout > 0) setBal((b) => b + payout);
				setResult(res);
				setPhase("done");
			};
			const reset = () => {
				setBal(credits);
				setPlayer([]);
				setDealer([]);
				setPhase("idle");
				setResult(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {
						title: t("blackjack.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.balance"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: bal })
						] })
					}),
					phase !== "idle" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.col,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.hint,
							children: t("blackjack.dealerScore", { score: phase === "dealer" || phase === "done" ? bjScore(dealer) : "?" })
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
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.hint,
							children: t("blackjack.playerScore", { score: bjScore(player) })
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
					result !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: result.kind,
						text: result.text
					}),
					phase === "idle" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: start,
						disabled: bal < 1,
						children: t("blackjack.betStart")
					}),
					phase === "player" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: hit,
							children: t("blackjack.hit")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn + " " + classMap$1.secondary,
							onClick: () => stand(),
							children: t("blackjack.stand")
						})]
					}),
					phase === "done" && bal >= 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: start,
						children: t("common.replay")
					}),
					phase === "done" && bal < 1 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.reset")
					})
				]
			});
		}
		/** Card high/low guess game. */
		function HighLow({ credits, onClose, t }) {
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
					setMsg(t("highlow.correct", { n: streak + 1 }));
				} else {
					setMsg(t("highlow.wrong"));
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
						title: t("highlow.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.balance"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: bal })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("highlow.streak"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: streak })
						] })]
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
						children: t("highlow.betDraw")
					}) : bal < 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: "lose",
						text: t("common.broke")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.reset")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: () => guess("higher"),
							children: t("highlow.higher")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn + " " + classMap$1.secondary,
							onClick: () => guess("lower"),
							children: t("highlow.lower")
						})]
					})
				]
			});
		}
		/** War card game: higher card wins. */
		function War({ rounds, onClose, t }) {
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
						title: t("war.title", { rounds }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								t("common.you"),
								": ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: pScore })
							] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								t("war.dealer"),
								": ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: dScore })
							] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("war.progress", {
								n: round,
								total: rounds
							}) })
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.col,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.hint,
								children: t("common.you")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.huge,
								children: pCard === null ? "—" : `${pCard.s}${pCard.r}`
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: classMap$1.col,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.hint,
								children: t("war.dealer")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: classMap$1.huge,
								children: dCard === null ? "—" : `${dCard.s}${dCard.r}`
							})]
						})]
					}),
					done ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$2, {
						kind: pScore > dScore ? "win" : pScore < dScore ? "lose" : "info",
						text: pScore > dScore ? t("war.won") : pScore < dScore ? t("blackjack.dealerWins") : t("common.draw")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: play,
						disabled: done,
						children: t("war.drawCard")
					})
				]
			});
		}
		/** Idle clicker with upgrade threshold. */
		function CatClicker({ emoji, name, onClose, t }) {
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
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("catclick.total"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: count })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("catclick.perClick"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: perClick })
						] })]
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
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn + " " + classMap$1.secondary,
						onClick: upgrade,
						disabled: count < upgradeCost,
						children: t("catclick.upgrade", { cost: upgradeCost })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("catclick.hint", { emoji })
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
		* All user-visible copy runs through the `t` prop (`ctx.locale.bind(NS)`).
		*
		* @module @huanlin/dsh-plugin-d399/client/games/mini/engines-strategy
		*/
		function Header$1({ title, onClose, t, children }) {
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
						"aria-label": t("common.close"),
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
		function TicTacToe({ size, winLen, ai, onClose, t }) {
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
						const to = window.setTimeout(() => place(pick(empties), "O"), 400);
						return () => window.clearTimeout(to);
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
						title: t("ttt.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: winner === null ? t("ttt.turn", { turn }) : winner === "draw" ? t("common.draw") : t("ttt.winner", { winner }) })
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
						children: t("common.replay")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.hint,
						children: [
							ai ? t("ttt.hintAi") : t("ttt.hintPvp"),
							" · ",
							t("ttt.winLen", { n: winLen })
						]
					})
				]
			});
		}
		/** Memory match: find N pairs. */
		function Memory({ pairs, emojiSet, onClose, t }) {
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
						title: t("memory.title", { pairs }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.moves"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("memory.matchedLabel"),
							": ",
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
						text: t("memory.done", { n: moves })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] })
				]
			});
		}
		/** Simon memory sequence game. */
		function Simon({ rounds, onClose, t }) {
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
						title: t("simon.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("simon.roundsLabel"),
							": ",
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
						text: t("simon.won", { n: rounds })
					}),
					done === "lose" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "lose",
						text: t("simon.lost", { n: seq.length })
					}),
					(done !== null || !started) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: () => void start(),
						children: started ? t("common.replay") : t("common.start")
					}),
					started && done === null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: playing ? t("simon.memorize") : t("simon.tap")
					})
				]
			});
		}
		/** Lights Out puzzle: toggle cells to turn all off. */
		function LightsOut({ size, scrambleMoves, onClose, t }) {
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
						title: t("lights.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.moves"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })
						] })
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
						text: t("common.doneMoves", { n: moves })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: t("common.reset")
					})
				]
			});
		}
		/** NxN sliding puzzle. */
		function SlidePuzzle({ size, onClose, t }) {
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
						title: t("slide.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.moves"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })
						] })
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
						text: t("common.doneMoves", { n: moves })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: t("common.reset")
					})
				]
			});
		}
		/** Cross peg solitaire (simplified to NxN with hole in middle). */
		function Peg({ size, onClose, t }) {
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
						title: t("peg.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.remaining"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: pegCount })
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
						text: t("peg.perfect")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: t("common.reset")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("peg.hint")
					})
				]
			});
		}
		/** Mastermind codebreaker. */
		function Mastermind({ length, colors, guesses, onClose, t }) {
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
						title: t("mastermind.title", {
							length,
							colors
						}),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("numguess.guessed"),
							": ",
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
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: { fontSize: "11px" },
							children: t("mastermind.hintRow", {
								black: h.black,
								white: h.white
							})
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
							children: t("mastermind.clickColor")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: classMap$1.row,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: submit,
								disabled: current.some((c) => c === -1),
								children: t("common.submit")
							})
						})
					] }),
					done === "win" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: t("mastermind.won", { n: history.length })
					}),
					done === "lose" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "lose",
						text: t("mastermind.lost", { answer: answer.join(" ") })
					}),
					done !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("mastermind.legend")
					})
				]
			});
		}
		/** Make 24 from 4 numbers using +, -, *, /. */
		function TwentyFour({ rounds, onClose, t }) {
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
						title: t("twentyfour.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "info",
						text: t("twentyfour.result", {
							total: rounds,
							correct
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: t("twentyfour.progress", {
							n: round + 1,
							total: rounds
						}),
						onClose,
						t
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
						text: t("twentyfour.correct")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: next,
						children: round + 1 >= rounds ? t("common.viewResult") : t("common.nextQuestion")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						className: classMap$1.input,
						style: { width: "100%" },
						value: input,
						onChange: (e) => setInput(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter") submit();
						},
						placeholder: t("twentyfour.placeholder"),
						autoFocus: true
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: classMap$1.btn,
							onClick: submit,
							children: t("common.submit")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.btn} ${classMap$1.secondary}`,
							onClick: () => setRevealed(true),
							children: t("common.giveUp")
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
		function Water({ caps, target, onClose, t }) {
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
						title: t("water.title", { target }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.moves"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })
						] })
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
								children: t("water.fill")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								disabled: sel === null || won || !feasible,
								onClick: () => tool(empty),
								children: t("water.empty")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: t("common.reset")
							})
						]
					}),
					won ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: t("common.doneMoves", { n: moves })
					}) : sel !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("water.selected", {
							sel: sel + 1,
							cap: caps[sel]
						})
					}),
					!feasible && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "info",
						text: t("water.infeasible")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("water.hint")
					})
				]
			});
		}
		/** Tower of Hanoi. */
		function Hanoi({ disks, onClose, t }) {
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
						title: t("hanoi.title", { disks }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.moves"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("hanoi.optimal"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: minMoves })
						] })]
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
						text: t("hanoi.done", {
							n: moves,
							min: minMoves
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: t("common.reset")
					})
				]
			});
		}
		/** Connect-4 drop game. */
		function Connect4({ cols, rows, ai, onClose, t }) {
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
					const to = window.setTimeout(() => {
						let col;
						do
							col = randInt(0, cols - 1);
						while (board[col] !== null && board.some((v, i) => i % cols < cols && v === null));
						play(col, "Y");
					}, 400);
					return () => window.clearTimeout(to);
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
			const colorName = (mark) => mark === "R" ? t("connect4.red") : t("connect4.yellow");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, {
						title: t("connect4.title", {
							cols,
							rows
						}),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: winner === null ? t("connect4.turn", { color: colorName(turn) }) : winner === "draw" ? t("common.draw") : t("connect4.winner", { color: colorName(winner) }) })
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
						children: t("common.replay")
					})
				]
			});
		}
		/** Knight's tour puzzle: visit every square. */
		function Knight({ size, onClose, t }) {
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
						title: t("knight.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("knight.visited"),
							": ",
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
						text: t("knight.done")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: t("common.reset")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("knight.hint")
					})
				]
			});
		}
		/** Minesweeper. */
		function Mines({ size, mines, onClose, t }) {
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
						title: t("mines.title", { mines }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("mines.flagsLabel"),
							": ",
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
						text: done === "win" ? t("mines.won") : t("mines.lost")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("mines.hint")
					})
				]
			});
		}
		/** Small sudoku (4 or 6 size). */
		function Sudoku({ size, onClose, t }) {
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
						title: t("sudoku.title", { size }),
						onClose,
						t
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
							children: t("sudoku.erase")
						})]
					}),
					won && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: t("common.complete")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: t("common.new")
					})
				]
			});
		}
		/** Mini nonogram puzzle. */
		function Nonogram({ size, onClose, t }) {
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
						title: t("nonogram.title", { size }),
						onClose,
						t
					}),
					won && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "win",
						text: t("common.complete")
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
						children: t("common.reset")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("nonogram.hint")
					})
				]
			});
		}
		/** Mini 2048. */
		function Game2048({ size, target, onClose, t }) {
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
						title: t("game2048.title", { target }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] })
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
						text: t("game2048.won", { target })
					}),
					over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "lose",
						text: t("game2048.over")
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
						children: t("common.reset")
					})
				]
			});
		}
		/** Place N queens without threats. */
		function NQueens({ size, onClose, t }) {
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
						title: t("nqueens.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("nqueens.placed"),
							": ",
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
						text: t("common.complete")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${classMap$1.btn} ${classMap$1.secondary}`,
						onClick: reset,
						children: t("common.reset")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("nqueens.hint", { n: size })
					})
				]
			});
		}
		/**
		* Hamiltonian-path puzzle: draw a single self-avoiding path that visits every
		* tile exactly once (a "one-stroke" path). Click a tile to extend the path
		* from the last tile; it can only continue onto an adjacent, unvisited tile.
		*/
		function Pathfind({ size, length, onClose, t }) {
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
						title: t("pathfind.title", { length }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("knight.visited"),
							": ",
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
						text: t("pathfind.done", { n: path.length })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.btn} ${classMap$1.secondary}`,
							onClick: undo,
							disabled: path.length === 0,
							children: t("common.undo")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${classMap$1.btn} ${classMap$1.secondary}`,
							onClick: reset,
							children: t("common.reset")
						})]
					}),
					stuck && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner$1, {
						kind: "info",
						text: t("pathfind.stuck")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("pathfind.hint", { length })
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
		* All user-visible copy runs through the `t` prop (`ctx.locale.bind(NS)`).
		*
		* @module @huanlin/dsh-plugin-d399/client/games/mini/engines-arcade
		*/
		function Header({ title, onClose, t, children }) {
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
						"aria-label": t("common.close"),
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
		function Snake({ size, speedMs, onClose, t }) {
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
						title: t("snake.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] })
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
						text: t("snake.over", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							!running && !over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: t("common.start")
							}),
							running && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setRunning(false),
								children: t("common.pause")
							}),
							!running && over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: t("common.replay")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: t("common.reset")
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
		function Breakout({ rows, cols, lives, onClose, t }) {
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
			const lifeRef = (0, react.useRef)(life);
			lifeRef.current = life;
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
						title: t("breakout.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("breakout.livesLabel"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: life })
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
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: t("breakout.over", { score })
					}),
					state === "won" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "win",
						text: t("breakout.won", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							state !== "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: state === "idle" ? t("common.start") : t("common.replay")
							}),
							state === "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setState("idle"),
								children: t("common.pause")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: t("common.reset")
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("breakout.hint")
					})
				]
			});
		}
		/** Solo Pong vs wall: keep ball alive. */
		function Pong({ speedMs, onClose, t }) {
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
						title: t("pong.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("arcade.best"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })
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
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: t("pong.done", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							state !== "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: state === "idle" ? t("common.start") : t("common.replay")
							}),
							state === "playing" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setState("idle"),
								children: t("common.pause")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: t("common.reset")
							})
						]
					})
				]
			});
		}
		/** Flappy-style tap to fly. */
		function Flappy({ gap, speed, onClose, t }) {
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
						title: t("flappy.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("arcade.best"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })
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
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: t("arcade.crashed", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("flappy.hint")
					})
				]
			});
		}
		/** Dodge falling obstacles on a grid. */
		function Dodge({ size, obstacles, speedMs, onClose, t }) {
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
						title: t("dodge.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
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
						text: t("dodge.over", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							!running && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: over ? t("common.replay") : t("common.start")
							}),
							running && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: () => setRunning(false),
								children: t("common.pause")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${classMap$1.btn} ${classMap$1.secondary}`,
								onClick: reset,
								children: t("common.reset")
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
		function Dino({ speed, onClose, t }) {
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
						title: t("dino.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("arcade.best"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: best })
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
								width: "min(320px, 80vw)",
								aspectRatio: `${W}/${H}`
							}
						})
					}),
					state === "over" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						kind: "lose",
						text: t("arcade.crashed", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("dino.hint")
					})
				]
			});
		}
		/** Survival: avoid N asteroids for as long as possible. */
		function Asteroids({ count, onClose, t }) {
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
						title: t("asteroids.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("asteroids.timeLabel"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: time }),
							"s"
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.best"),
							": ",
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
						text: t("asteroids.survived", { time })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.hint,
						children: t("asteroids.hint")
					})
				]
			});
		}
		/** Randomly generated maze; reach the exit. */
		function Maze({ size, onClose, t }) {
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
						title: t("maze.title", { size }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.moves"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: moves })
						] })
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
						text: t("maze.done", { n: moves })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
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
						children: t("common.reset")
					})] })
				]
			});
		}
		/** Memorize a sequence of colors then tap them back. */
		function ColorSeq({ length, onClose, t }) {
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
			const failed = idx + 1 > seq.length;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap$1.wrap,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {
						title: t("colorseq.title", { length }),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: classMap$1.stats,
						children: phase === "show" ? t("colorseq.memorize") : phase === "input" ? t("colorseq.input", {
							n: idx + 1,
							total: seq.length
						}) : failed ? t("colorseq.failed") : t("common.done")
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
						kind: failed ? "lose" : "win",
						text: failed ? t("colorseq.wrong") : t("colorseq.passed")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: classMap$1.btn,
						onClick: reset,
						children: t("common.replay")
					})] })
				]
			});
		}
		/** Catch falling good items, avoid bad ones. */
		function Catch({ size, good, bad, durationSec, onClose, t }) {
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
						title: t("catch.title"),
						onClose,
						t
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.stats,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("common.score"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: score })
						] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							t("asteroids.timeLabel"),
							": ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: time })
						] })]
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
						text: t("catch.timeUp", { score })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: classMap$1.row,
						children: [
							!running && !over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: t("common.start")
							}),
							over && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: classMap$1.btn,
								onClick: start,
								children: t("common.replay")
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
					Component: Match3,
					titleKey: "match3.title"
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
		* @param t - locale translate function.
		*/
		function WebFrame({ url, allowOpenExternal = true, t }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: classMap.wrap,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("iframe", {
					className: classMap.frame,
					src: url,
					title: url,
					sandbox: "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation",
					referrerPolicy: "no-referrer",
					allow: "clipboard-read; clipboard-write; fullscreen"
				}), allowOpenExternal && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("a", {
					className: classMap.openExternal,
					href: url,
					target: "_blank",
					rel: "noopener noreferrer",
					children: ["↗ ", t("webframe.openExternal")]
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
					onClose: _props.onClose,
					t: _props.t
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
		//#region src/client/dictionaries.ts
		/** All override languages, keyed by language id (matches better-locale's dialect set). */
		const dicts = {
			ja: {
				"menu.title": "🎮 遊びゲーム",
				"menu.dismiss": "閉じる",
				"menu.back": "メニュー",
				"menu.expandAll": "すべて展開",
				"menu.collapseAll": "すべて折りたたむ",
				"menu.empty": "ゲームがありません",
				"wordle.won": "当たり！",
				"wordle.answer": "答え: {answer}",
				"match3.title": "マッチ3",
				"match3.hint": "隣り合うブロックを入れ替え · 3つ揃えると消去",
				"webframe.openExternal": "新しいタブで開く",
				"webframe.sectionTitle": "カスタムWebページ",
				"webframe.namePlaceholder": "名前（例：2048）",
				"webframe.urlPlaceholder": "URL（例：play2048.co）",
				"webframe.add": "追加",
				"webframe.deleteAria": "{name} を削除",
				"common.close": "閉じる",
				"common.replay": "もう一度",
				"common.start": "開始",
				"common.reset": "リセット",
				"common.submit": "送信",
				"common.giveUp": "あきらめる",
				"common.clear": "クリア",
				"common.nextQuestion": "次の問題",
				"common.viewResult": "結果を見る",
				"common.pause": "一時停止",
				"common.undo": "元に戻す",
				"common.new": "新しいゲーム",
				"common.guess": "推測",
				"common.roll": "投げる",
				"common.done": "完了",
				"common.score": "スコア",
				"common.moves": "手数",
				"common.remaining": "残り",
				"common.hits": "ヒット",
				"common.current": "現在",
				"common.best": "ベスト",
				"common.total": "累計",
				"common.balance": "残高",
				"common.you": "あなた",
				"common.dealer": "ディーラー",
				"common.draw": "引き分け",
				"common.target": "目標",
				"common.broke": "破産！",
				"common.doneElapsed": "完了！{s}秒",
				"common.doneMoves": "完了！{n}手",
				"common.complete": "完成！",
				"common.revealAnswer": "答えは {answer}",
				"common.yourAnswer": "あなたの答え",
				"common.nextOne": "次へ",
				"common.correctLabel": "正解",
				"clicker.title": "{target}回クリック",
				"clicker.click": "クリック！",
				"reaction.title": "反応速度",
				"reaction.round": "{round}/{total} ラウンド · クリックで開始",
				"reaction.waiting": "緑になるのを待つ…",
				"reaction.go": "今！",
				"reaction.tooEarly": "早すぎ！クリックしてやり直し",
				"reaction.avg": "平均 {avg}ms",
				"reaction.roundsList": "各ラウンド: ",
				"reaction.hint": "緑になった瞬間にクリック。赤の間にクリックは違反",
				"aim.title": "{target}個の的を狙う",
				"whack.title": "モグラたたき",
				"whack.timeUp": "時間切れ！スコア {score}",
				"bubble.title": "プチプチ {size}×{size}",
				"bubble.popped": "つぶした",
				"bubble.allDone": "全部つぶした！気持ちいい~",
				"etch.title": "お絵かき {size}×{size}",
				"pixel.title": "ドット絵 {size}×{size}",
				"numguess.title": "数字当て {min}-{max}",
				"numguess.enterNumber": "数字を入力してください",
				"numguess.range": "範囲 {min}-{max}",
				"numguess.tooSmall": "{g} は小さすぎ",
				"numguess.tooBig": "{g} は大きすぎ",
				"numguess.won": "当たり！答えは {answer}（{n}回）",
				"numguess.guessed": "推測回数",
				"math.opAdd": "足し算",
				"math.opSub": "引き算",
				"math.opMul": "掛け算",
				"math.opDiv": "割り算",
				"math.title": "{op}クイズ",
				"math.result": "{correct}/{total}問正解",
				"math.progress": "{n}/{total}問目",
				"trivia.history": "歴史",
				"trivia.science": "科学",
				"trivia.geography": "地理",
				"trivia.sports": "スポーツ",
				"trivia.movies": "映画",
				"trivia.literature": "文学",
				"trivia.codebase": "コードベース",
				"trivia.title": "{cat}クイズ",
				"trivia.result": "{total}問完了、{score}問正解",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "ハングマン",
				"hangman.won": "当たり！",
				"scramble.title": "文字並べ替え",
				"scramble.correct": "正解！{answer}",
				"typing.title": "タイピングテスト",
				"typing.done": "完了！平均 {avg} WPM",
				"typing.segments": "各段: ",
				"typing.progress": "{n}/{total}段目",
				"typing.hint": "上のテキストを入力（大文字小文字を区別）",
				"stroop.red": "赤",
				"stroop.green": "緑",
				"stroop.blue": "青",
				"stroop.yellow": "黄",
				"stroop.purple": "紫",
				"stroop.orange": "オレンジ",
				"stroop.titleWord": "ストループ：文字を読む",
				"stroop.titleColor": "ストループ：色を言う",
				"stroop.progress": "{n}/{total}ラウンド",
				"stroop.result": "{score}/{total}ラウンド正解",
				"stroop.hintWord": "文字の意味をクリック",
				"stroop.hintColor": "文字が表示された色をクリック",
				"riddle.title": "なぞなぞ",
				"riddle.result": "{score}問正解",
				"riddle.progress": "{n}問目",
				"riddle.revealed": "答え：{a}",
				"coin.title": "コイン連勝 {target}",
				"coin.heads": "表",
				"coin.tails": "裏",
				"coin.won": "{target}連勝達成！",
				"coin.hint": "当てると連勝継続、外れるとリセット",
				"dice.title": "{count}個のサイコロ {target}点",
				"dice.rollsLabel": "投げた回数",
				"dice.won": "{target}点達成！",
				"spinner.title": "ルーレット {segments}マス",
				"spinner.hit": "当たり！{n}",
				"spinner.landed": "{landed}に着地、目標 {target}",
				"spinner.spinning": "回転中…",
				"spinner.spin": "回す",
				"colorpick.title": "色合わせ",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total}ラウンド正解",
				"colorpick.word": "色",
				"colorpick.hint": "文字の色に合う色をクリック",
				"slots.title": "スロット",
				"slots.triple": "3連！+{win}",
				"slots.smallWin": "小当たり +{win}",
				"slots.again": "もう一回",
				"slots.spinOne": "1コインで回す",
				"blackjack.title": "ブラックジャック",
				"blackjack.dealerScore": "ディーラー（{score}）",
				"blackjack.playerScore": "あなた（{score}）",
				"blackjack.bust": "バースト",
				"blackjack.win": "勝ち +{n}",
				"blackjack.push": "引き分け +{n}",
				"blackjack.dealerWins": "ディーラーの勝ち",
				"blackjack.betStart": "1コインで開始",
				"blackjack.hit": "ヒット",
				"blackjack.stand": "スタンド",
				"highlow.title": "大小予想",
				"highlow.streak": "連勝",
				"highlow.correct": "正解！連勝 {n}",
				"highlow.wrong": "間違い",
				"highlow.betDraw": "1コインで引く",
				"highlow.higher": "大きい ↑",
				"highlow.lower": "小さい ↓",
				"war.title": "戦争 {rounds}ラウンド",
				"war.dealer": "相手",
				"war.progress": "{n}/{total}",
				"war.won": "あなたの勝ち！",
				"war.drawCard": "カードを引く",
				"catclick.total": "合計",
				"catclick.perClick": "1クリックあたり",
				"catclick.upgrade": "アップグレード（{cost}消費）",
				"catclick.hint": "{emoji} をクリックしてためる。アップグレードで毎回の獲得量が増加",
				"ttt.title": "{size}×{size} 三目並べ",
				"ttt.turn": "{turn} の番",
				"ttt.winner": "{winner} の勝ち",
				"ttt.hintAi": "AIと対戦（ランダム）",
				"ttt.hintPvp": "二人対戦",
				"ttt.winLen": "{n}連続",
				"memory.title": "神経衰弱 {pairs}組",
				"memory.matchedLabel": "揃った",
				"memory.done": "完了！{n}手",
				"simon.title": "サイモン",
				"simon.roundsLabel": "ラウンド",
				"simon.won": "全{n}ラウンド突破！",
				"simon.lost": "{n}ラウンド目で失敗",
				"simon.memorize": "順番を覚える…",
				"simon.tap": "順番にタップ",
				"lights.title": "ライツアウト {size}×{size}",
				"slide.title": "15パズル {size}×{size}",
				"peg.title": "ペグ・ソリティア {size}×{size}",
				"peg.perfect": "完璧！残り1つ",
				"peg.hint": "ペグを選び、隣のペグを飛び越えて空きに入れる",
				"mastermind.title": "マスターマインド · {length}個 {colors}色",
				"mastermind.hintRow": "黒 {black} · 白 {white}",
				"mastermind.clickColor": "クリックで色を変える",
				"mastermind.won": "{n}回で解読！",
				"mastermind.lost": "失敗！答えは {answer}",
				"mastermind.legend": "黒=色も位置も正解 · 白=色は正解で位置違い",
				"twentyfour.title": "24ゲーム",
				"twentyfour.result": "{correct}/{total}ラウンド正解",
				"twentyfour.progress": "24ゲーム {n}/{total}",
				"twentyfour.correct": "正解！",
				"twentyfour.placeholder": "例: (3+3)*8/2",
				"water.title": "水はかり · 目標{target}L",
				"water.fill": "満タン",
				"water.empty": "空にする",
				"water.selected": "選択中 瓶{sel}（{cap}L）",
				"water.infeasible": "この構成では目標が量れません。別のパズルを選んでください",
				"water.hint": "元の瓶→先の瓶の順に選択して注ぐ。選択した瓶は「満タン / 空にする」",
				"hanoi.title": "ハノイの塔 {disks}枚",
				"hanoi.optimal": "最小手数",
				"hanoi.done": "完了！{n}手（最小 {min}）",
				"connect4.title": "四目並べ {cols}×{rows}",
				"connect4.red": "赤",
				"connect4.yellow": "黄",
				"connect4.turn": "{color} の番",
				"connect4.winner": "{color} の勝ち",
				"knight.title": "ナイトツアー {size}×{size}",
				"knight.visited": "踏破",
				"knight.done": "ツアー完了！",
				"knight.hint": "開始マスをクリック → L字で全マスを踏破",
				"mines.title": "マインスイーパ · {mines}個の地雷",
				"mines.flagsLabel": "旗",
				"mines.won": "クリア！",
				"mines.lost": "爆発！",
				"mines.hint": "左クリックで開く · 右クリックで旗",
				"sudoku.title": "数独 {size}×{size}",
				"sudoku.erase": "消す",
				"nonogram.title": "ののぐらむ {size}×{size}",
				"nonogram.hint": "クリックで切替：空白 → 塗り → 印",
				"game2048.title": "2048 · {target}を目指す",
				"game2048.won": "{target}達成！",
				"game2048.over": "動かせません",
				"nqueens.title": "{size}クイーン",
				"nqueens.placed": "配置済み",
				"nqueens.hint": "{n}個のルークが効かないクイーンを配置",
				"pathfind.title": "一筆書き · {length}マス",
				"pathfind.done": "完了！{n}マスすべてを一筆で連結",
				"pathfind.stuck": "進めるマスがありません——数手戻して別ルート，またはリセット",
				"pathfind.hint": "どこからでも開始し、{length}マスを隣接・重複なしで一筆書き。明るいマスが次の手",
				"snake.title": "スネーク {size}×{size}",
				"snake.over": "ゲームオーバー！スコア {score}",
				"breakout.title": "ブロック崩し",
				"breakout.livesLabel": "ライフ",
				"breakout.over": "ゲームオーバー！{score}点",
				"breakout.won": "クリア！{score}点",
				"breakout.hint": "マウスでパドル操作 · ← → でも可",
				"pong.title": "ポン",
				"arcade.best": "最高",
				"pong.done": "ボールを{score}回つなげた",
				"flappy.title": "フラッピー",
				"flappy.hint": "キャンバスクリックかスペースで飛ぶ",
				"dodge.title": "よけ {size}×{size}",
				"dodge.over": "スコア {score}",
				"dino.title": "恐竜ラン",
				"dino.hint": "クリックかスペースでジャンプ",
				"asteroids.title": "アステロイド",
				"asteroids.timeLabel": "時間",
				"asteroids.survived": "{time}秒生存",
				"asteroids.hint": "↑ 推進 · ← → 操舵 · スペースで開始",
				"maze.title": "迷路 {size}×{size}",
				"maze.done": "クリア！{n}歩",
				"colorseq.title": "色順記憶 · {length}",
				"colorseq.memorize": "覚える…",
				"colorseq.input": "{n}/{total}を入力",
				"colorseq.failed": "失敗",
				"colorseq.wrong": "間違い！",
				"colorseq.passed": "通過！",
				"catch.title": "キャッチ",
				"catch.timeUp": "時間切れ！{score}点",
				"arcade.crashed": "クラッシュ！{score}点"
			},
			de: {
				"menu.title": "🎮 Verspielte Spiele",
				"menu.dismiss": "Schließen",
				"menu.back": "Menü",
				"menu.expandAll": "Alle aufklappen",
				"menu.collapseAll": "Alle einklappen",
				"menu.empty": "Keine Spiele verfügbar",
				"wordle.won": "Treffer!",
				"wordle.answer": "Antwort: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Zwei benachbarte Kacheln tauschen · 3 in einer Reihe auflösen",
				"webframe.openExternal": "In neuem Tab öffnen",
				"webframe.sectionTitle": "Eigene Webseiten",
				"webframe.namePlaceholder": "Name (z. B. 2048)",
				"webframe.urlPlaceholder": "URL (z. B. play2048.co)",
				"webframe.add": "Hinzufügen",
				"webframe.deleteAria": "{name} löschen",
				"common.close": "Schließen",
				"common.replay": "Nochmal",
				"common.start": "Start",
				"common.reset": "Zurücksetzen",
				"common.submit": "Absenden",
				"common.giveUp": "Aufgeben",
				"common.clear": "Löschen",
				"common.nextQuestion": "Nächste Frage",
				"common.viewResult": "Ergebnis ansehen",
				"common.pause": "Pause",
				"common.undo": "Rückgängig",
				"common.new": "Neue Runde",
				"common.guess": "Raten",
				"common.roll": "Würfeln",
				"common.done": "Fertig",
				"common.score": "Punkte",
				"common.moves": "Züge",
				"common.remaining": "Übrig",
				"common.hits": "Treffer",
				"common.current": "Aktuell",
				"common.best": "Beste",
				"common.total": "Gesamt",
				"common.balance": "Guthaben",
				"common.you": "Du",
				"common.dealer": "Dealer",
				"common.draw": "Unentschieden",
				"common.target": "Ziel",
				"common.broke": "Pleite!",
				"common.doneElapsed": "Fertig! {s}s gebraucht",
				"common.doneMoves": "Fertig! {n} Züge",
				"common.complete": "Geschafft!",
				"common.revealAnswer": "Die Antwort ist {answer}",
				"common.yourAnswer": "Deine Antwort",
				"common.nextOne": "Weiter",
				"common.correctLabel": "richtig",
				"clicker.title": "{target}-mal klicken",
				"clicker.click": "Klick mich!",
				"reaction.title": "Reaktion",
				"reaction.round": "Runde {round}/{total} · klicken zum Start",
				"reaction.waiting": "Auf Grün warten…",
				"reaction.go": "Jetzt!",
				"reaction.tooEarly": "Zu früh! Klicken zum Wiederholen",
				"reaction.avg": "Durchschnitt {avg}ms",
				"reaction.roundsList": "Runden: ",
				"reaction.hint": "Klicke, sobald es grün wird; Klicken bei Rot ist ein Fehler",
				"aim.title": "Auf {target} Ziele zielen",
				"whack.title": "Hau den Maulwurf",
				"whack.timeUp": "Zeit um! Punkte {score}",
				"bubble.title": "Knallfolie {size}×{size}",
				"bubble.popped": "Geplatzt",
				"bubble.allDone": "Alles geplatzt! Befriedigend~",
				"etch.title": "Zeichentafel {size}×{size}",
				"pixel.title": "Pixelkunst {size}×{size}",
				"numguess.title": "Zahl raten {min}-{max}",
				"numguess.enterNumber": "Bitte eine Zahl eingeben",
				"numguess.range": "Bereich {min}-{max}",
				"numguess.tooSmall": "{g} ist zu klein",
				"numguess.tooBig": "{g} ist zu groß",
				"numguess.won": "Richtig! Die Antwort ist {answer} ({n} Versuche)",
				"numguess.guessed": "Versuche",
				"math.opAdd": "Addition",
				"math.opSub": "Subtraktion",
				"math.opMul": "Multiplikation",
				"math.opDiv": "Division",
				"math.title": "{op}-Quiz",
				"math.result": "{correct} von {total} richtig",
				"math.progress": "Frage {n}/{total}",
				"trivia.history": "Geschichte",
				"trivia.science": "Wissenschaft",
				"trivia.geography": "Geografie",
				"trivia.sports": "Sport",
				"trivia.movies": "Filme",
				"trivia.literature": "Literatur",
				"trivia.codebase": "Codebasis",
				"trivia.title": "{cat}-Quiz",
				"trivia.result": "{total} Fragen, {score} richtig",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Galgenmännchen",
				"hangman.won": "Treffer!",
				"scramble.title": "Wortsalat",
				"scramble.correct": "Richtig! {answer}",
				"typing.title": "Tipptest",
				"typing.done": "Fertig! Durchschnitt {avg} WPM",
				"typing.segments": "Abschnitte: ",
				"typing.progress": "Abschnitt {n}/{total}",
				"typing.hint": "Den obigen Text eingeben (Groß-/Kleinschreibung)",
				"stroop.red": "Rot",
				"stroop.green": "Grün",
				"stroop.blue": "Blau",
				"stroop.yellow": "Gelb",
				"stroop.purple": "Lila",
				"stroop.orange": "Orange",
				"stroop.titleWord": "Stroop: Wort lesen",
				"stroop.titleColor": "Stroop: Farbe nennen",
				"stroop.progress": "Runde {n}/{total}",
				"stroop.result": "{score}/{total} Runden",
				"stroop.hintWord": "Die Wortbedeutung anklicken",
				"stroop.hintColor": "Die dargestellte Farbe anklicken",
				"riddle.title": "Rätsel",
				"riddle.result": "{score} richtig",
				"riddle.progress": "Nr. {n}",
				"riddle.revealed": "Antwort: {a}",
				"coin.title": "Serie {target} Münze",
				"coin.heads": "Kopf",
				"coin.tails": "Zahl",
				"coin.won": "{target} in Folge erreicht!",
				"coin.hint": "Richtig tippen verlängert die Serie; falsch setzt sie zurück",
				"dice.title": "{count} Würfel · {target} Punkte",
				"dice.rollsLabel": "Würfe",
				"dice.won": "{target} Punkte erreicht!",
				"spinner.title": "Glücksrad · {segments} Felder",
				"spinner.hit": "Getroffen! {n}",
				"spinner.landed": "Auf {landed} gelandet; Ziel {target}",
				"spinner.spinning": "Dreht…",
				"spinner.spin": "Drehen",
				"colorpick.title": "Farbwahl",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} Runden",
				"colorpick.word": "Farbe",
				"colorpick.hint": "Die passende Farbfläche anklicken",
				"slots.title": "Spielautomat",
				"slots.triple": "Drilling! +{win}",
				"slots.smallWin": "Kleiner Gewinn +{win}",
				"slots.again": "Noch einmal",
				"slots.spinOne": "1 setzen & drehen",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Dealer ({score})",
				"blackjack.playerScore": "Du ({score})",
				"blackjack.bust": "Überkauft",
				"blackjack.win": "Du gewinnst +{n}",
				"blackjack.push": "Unentschieden +{n}",
				"blackjack.dealerWins": "Dealer gewinnt",
				"blackjack.betStart": "1 setzen & teilen",
				"blackjack.hit": "Karte",
				"blackjack.stand": "Stopp",
				"highlow.title": "Hoch oder Niedrig",
				"highlow.streak": "Serie",
				"highlow.correct": "Richtig! Serie {n}",
				"highlow.wrong": "Falsch",
				"highlow.betDraw": "1 setzen & ziehen",
				"highlow.higher": "Höher ↑",
				"highlow.lower": "Niedriger ↓",
				"war.title": "Krieg · {rounds} Runden",
				"war.dealer": "Bank",
				"war.progress": "{n}/{total}",
				"war.won": "Du gewinnst!",
				"war.drawCard": "Karte ziehen",
				"catclick.total": "Gesamt",
				"catclick.perClick": "Pro Klick",
				"catclick.upgrade": "Upgrade (kostet {cost})",
				"catclick.hint": "{emoji} anklicken zum Ansammeln; Upgrades erhöhen die Ausbeute pro Klick",
				"ttt.title": "{size}×{size} Tic-Tac-Toe",
				"ttt.turn": "{turn} am Zug",
				"ttt.winner": "{winner} gewinnt",
				"ttt.hintAi": "gegen KI (Zufall)",
				"ttt.hintPvp": "Zwei Spieler",
				"ttt.winLen": "{n} in einer Reihe",
				"memory.title": "Memory · {pairs} Paare",
				"memory.matchedLabel": "Gefunden",
				"memory.done": "Geschafft in {n} Zügen",
				"simon.title": "Simon",
				"simon.roundsLabel": "Runden",
				"simon.won": "Alle {n} Runden geschafft!",
				"simon.lost": "In Runde {n} gescheitert",
				"simon.memorize": "Merk dir die Reihenfolge…",
				"simon.tap": "In Reihenfolge tippen",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "15-Puzzle {size}×{size}",
				"peg.title": "Solitaire {size}×{size}",
				"peg.perfect": "Perfekt! Noch ein Stein",
				"peg.hint": "Stein wählen und über einen benachbarten in das freie Loch springen",
				"mastermind.title": "Mastermind · {length} Felder, {colors} Farben",
				"mastermind.hintRow": "Schwarz {black} · Weiß {white}",
				"mastermind.clickColor": "Zum Farbwechsel klicken",
				"mastermind.won": "In {n} Versuchen geknackt!",
				"mastermind.lost": "Gescheitert! Die Antwort ist {answer}",
				"mastermind.legend": "Schwarz=Farbe & Position · Weiß=Farbe, falsche Position",
				"twentyfour.title": "24-Spiel",
				"twentyfour.result": "{correct}/{total} Runden",
				"twentyfour.progress": "24-Spiel {n}/{total}",
				"twentyfour.correct": "Richtig!",
				"twentyfour.placeholder": "z. B. (3+3)*8/2",
				"water.title": "Umgießen · Ziel {target}L",
				"water.fill": "Füllen",
				"water.empty": "Leeren",
				"water.selected": "Ausgewählt Gefäß {sel} ({cap}L)",
				"water.infeasible": "Diese Anordnung kann das Ziel nicht messen; wähle ein anderes Rätsel",
				"water.hint": "Erst Quellgefäß, dann Zielgefäß wählen; oder Füllen / Leeren am gewählten Gefäß",
				"hanoi.title": "Türme von Hanoi · {disks} Scheiben",
				"hanoi.optimal": "Optimal",
				"hanoi.done": "Geschafft in {n} Zügen (optimal {min})",
				"connect4.title": "Vier gewinnt {cols}×{rows}",
				"connect4.red": "Rot",
				"connect4.yellow": "Gelb",
				"connect4.turn": "{color} am Zug",
				"connect4.winner": "{color} gewinnt",
				"knight.title": "Springertour {size}×{size}",
				"knight.visited": "Besucht",
				"knight.done": "Tour abgeschlossen!",
				"knight.hint": "Startfeld klicken, dann alle Felder im Springerzug ablaufen",
				"mines.title": "Minenräumer · {mines} Minen",
				"mines.flagsLabel": "Flaggen",
				"mines.won": "Geschafft!",
				"mines.lost": "Bumm!",
				"mines.hint": "Linksklick aufdecken · Rechtsklick Flagge",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Löschen",
				"nonogram.title": "Nonogramm {size}×{size}",
				"nonogram.hint": "Klicken zum Wechseln: leer → füllen → markieren",
				"game2048.title": "2048 · erreiche {target}",
				"game2048.won": "{target} erreicht!",
				"game2048.over": "Keine Züge mehr",
				"nqueens.title": "{size} Damen",
				"nqueens.placed": "Gesetzt",
				"nqueens.hint": "Setze {n} Damen, die sich nicht angreifen",
				"pathfind.title": "Ein-Strich-Pfad · {length} Felder",
				"pathfind.done": "Geschafft! Alle {n} Felder in einer Linie",
				"pathfind.stuck": "Keine erreichbaren Felder — ein paar Schritte zurück oder zurücksetzen",
				"pathfind.hint": "Beliebig starten, alle {length} Felder ohne Wiederholung ablaufen; helle Felder sind die nächsten Züge",
				"snake.title": "Schlange {size}×{size}",
				"snake.over": "Game over! Punkte {score}",
				"breakout.title": "Breakout",
				"breakout.livesLabel": "Leben",
				"breakout.over": "Game over! {score} Punkte",
				"breakout.won": "Geschafft! {score} Punkte",
				"breakout.hint": "Maus steuert das Schläger · oder ← →",
				"pong.title": "Pong",
				"arcade.best": "Beste",
				"pong.done": "Ball {score}-mal am Leben gehalten",
				"flappy.title": "Flappy",
				"flappy.hint": "Klick auf das Spielfeld oder Leertaste zum Fliegen",
				"dodge.title": "Ausweichen {size}×{size}",
				"dodge.over": "Punkte {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Klicken oder Leertaste zum Springen",
				"asteroids.title": "Asteroiden",
				"asteroids.timeLabel": "Zeit",
				"asteroids.survived": "{time}s überlebt",
				"asteroids.hint": "↑ Antrieb · ← → steuern · Leertaste Start",
				"maze.title": "Labyrinth {size}×{size}",
				"maze.done": "Geschafft! {n} Schritte",
				"colorseq.title": "Farbfolge · {length}",
				"colorseq.memorize": "Merken…",
				"colorseq.input": "{n}/{total} eingeben",
				"colorseq.failed": "Gescheitert",
				"colorseq.wrong": "Falsch!",
				"colorseq.passed": "Bestanden!",
				"catch.title": "Fangen",
				"catch.timeUp": "Zeit um! {score} Punkte",
				"arcade.crashed": "Abgestürzt! {score} Punkte"
			},
			fr: {
				"menu.title": "🎮 Jeux ludiques",
				"menu.dismiss": "Fermer",
				"menu.back": "Menu",
				"menu.expandAll": "Tout déplier",
				"menu.collapseAll": "Tout replier",
				"menu.empty": "Aucun jeu disponible",
				"wordle.won": "Gagné !",
				"wordle.answer": "Réponse : {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Échangez deux tuiles adjacentes · alignez 3 pour les éliminer",
				"webframe.openExternal": "Ouvrir dans un nouvel onglet",
				"webframe.sectionTitle": "Pages web personnalisées",
				"webframe.namePlaceholder": "Nom (ex : 2048)",
				"webframe.urlPlaceholder": "URL (ex : play2048.co)",
				"webframe.add": "Ajouter",
				"webframe.deleteAria": "Supprimer {name}",
				"common.close": "Fermer",
				"common.replay": "Rejouer",
				"common.start": "Commencer",
				"common.reset": "Réinitialiser",
				"common.submit": "Valider",
				"common.giveUp": "Abandonner",
				"common.clear": "Effacer",
				"common.nextQuestion": "Question suivante",
				"common.viewResult": "Voir les résultats",
				"common.pause": "Pause",
				"common.undo": "Annuler",
				"common.new": "Nouvelle partie",
				"common.guess": "Deviner",
				"common.roll": "Lancer",
				"common.done": "Terminé",
				"common.score": "Score",
				"common.moves": "Coups",
				"common.remaining": "Restant",
				"common.hits": "Réussites",
				"common.current": "Actuel",
				"common.best": "Meilleur",
				"common.total": "Total",
				"common.balance": "Solde",
				"common.you": "Vous",
				"common.dealer": "Croupier",
				"common.draw": "Égalité",
				"common.target": "Objectif",
				"common.broke": "Faillite !",
				"common.doneElapsed": "Terminé ! {s}s",
				"common.doneMoves": "Terminé ! {n} coups",
				"common.complete": "Réussi !",
				"common.revealAnswer": "La réponse est {answer}",
				"common.yourAnswer": "Votre réponse",
				"common.nextOne": "Suivant",
				"common.correctLabel": "bon",
				"clicker.title": "Cliquez {target} fois",
				"clicker.click": "Cliquez-moi !",
				"reaction.title": "Réaction",
				"reaction.round": "Manche {round}/{total} · cliquer pour commencer",
				"reaction.waiting": "Attendez le vert…",
				"reaction.go": "Maintenant !",
				"reaction.tooEarly": "Trop tôt ! Cliquez pour réessayer",
				"reaction.avg": "Moyenne {avg}ms",
				"reaction.roundsList": "Manches : ",
				"reaction.hint": "Cliquez dès que c'est vert ; cliquer en rouge est une faute",
				"aim.title": "Visez {target} cibles",
				"whack.title": "Tape-ta-taupe",
				"whack.timeUp": "Temps écoulé ! Score {score}",
				"bubble.title": "Papier bulle {size}×{size}",
				"bubble.popped": "Éclaté",
				"bubble.allDone": "Tout éclaté ! Satisfaisant~",
				"etch.title": "Ardoise {size}×{size}",
				"pixel.title": "Pixel art {size}×{size}",
				"numguess.title": "Devinez un nombre {min}-{max}",
				"numguess.enterNumber": "Entrez un nombre",
				"numguess.range": "Plage {min}-{max}",
				"numguess.tooSmall": "{g} est trop petit",
				"numguess.tooBig": "{g} est trop grand",
				"numguess.won": "Trouvé ! La réponse est {answer} ({n} essais)",
				"numguess.guessed": "Essais",
				"math.opAdd": "Addition",
				"math.opSub": "Soustraction",
				"math.opMul": "Multiplication",
				"math.opDiv": "Division",
				"math.title": "Quiz {op}",
				"math.result": "{correct} sur {total} correct",
				"math.progress": "Question {n}/{total}",
				"trivia.history": "Histoire",
				"trivia.science": "Science",
				"trivia.geography": "Géographie",
				"trivia.sports": "Sport",
				"trivia.movies": "Cinéma",
				"trivia.literature": "Littérature",
				"trivia.codebase": "Codebase",
				"trivia.title": "Quiz {cat}",
				"trivia.result": "{total} questions, {score} correct",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Pendu",
				"hangman.won": "Gagné !",
				"scramble.title": "Mots mélangés",
				"scramble.correct": "Correct ! {answer}",
				"typing.title": "Test de frappe",
				"typing.done": "Terminé ! Moyenne {avg} MPM",
				"typing.segments": "Segments : ",
				"typing.progress": "Passage {n}/{total}",
				"typing.hint": "Tapez le texte ci-dessus (respectez la casse)",
				"stroop.red": "Rouge",
				"stroop.green": "Vert",
				"stroop.blue": "Bleu",
				"stroop.yellow": "Jaune",
				"stroop.purple": "Violet",
				"stroop.orange": "Orange",
				"stroop.titleWord": "Stroop : lire le mot",
				"stroop.titleColor": "Stroop : nommer la couleur",
				"stroop.progress": "Manche {n}/{total}",
				"stroop.result": "{score}/{total} manches",
				"stroop.hintWord": "Cliquez la signification du mot",
				"stroop.hintColor": "Cliquez la couleur affichée du mot",
				"riddle.title": "Énigmes",
				"riddle.result": "{score} correct",
				"riddle.progress": "N°{n}",
				"riddle.revealed": "Réponse : {a}",
				"coin.title": "Série de pièces {target}",
				"coin.heads": "Pile",
				"coin.tails": "Face",
				"coin.won": "Série de {target} atteinte !",
				"coin.hint": "Bonne pioche prolonge la série ; échec la réinitialise",
				"dice.title": "{count} dés · {target} points",
				"dice.rollsLabel": "Lancers",
				"dice.won": "{target} points atteints !",
				"spinner.title": "Roue · {segments} segments",
				"spinner.hit": "Touché ! {n}",
				"spinner.landed": "Arrivé sur {landed} ; objectif {target}",
				"spinner.spinning": "Tourne…",
				"spinner.spin": "Tourner",
				"colorpick.title": "Couleur",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} manches",
				"colorpick.word": "Couleur",
				"colorpick.hint": "Cliquez la pastille correspondant à la couleur du mot",
				"slots.title": "Machine à sous",
				"slots.triple": "Triple ! +{win}",
				"slots.smallWin": "Petit gain +{win}",
				"slots.again": "Encore",
				"slots.spinOne": "Miser 1 et tourner",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Croupier ({score})",
				"blackjack.playerScore": "Vous ({score})",
				"blackjack.bust": "Dépassé",
				"blackjack.win": "Vous gagnez +{n}",
				"blackjack.push": "Égalité +{n}",
				"blackjack.dealerWins": "Le croupier gagne",
				"blackjack.betStart": "Miser 1 et distribuer",
				"blackjack.hit": "Carte",
				"blackjack.stand": "Rester",
				"highlow.title": "Plus ou moins",
				"highlow.streak": "Série",
				"highlow.correct": "Juste ! Série {n}",
				"highlow.wrong": "Faux",
				"highlow.betDraw": "Miser 1 et tirer",
				"highlow.higher": "Plus haut ↑",
				"highlow.lower": "Plus bas ↓",
				"war.title": "Bataille · {rounds} manches",
				"war.dealer": "Adversaire",
				"war.progress": "{n}/{total}",
				"war.won": "Vous gagnez !",
				"war.drawCard": "Tirer une carte",
				"catclick.total": "Total",
				"catclick.perClick": "Par clic",
				"catclick.upgrade": "Améliorer (coûte {cost})",
				"catclick.hint": "Cliquez {emoji} pour accumuler ; les améliorations augmentent le gain par clic",
				"ttt.title": "Morpion {size}×{size}",
				"ttt.turn": "Tour de {turn}",
				"ttt.winner": "{winner} gagne",
				"ttt.hintAi": "contre IA (aléatoire)",
				"ttt.hintPvp": "Deux joueurs",
				"ttt.winLen": "{n} alignés",
				"memory.title": "Mémory · {pairs} paires",
				"memory.matchedLabel": "Trouvé",
				"memory.done": "Réussi en {n} coups",
				"simon.title": "Simon",
				"simon.roundsLabel": "Manches",
				"simon.won": "Toutes les {n} manches réussies !",
				"simon.lost": "Échec à la manche {n}",
				"simon.memorize": "Mémorisez la séquence…",
				"simon.tap": "Touchez dans l'ordre",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "Puzzle 15 {size}×{size}",
				"peg.title": "Solitaire {size}×{size}",
				"peg.perfect": "Parfait ! Plus qu'un pion",
				"peg.hint": "Choisissez un pion et sautez par-dessus un voisin vers un trou vide",
				"mastermind.title": "Mastermind · {length} cases, {colors} couleurs",
				"mastermind.hintRow": "Noir {black} · Blanc {white}",
				"mastermind.clickColor": "Cliquer pour changer de couleur",
				"mastermind.won": "Cassé en {n} essais !",
				"mastermind.lost": "Échec ! La réponse est {answer}",
				"mastermind.legend": "Noir=bonne couleur et position · Blanc=bonne couleur, mauvaise position",
				"twentyfour.title": "Jeu du 24",
				"twentyfour.result": "{correct}/{total} manches",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Juste !",
				"twentyfour.placeholder": "ex : (3+3)*8/2",
				"water.title": "Transvasement · objectif {target}L",
				"water.fill": "Remplir",
				"water.empty": "Vider",
				"water.selected": "Verseau sélectionné {sel} ({cap}L)",
				"water.infeasible": "Cette configuration ne peut pas mesurer l'objectif ; choisissez une autre énigme",
				"water.hint": "Choisissez un récipient source puis une cible pour verser ; ou Remplir / Vider sur le récipient sélectionné",
				"hanoi.title": "Tours de Hanoï · {disks} disques",
				"hanoi.optimal": "Optimal",
				"hanoi.done": "Réussi en {n} coups (optimal {min})",
				"connect4.title": "Puissance 4 {cols}×{rows}",
				"connect4.red": "Rouge",
				"connect4.yellow": "Jaune",
				"connect4.turn": "Tour de {color}",
				"connect4.winner": "{color} gagne",
				"knight.title": "Tour du cavalier {size}×{size}",
				"knight.visited": "Visité",
				"knight.done": "Tour terminé !",
				"knight.hint": "Cliquez une case de départ, puis couvrez toutes les cases en L",
				"mines.title": "Démineur · {mines} mines",
				"mines.flagsLabel": "Drapeaux",
				"mines.won": "Débarrassé !",
				"mines.lost": "Explosion !",
				"mines.hint": "Clic gauche révéler · clic droit drapeau",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Effacer",
				"nonogram.title": "Nonogramme {size}×{size}",
				"nonogram.hint": "Clic pour faire défiler : vide → plein → marqué",
				"game2048.title": "2048 · atteignez {target}",
				"game2048.won": "{target} atteint !",
				"game2048.over": "Plus de coups possibles",
				"nqueens.title": "{size} dames",
				"nqueens.placed": "Placées",
				"nqueens.hint": "Placez {n} dames qui ne s'attaquent pas",
				"pathfind.title": "Trajet un trait · {length} cases",
				"pathfind.done": "Réussi ! Les {n} cases reliées en une ligne",
				"pathfind.stuck": "Plus de cases joignables — revenez en arrière de quelques pas ou réinitialisez",
				"pathfind.hint": "Commencez où vous voulez, parcourez les {length} cases sans répétition; les cases claires sont les prochains mouvements",
				"snake.title": "Serpent {size}×{size}",
				"snake.over": "Partie terminée ! Score {score}",
				"breakout.title": "Casse-briques",
				"breakout.livesLabel": "Vies",
				"breakout.over": "Partie terminée ! {score} points",
				"breakout.won": "Gagné ! {score} points",
				"breakout.hint": "La souris contrôle la raquette · ou ← →",
				"pong.title": "Pong",
				"arcade.best": "Record",
				"pong.done": "Balle gardée en vie {score} fois",
				"flappy.title": "Flappy",
				"flappy.hint": "Cliquez le canvas ou Espace pour voler",
				"dodge.title": "Évite {size}×{size}",
				"dodge.over": "Score {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Cliquez ou Espace pour sauter",
				"asteroids.title": "Astéroïdes",
				"asteroids.timeLabel": "Temps",
				"asteroids.survived": "{time}s survécu",
				"asteroids.hint": "↑ poussée · ← → diriger · Espace pour commencer",
				"maze.title": "Labyrinthe {size}×{size}",
				"maze.done": "Sorti ! {n} pas",
				"colorseq.title": "Séquence de couleurs · {length}",
				"colorseq.memorize": "Mémorisez…",
				"colorseq.input": "Entrez {n}/{total}",
				"colorseq.failed": "Échec",
				"colorseq.wrong": "Faux !",
				"colorseq.passed": "Réussi !",
				"catch.title": "Attraper",
				"catch.timeUp": "Temps écoulé ! {score} points",
				"arcade.crashed": "Crash ! {score} points"
			},
			pt: {
				"menu.title": "🎮 Jogos divertidos",
				"menu.dismiss": "Fechar",
				"menu.back": "Menu",
				"menu.expandAll": "Expandir tudo",
				"menu.collapseAll": "Recolher tudo",
				"menu.empty": "Nenhum jogo disponível",
				"wordle.won": "Acertou!",
				"wordle.answer": "Resposta: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Toque em duas peças adjacentes para trocar · 3 ou mais na linha some",
				"webframe.openExternal": "Abrir em nova aba",
				"webframe.sectionTitle": "Páginas web personalizadas",
				"webframe.namePlaceholder": "Nome (ex.: 2048)",
				"webframe.urlPlaceholder": "URL (ex.: play2048.co)",
				"webframe.add": "Adicionar",
				"webframe.deleteAria": "Excluir {name}",
				"common.close": "Fechar",
				"common.replay": "Jogar de novo",
				"common.start": "Começar",
				"common.reset": "Reiniciar",
				"common.submit": "Enviar",
				"common.giveUp": "Desistir",
				"common.clear": "Limpar",
				"common.nextQuestion": "Próxima pergunta",
				"common.viewResult": "Ver resultado",
				"common.pause": "Pausar",
				"common.undo": "Desfazer",
				"common.new": "Nova partida",
				"common.guess": "Adivinhar",
				"common.roll": "Jogar",
				"common.done": "Concluído",
				"common.score": "Pontos",
				"common.moves": "Jogadas",
				"common.remaining": "Restante",
				"common.hits": "Acertos",
				"common.current": "Atual",
				"common.best": "Melhor",
				"common.total": "Total",
				"common.balance": "Saldo",
				"common.you": "Você",
				"common.dealer": "Crupiê",
				"common.draw": "Empate",
				"common.target": "Alvo",
				"common.broke": "Faliu!",
				"common.doneElapsed": "Concluído! {s}s",
				"common.doneMoves": "Concluído! {n} jogadas",
				"common.complete": "Concluído!",
				"common.revealAnswer": "A resposta é {answer}",
				"common.yourAnswer": "Sua resposta",
				"common.nextOne": "Próximo",
				"common.correctLabel": "certo",
				"clicker.title": "Clique {target} vezes",
				"clicker.click": "Clique em mim!",
				"reaction.title": "Reação",
				"reaction.round": "Rodada {round}/{total} · clique para começar",
				"reaction.waiting": "Aguarde o verde…",
				"reaction.go": "Agora!",
				"reaction.tooEarly": "Cedo demais! Clique para tentar de novo",
				"reaction.avg": "Média {avg}ms",
				"reaction.roundsList": "Rodadas: ",
				"reaction.hint": "Clique assim que ficar verde; clicar no vermelho é infração",
				"aim.title": "Mirar em {target} alvos",
				"whack.title": "Bata na Toupeira",
				"whack.timeUp": "Tempo esgotado! Pontos {score}",
				"bubble.title": "Papel bolha {size}×{size}",
				"bubble.popped": "Estourado",
				"bubble.allDone": "Estourou tudo! Satisfatório~",
				"etch.title": "Desenho {size}×{size}",
				"pixel.title": "Pixel art {size}×{size}",
				"numguess.title": "Adivinhe o número {min}-{max}",
				"numguess.enterNumber": "Digite um número",
				"numguess.range": "Intervalo {min}-{max}",
				"numguess.tooSmall": "{g} é pequeno demais",
				"numguess.tooBig": "{g} é grande demais",
				"numguess.won": "Acertou! A resposta é {answer} ({n} tentativas)",
				"numguess.guessed": "Tentativas",
				"math.opAdd": "Adição",
				"math.opSub": "Subtração",
				"math.opMul": "Multiplicação",
				"math.opDiv": "Divisão",
				"math.title": "Quiz de {op}",
				"math.result": "{correct} de {total} certas",
				"math.progress": "Questão {n}/{total}",
				"trivia.history": "História",
				"trivia.science": "Ciência",
				"trivia.geography": "Geografia",
				"trivia.sports": "Esportes",
				"trivia.movies": "Filmes",
				"trivia.literature": "Literatura",
				"trivia.codebase": "Base de código",
				"trivia.title": "Quiz de {cat}",
				"trivia.result": "{total} questões, {score} certas",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Forca",
				"hangman.won": "Acertou!",
				"scramble.title": "Palavras embaralhadas",
				"scramble.correct": "Certo! {answer}",
				"typing.title": "Teste de digitação",
				"typing.done": "Concluído! Média de {avg} PPM",
				"typing.segments": "Trechos: ",
				"typing.progress": "Trecho {n}/{total}",
				"typing.hint": "Digite o texto acima (use maiúsculas/minúsculas)",
				"stroop.red": "Vermelho",
				"stroop.green": "Verde",
				"stroop.blue": "Azul",
				"stroop.yellow": "Amarelo",
				"stroop.purple": "Roxo",
				"stroop.orange": "Laranja",
				"stroop.titleWord": "Stroop: ler a palavra",
				"stroop.titleColor": "Stroop: dizer a cor",
				"stroop.progress": "Rodada {n}/{total}",
				"stroop.result": "{score}/{total} rodadas",
				"stroop.hintWord": "Clique no significado da palavra",
				"stroop.hintColor": "Clique na cor exibida da palavra",
				"riddle.title": "Charadas",
				"riddle.result": "{score} certas",
				"riddle.progress": "Nº {n}",
				"riddle.revealed": "Resposta: {a}",
				"coin.title": "Sequência de moeda {target}",
				"coin.heads": "Cara",
				"coin.tails": "Coroa",
				"coin.won": "Sequência de {target} atingida!",
				"coin.hint": "Acertar prolonga a sequência; errar zera",
				"dice.title": "{count} dados · {target} pontos",
				"dice.rollsLabel": "Jogadas",
				"dice.won": "{target} pontos atingidos!",
				"spinner.title": "Roleta · {segments} setores",
				"spinner.hit": "Acertou! {n}",
				"spinner.landed": "Parou em {landed}; alvo {target}",
				"spinner.spinning": "Girando…",
				"spinner.spin": "Girar",
				"colorpick.title": "Cor",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} rodadas",
				"colorpick.word": "Cor",
				"colorpick.hint": "Toque na cor correspondente à cor da palavra",
				"slots.title": "Caça-níqueis",
				"slots.triple": "Trinca! +{win}",
				"slots.smallWin": "Prêmio pequeno +{win}",
				"slots.again": "Tente de novo",
				"slots.spinOne": "Aposte 1 e gire",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Crupiê ({score})",
				"blackjack.playerScore": "Você ({score})",
				"blackjack.bust": "Estourou",
				"blackjack.win": "Você ganhou +{n}",
				"blackjack.push": "Empate +{n}",
				"blackjack.dealerWins": "Crupiê ganhou",
				"blackjack.betStart": "Aposte 1 e distribua",
				"blackjack.hit": "Mais carta",
				"blackjack.stand": "Parar",
				"highlow.title": "Alto ou Baixo",
				"highlow.streak": "Sequência",
				"highlow.correct": "Certo! Sequência {n}",
				"highlow.wrong": "Errado",
				"highlow.betDraw": "Aposte 1 e compre",
				"highlow.higher": "Maior ↑",
				"highlow.lower": "Menor ↓",
				"war.title": "Guerra · {rounds} rodadas",
				"war.dealer": "Banco",
				"war.progress": "{n}/{total}",
				"war.won": "Você venceu!",
				"war.drawCard": "Comprar carta",
				"catclick.total": "Total",
				"catclick.perClick": "Por clique",
				"catclick.upgrade": "Melhorar (custa {cost})",
				"catclick.hint": "Clique {emoji} para acumular; melhorias aumentam o ganho por clique",
				"ttt.title": "Jogo da velha {size}×{size}",
				"ttt.turn": "Vez de {turn}",
				"ttt.winner": "{winner} vence",
				"ttt.hintAi": "contra IA (aleatória)",
				"ttt.hintPvp": "Dois jogadores",
				"ttt.winLen": "{n} seguidos",
				"memory.title": "Memória · {pairs} pares",
				"memory.matchedLabel": "Encontrados",
				"memory.done": "Concluído em {n} jogadas",
				"simon.title": "Simon",
				"simon.roundsLabel": "Rodadas",
				"simon.won": "Passou todas as {n} rodadas!",
				"simon.lost": "Falhou na rodada {n}",
				"simon.memorize": "Decore a sequência…",
				"simon.tap": "Toque em ordem",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "Quebra-cabeça 15 {size}×{size}",
				"peg.title": "Solitaire {size}×{size}",
				"peg.perfect": "Perfeito! Sobrou uma",
				"peg.hint": "Escolha uma peça e salte sobre uma vizinha para um buraco vazio",
				"mastermind.title": "Mastermind · {length} posições, {colors} cores",
				"mastermind.hintRow": "Preto {black} · Branco {white}",
				"mastermind.clickColor": "Clique para trocar a cor",
				"mastermind.won": "Desvendado em {n} tentativas!",
				"mastermind.lost": "Falhou! A resposta é {answer}",
				"mastermind.legend": "Preto=cor e posição certas · Branco=cor certa, posição errada",
				"twentyfour.title": "Jogo do 24",
				"twentyfour.result": "{correct}/{total} rodadas",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Certo!",
				"twentyfour.placeholder": "ex.: (3+3)*8/2",
				"water.title": "Despejar · alvo {target}L",
				"water.fill": "Encher",
				"water.empty": "Esvaziar",
				"water.selected": "Jarra selecionada {sel} ({cap}L)",
				"water.infeasible": "Esta configuração não mede o alvo; escolha outro quebra-cabeça",
				"water.hint": "Escolha a jarra de origem e depois a de destino; ou use Encher / Esvaziar na jarra selecionada",
				"hanoi.title": "Torre de Hanoi · {disks} discos",
				"hanoi.optimal": "Ótimo",
				"hanoi.done": "Concluído em {n} jogadas (ótimo {min})",
				"connect4.title": "Ligue 4 {cols}×{rows}",
				"connect4.red": "Vermelho",
				"connect4.yellow": "Amarelo",
				"connect4.turn": "Vez de {color}",
				"connect4.winner": "{color} vence",
				"knight.title": "Passeio do cavalo {size}×{size}",
				"knight.visited": "Visitado",
				"knight.done": "Passeio concluído!",
				"knight.hint": "Clique na casa inicial e percorra todas em movimento de L",
				"mines.title": "Campo minado · {mines} minas",
				"mines.flagsLabel": "Bandeiras",
				"mines.won": "Limpo!",
				"mines.lost": "Boom!",
				"mines.hint": "Clique esquerdo revela · clique direito marca",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Apagar",
				"nonogram.title": "Nonograma {size}×{size}",
				"nonogram.hint": "Clique para alternar: vazio → preenchido → marcado",
				"game2048.title": "2048 · alcance {target}",
				"game2048.won": "Alcançou {target}!",
				"game2048.over": "Sem jogadas",
				"nqueens.title": "{size} rainhas",
				"nqueens.placed": "Colocadas",
				"nqueens.hint": "Coloque {n} rainhas que não se ataquem",
				"pathfind.title": "Caminho de traço único · {length} casas",
				"pathfind.done": "Concluído! As {n} casas ligadas em uma linha",
				"pathfind.stuck": "Sem casas alcançáveis — volte alguns passos ou reinicie",
				"pathfind.hint": "Comece em qualquer casa, percorra as {length} casas sem repetição; as claras são os próximos passos",
				"snake.title": "Cobrinha {size}×{size}",
				"snake.over": "Fim de jogo! Pontos {score}",
				"breakout.title": "Breakout",
				"breakout.livesLabel": "Vidas",
				"breakout.over": "Fim de jogo! {score} pontos",
				"breakout.won": "Ganhou! {score} pontos",
				"breakout.hint": "Mouse controla a raquete · ou ← →",
				"pong.title": "Pong",
				"arcade.best": "Recorde",
				"pong.done": "Manteve a bola viva {score} vezes",
				"flappy.title": "Flappy",
				"flappy.hint": "Clique no canvas ou Espaço para voar",
				"dodge.title": "Desviar {size}×{size}",
				"dodge.over": "Pontos {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Clique ou Espaço para pular",
				"asteroids.title": "Asteroides",
				"asteroids.timeLabel": "Tempo",
				"asteroids.survived": "{time}s sobreviveu",
				"asteroids.hint": "↑ empurra · ← → direciona · Espaço começa",
				"maze.title": "Labirinto {size}×{size}",
				"maze.done": "Saiu! {n} passos",
				"colorseq.title": "Sequência de cores · {length}",
				"colorseq.memorize": "Decore…",
				"colorseq.input": "Digite {n}/{total}",
				"colorseq.failed": "Falhou",
				"colorseq.wrong": "Errou!",
				"colorseq.passed": "Passou!",
				"catch.title": "Pegar",
				"catch.timeUp": "Tempo esgotado! {score} pontos",
				"arcade.crashed": "Craque! {score} pontos"
			},
			ko: {
				"menu.title": "🎮 놀이 게임",
				"menu.dismiss": "닫기",
				"menu.back": "메뉴",
				"menu.expandAll": "모두 펼치기",
				"menu.collapseAll": "모두 접기",
				"menu.empty": "사용 가능한 게임이 없습니다",
				"wordle.won": "맞혔어요!",
				"wordle.answer": "정답: {answer}",
				"match3.title": "매치 3",
				"match3.hint": "인접한 타일 두 개를 바꿔 · 3개 이상 같은 색 제거",
				"webframe.openExternal": "새 탭에서 열기",
				"webframe.sectionTitle": "사용자 지정 웹페이지",
				"webframe.namePlaceholder": "이름 (예: 2048)",
				"webframe.urlPlaceholder": "URL (예: play2048.co)",
				"webframe.add": "추가",
				"webframe.deleteAria": "{name} 삭제",
				"common.close": "닫기",
				"common.replay": "다시 하기",
				"common.start": "시작",
				"common.reset": "초기화",
				"common.submit": "제출",
				"common.giveUp": "포기",
				"common.clear": "지우기",
				"common.nextQuestion": "다음 문제",
				"common.viewResult": "결과 보기",
				"common.pause": "일시정지",
				"common.undo": "실행 취소",
				"common.new": "새 게임",
				"common.guess": "추측",
				"common.roll": "던지기",
				"common.done": "완료",
				"common.score": "점수",
				"common.moves": "이동 수",
				"common.remaining": "남음",
				"common.hits": "적중",
				"common.current": "현재",
				"common.best": "최고",
				"common.total": "누적",
				"common.balance": "잔액",
				"common.you": "당신",
				"common.dealer": "딜러",
				"common.draw": "무승부",
				"common.target": "목표",
				"common.broke": "파산!",
				"common.doneElapsed": "완료! {s}초",
				"common.doneMoves": "완료! {n}회 이동",
				"common.complete": "완료!",
				"common.revealAnswer": "정답은 {answer}",
				"common.yourAnswer": "당신의 답",
				"common.nextOne": "다음",
				"common.correctLabel": "정답",
				"clicker.title": "{target}번 클릭",
				"clicker.click": "클릭하세요!",
				"reaction.title": "반응 속도",
				"reaction.round": "{round}/{total} 라운드 · 클릭하여 시작",
				"reaction.waiting": "초록불 기다리는 중…",
				"reaction.go": "지금!",
				"reaction.tooEarly": "너무 빨라요! 클릭하여 다시",
				"reaction.avg": "평균 {avg}ms",
				"reaction.roundsList": "각 라운드: ",
				"reaction.hint": "초록이 되자마자 클릭; 빨간 불에 클릭은 반칙",
				"aim.title": "표적 {target}개 조준",
				"whack.title": "두더지 잡기",
				"whack.timeUp": "시간 종료! 점수 {score}",
				"bubble.title": "뽁뽁이 {size}×{size}",
				"bubble.popped": "터짐",
				"bubble.allDone": "다 터뜨림! 통쾌~",
				"etch.title": "그림판 {size}×{size}",
				"pixel.title": "픽셀아트 {size}×{size}",
				"numguess.title": "숫자 맞히기 {min}-{max}",
				"numguess.enterNumber": "숫자를 입력하세요",
				"numguess.range": "범위 {min}-{max}",
				"numguess.tooSmall": "{g} 너무 작아요",
				"numguess.tooBig": "{g} 너무 커요",
				"numguess.won": "정답! 답은 {answer}입니다 ({n}회)",
				"numguess.guessed": "추측 횟수",
				"math.opAdd": "덧셈",
				"math.opSub": "뺄셈",
				"math.opMul": "곱셈",
				"math.opDiv": "나눗셈",
				"math.title": "{op} 퀴즈",
				"math.result": "{total}문제 중 {correct}문제 정답",
				"math.progress": "{n}/{total} 문제",
				"trivia.history": "역사",
				"trivia.science": "과학",
				"trivia.geography": "지리",
				"trivia.sports": "스포츠",
				"trivia.movies": "영화",
				"trivia.literature": "문학",
				"trivia.codebase": "코드베이스",
				"trivia.title": "{cat} 퀴즈",
				"trivia.result": "{total}문제 완료, {score}문제 정답",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "행맨",
				"hangman.won": "맞혔어요!",
				"scramble.title": "철자 섞기",
				"scramble.correct": "정답! {answer}",
				"typing.title": "타이핑 테스트",
				"typing.done": "완료! 평균 {avg} WPM",
				"typing.segments": "구간: ",
				"typing.progress": "{n}/{total} 구간",
				"typing.hint": "위의 텍스트를 입력하세요 (대소문자 구분)",
				"stroop.red": "빨강",
				"stroop.green": "초록",
				"stroop.blue": "파랑",
				"stroop.yellow": "노랑",
				"stroop.purple": "보라",
				"stroop.orange": "주황",
				"stroop.titleWord": "스트루프: 글자 읽기",
				"stroop.titleColor": "스트루프: 색 말하기",
				"stroop.progress": "{n}/{total} 라운드",
				"stroop.result": "{score}/{total} 라운드 정답",
				"stroop.hintWord": "글자의 뜻을 클릭",
				"stroop.hintColor": "글자가 표시된 색을 클릭",
				"riddle.title": "수수께끼",
				"riddle.result": "{score}문제 정답",
				"riddle.progress": "{n}번",
				"riddle.revealed": "정답: {a}",
				"coin.title": "동전 연속 {target}",
				"coin.heads": "앞면",
				"coin.tails": "뒷면",
				"coin.won": "{target}연승 달성!",
				"coin.hint": "맞히면 연승 유지, 틀리면 초기화",
				"dice.title": "주사위 {count}개 · {target}점",
				"dice.rollsLabel": "던진 횟수",
				"dice.won": "{target}점 달성!",
				"spinner.title": "룰렛 · {segments}칸",
				"spinner.hit": "적중! {n}",
				"spinner.landed": "{landed}에 정지, 목표 {target}",
				"spinner.spinning": "회전 중…",
				"spinner.spin": "돌리기",
				"colorpick.title": "색 맞추기",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} 라운드",
				"colorpick.word": "색",
				"colorpick.hint": "글자의 색과 같은 색을 클릭",
				"slots.title": "슬롯",
				"slots.triple": "트리플! +{win}",
				"slots.smallWin": "소액 당첨 +{win}",
				"slots.again": "한 번 더",
				"slots.spinOne": "1 베팅하고 회전",
				"blackjack.title": "블랙잭",
				"blackjack.dealerScore": "딜러 ({score})",
				"blackjack.playerScore": "당신 ({score})",
				"blackjack.bust": "버스트",
				"blackjack.win": "승리 +{n}",
				"blackjack.push": "무승부 +{n}",
				"blackjack.dealerWins": "딜러 승",
				"blackjack.betStart": "1 베팅하고 시작",
				"blackjack.hit": "히트",
				"blackjack.stand": "스탠드",
				"highlow.title": "높음/낮음",
				"highlow.streak": "연승",
				"highlow.correct": "정답! 연승 {n}",
				"highlow.wrong": "오답",
				"highlow.betDraw": "1 베팅하고 뽑기",
				"highlow.higher": "더 높음 ↑",
				"highlow.lower": "더 낮음 ↓",
				"war.title": "전쟁 · {rounds} 라운드",
				"war.dealer": "상대",
				"war.progress": "{n}/{total}",
				"war.won": "당신의 승리!",
				"war.drawCard": "카드 뽑기",
				"catclick.total": "총합",
				"catclick.perClick": "클릭당",
				"catclick.upgrade": "업그레이드 (비용 {cost})",
				"catclick.hint": "{emoji} 를 클릭해 누적; 업그레이드로 1회당 생산량 증가",
				"ttt.title": "{size}×{size} 틱택토",
				"ttt.turn": "{turn} 차례",
				"ttt.winner": "{winner} 승리",
				"ttt.hintAi": "AI 대전 (랜덤)",
				"ttt.hintPvp": "2인 대전",
				"ttt.winLen": "{n}연속",
				"memory.title": "기억력 게임 · {pairs}쌍",
				"memory.matchedLabel": "매칭됨",
				"memory.done": "{n}회 이동으로 완료!",
				"simon.title": "사이먼",
				"simon.roundsLabel": "라운드",
				"simon.won": "{n} 라운드 전부 통과!",
				"simon.lost": "{n} 라운드에서 실패",
				"simon.memorize": "순서를 기억하세요…",
				"simon.tap": "순서대로 탭",
				"lights.title": "라이트 아웃 {size}×{size}",
				"slide.title": "15퍼즐 {size}×{size}",
				"peg.title": "페그 솔리테어 {size}×{size}",
				"peg.perfect": "완벽! 하나만 남음",
				"peg.hint": "페그를 선택해 인접한 페그를 넘어 빈 구멍으로 이동",
				"mastermind.title": "마스터마인드 · {length}칸 {colors}색",
				"mastermind.hintRow": "검정 {black} · 흰색 {white}",
				"mastermind.clickColor": "클릭으로 색 변경",
				"mastermind.won": "{n}회 만에 해독!",
				"mastermind.lost": "실패! 정답은 {answer}",
				"mastermind.legend": "검정=색·위치 모두 정답 · 흰색=색만 정답, 위치 오류",
				"twentyfour.title": "24 게임",
				"twentyfour.result": "{correct}/{total} 라운드 정답",
				"twentyfour.progress": "24 게임 {n}/{total}",
				"twentyfour.correct": "정답!",
				"twentyfour.placeholder": "예: (3+3)*8/2",
				"water.title": "물 붓기 · 목표 {target}L",
				"water.fill": "가득 채우기",
				"water.empty": "비우기",
				"water.selected": "선택 용기 {sel} ({cap}L)",
				"water.infeasible": "이 구성으로는 목표를 잴 수 없습니다. 다른 퍼즐을 선택하세요",
				"water.hint": "원본 용기 → 대상 용기 순으로 선택해 붓기; 선택한 용기에 채우기/비우기",
				"hanoi.title": "하노이 탑 · {disks}개",
				"hanoi.optimal": "최소 이동",
				"hanoi.done": "{n}회 이동 완료 (최소 {min})",
				"connect4.title": "포커스x4 {cols}×{rows}",
				"connect4.red": "빨강",
				"connect4.yellow": "노랑",
				"connect4.turn": "{color} 차례",
				"connect4.winner": "{color} 승리",
				"knight.title": "나이트 투어 {size}×{size}",
				"knight.visited": "방문",
				"knight.done": "투어 완료!",
				"knight.hint": "시작 칸을 클릭 → L자로 모든 칸 순회",
				"mines.title": "지뢰 찾기 · {mines}개 지뢰",
				"mines.flagsLabel": "깃발",
				"mines.won": "청소!",
				"mines.lost": "폭발!",
				"mines.hint": "좌클릭 열기 · 우클릭 깃발",
				"sudoku.title": "스도쿠 {size}×{size}",
				"sudoku.erase": "지우기",
				"nonogram.title": "노노그램 {size}×{size}",
				"nonogram.hint": "클릭 순환: 비움 → 채움 → 표시",
				"game2048.title": "2048 · {target} 도달",
				"game2048.won": "{target} 도달!",
				"game2048.over": "움직일 수 없음",
				"nqueens.title": "{size}퀸",
				"nqueens.placed": "배치됨",
				"nqueens.hint": "서로 공격하지 않는 퀸 {n}개 배치",
				"pathfind.title": "한 줄 그리기 · {length}칸",
				"pathfind.done": "완료! {n}칸 모두 한 줄로 연결",
				"pathfind.stuck": "이동할 칸이 없습니다 — 몇 칸 되돌리거나 초기화",
				"pathfind.hint": "아무 칸에서 시작해 {length}칸을 인접·중복 없이 연결; 밝은 칸이 다음 이동",
				"snake.title": "스네이크 {size}×{size}",
				"snake.over": "게임 오버! 점수 {score}",
				"breakout.title": "벽돌 깨기",
				"breakout.livesLabel": "목숨",
				"breakout.over": "게임 오버! {score}점",
				"breakout.won": "클리어! {score}점",
				"breakout.hint": "마우스로 패들 조작 · ← → 도 가능",
				"pong.title": "퐁",
				"arcade.best": "최고",
				"pong.done": "공을 {score}번 살렸습니다",
				"flappy.title": "플래피",
				"flappy.hint": "캔버스 클릭 또는 스페이스로 비행",
				"dodge.title": "피하기 {size}×{size}",
				"dodge.over": "점수 {score}",
				"dino.title": "디노 런",
				"dino.hint": "클릭 또는 스페이스로 점프",
				"asteroids.title": "아스테로이드",
				"asteroids.timeLabel": "시간",
				"asteroids.survived": "{time}초 생존",
				"asteroids.hint": "↑ 추진 · ← → 조향 · 스페이스 시작",
				"maze.title": "미로 {size}×{size}",
				"maze.done": "탈출! {n}걸음",
				"colorseq.title": "색 시퀀스 · {length}",
				"colorseq.memorize": "기억하세요…",
				"colorseq.input": "{n}/{total} 입력",
				"colorseq.failed": "실패",
				"colorseq.wrong": "틀렸어요!",
				"colorseq.passed": "통과!",
				"catch.title": "받기",
				"catch.timeUp": "시간 종료! {score}점",
				"arcade.crashed": "추락! {score}점"
			},
			ar: {
				"menu.title": "🎮 ألعاب ممتعة",
				"menu.dismiss": "إغلاق",
				"menu.back": "القائمة",
				"menu.expandAll": "توسيع الكل",
				"menu.collapseAll": "طي الكل",
				"menu.empty": "لا توجد ألعاب متاحة",
				"wordle.won": "أصبت!",
				"wordle.answer": "الإجابة: {answer}",
				"match3.title": "مطابقة 3",
				"match3.hint": "بدّل بلاطتين متجاورتين · اصطف 3 أو أكثر لإزالتها",
				"webframe.openExternal": "فتح في تبويب جديد",
				"webframe.sectionTitle": "صفحات ويب مخصصة",
				"webframe.namePlaceholder": "الاسم (مثل: 2048)",
				"webframe.urlPlaceholder": "الرابط (مثل: play2048.co)",
				"webframe.add": "إضافة",
				"webframe.deleteAria": "حذف {name}",
				"common.close": "إغلاق",
				"common.replay": "إعادة اللعب",
				"common.start": "ابدأ",
				"common.reset": "إعادة تعيين",
				"common.submit": "إرسال",
				"common.giveUp": "استسلام",
				"common.clear": "مسح",
				"common.nextQuestion": "السؤال التالي",
				"common.viewResult": "عرض النتيجة",
				"common.pause": "إيقاف مؤقت",
				"common.undo": "تراجع",
				"common.new": "جولة جديدة",
				"common.guess": "خمّن",
				"common.roll": "رمي",
				"common.done": "اكتمل",
				"common.score": "النقاط",
				"common.moves": "الحركات",
				"common.remaining": "المتبقي",
				"common.hits": "إصابات",
				"common.current": "الحالي",
				"common.best": "الأفضل",
				"common.total": "الإجمالي",
				"common.balance": "الرصيد",
				"common.you": "أنت",
				"common.dealer": "الموزّع",
				"common.draw": "تعادل",
				"common.target": "الهدف",
				"common.broke": "إفلاس!",
				"common.doneElapsed": "اكتمل! استغرق {s}ث",
				"common.doneMoves": "اكتمل! {n} حركة",
				"common.complete": "أنجزت!",
				"common.revealAnswer": "الإجابة هي {answer}",
				"common.yourAnswer": "إجابتك",
				"common.nextOne": "التالي",
				"common.correctLabel": "صحيح",
				"clicker.title": "انقر {target} مرة",
				"clicker.click": "انقرني!",
				"reaction.title": "سرعة الاستجابة",
				"reaction.round": "الجولة {round}/{total} · انقر للبدء",
				"reaction.waiting": "انتظر الأخضر…",
				"reaction.go": "الآن!",
				"reaction.tooEarly": "مبكر جداً! انقر للمحاولة مجدداً",
				"reaction.avg": "المتوسط {avg}ملي ث",
				"reaction.roundsList": "الجولات: ",
				"reaction.hint": "انقر لحظة تحوله للأخضر؛ النقر أثناء الأحمر مخالفة",
				"aim.title": "صوّب نحو {target} هدف",
				"whack.title": "اضرب الخلد",
				"whack.timeUp": "انتهى الوقت! النقاط {score}",
				"bubble.title": "فقاعات {size}×{size}",
				"bubble.popped": "منفجرة",
				"bubble.allDone": "انفجرت كلها! مُرضٍ~",
				"etch.title": "لوحة رسم {size}×{size}",
				"pixel.title": "بكسل آرت {size}×{size}",
				"numguess.title": "خمّن الرقم {min}-{max}",
				"numguess.enterNumber": "أدخل رقماً",
				"numguess.range": "النطاق {min}-{max}",
				"numguess.tooSmall": "{g} صغير جداً",
				"numguess.tooBig": "{g} كبير جداً",
				"numguess.won": "أصبت! الإجابة {answer} ({n} محاولة)",
				"numguess.guessed": "التخمينات",
				"math.opAdd": "الجمع",
				"math.opSub": "الطرح",
				"math.opMul": "الضرب",
				"math.opDiv": "القسمة",
				"math.title": "اختبار {op}",
				"math.result": "{correct} من {total} صحيحة",
				"math.progress": "السؤال {n}/{total}",
				"trivia.history": "تاريخ",
				"trivia.science": "علوم",
				"trivia.geography": "جغرافيا",
				"trivia.sports": "رياضة",
				"trivia.movies": "أفلام",
				"trivia.literature": "أدب",
				"trivia.codebase": "قاعدة الكود",
				"trivia.title": "اختبار {cat}",
				"trivia.result": "{total} سؤالاً، {score} صحيحة",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "لعبة الرجل المشنوق",
				"hangman.won": "أصبت!",
				"scramble.title": "تشفير الكلمة",
				"scramble.correct": "صحيح! {answer}",
				"typing.title": "اختبار الكتابة",
				"typing.done": "اكتمل! المتوسط {avg} ك.ب.د",
				"typing.segments": "المقاطع: ",
				"typing.progress": "المقطع {n}/{total}",
				"typing.hint": "اكتب النص أعلاه (مع مراعاة الأحرف)",
				"stroop.red": "أحمر",
				"stroop.green": "أخضر",
				"stroop.blue": "أزرق",
				"stroop.yellow": "أصفر",
				"stroop.purple": "بنفسجي",
				"stroop.orange": "برتقالي",
				"stroop.titleWord": "ستروب: اقرأ الكلمة",
				"stroop.titleColor": "ستروب: قل اللون",
				"stroop.progress": "الجولة {n}/{total}",
				"stroop.result": "{score}/{total} جولة",
				"stroop.hintWord": "انقر على معنى الكلمة",
				"stroop.hintColor": "انقر على اللون المعروض للكلمة",
				"riddle.title": "ألغاز",
				"riddle.result": "{score} صحيحة",
				"riddle.progress": "رقم {n}",
				"riddle.revealed": "الإجابة: {a}",
				"coin.title": "سلسلة عملة {target}",
				"coin.heads": "وجه",
				"coin.tails": "خطأ",
				"coin.won": "حقق {target} متتالية!",
				"coin.hint": "التخمين الصحيح يطيل السلسلة؛ الخطأ يصفّرها",
				"dice.title": "{count} نرد · {target} نقاط",
				"dice.rollsLabel": "الرميات",
				"dice.won": "بلغت {target} نقطة!",
				"spinner.title": "عجلة · {segments} قطاعات",
				"spinner.hit": "إصابة! {n}",
				"spinner.landed": "استقر على {landed}؛ الهدف {target}",
				"spinner.spinning": "يدور…",
				"spinner.spin": "أدر",
				"colorpick.title": "تطابق الألوان",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} جولة",
				"colorpick.word": "لون",
				"colorpick.hint": "انقر على اللون المطابق للون الكلمة",
				"slots.title": "سلوتس",
				"slots.triple": "ثلاثي! +{win}",
				"slots.smallWin": "ربح صغير +{win}",
				"slots.again": "حاول مجدداً",
				"slots.spinOne": "اراهن 1 وأدر",
				"blackjack.title": "بلاك جاك",
				"blackjack.dealerScore": "الموزّع ({score})",
				"blackjack.playerScore": "أنت ({score})",
				"blackjack.bust": "تجاوز",
				"blackjack.win": "فزت +{n}",
				"blackjack.push": "تعادل +{n}",
				"blackjack.dealerWins": "الموزّع يفوز",
				"blackjack.betStart": "اراهن 1 ووزّع",
				"blackjack.hit": "بطاقة",
				"blackjack.stand": "توقف",
				"highlow.title": "أعلى أو أدنى",
				"highlow.streak": "السلسلة",
				"highlow.correct": "صحيح! السلسلة {n}",
				"highlow.wrong": "خطأ",
				"highlow.betDraw": "اراهن 1 واسحب",
				"highlow.higher": "أعلى ↑",
				"highlow.lower": "أدنى ↓",
				"war.title": "حرب · {rounds} جولة",
				"war.dealer": "الخصم",
				"war.progress": "{n}/{total}",
				"war.won": "فزت!",
				"war.drawCard": "اسحب بطاقة",
				"catclick.total": "الإجمالي",
				"catclick.perClick": "لكل نقرة",
				"catclick.upgrade": "ترقية (تكلف {cost})",
				"catclick.hint": "انقر {emoji} للتجميع؛ الترقية تزيد الإنتاج لكل نقرة",
				"ttt.title": "إكس-أو {size}×{size}",
				"ttt.turn": "دور {turn}",
				"ttt.winner": "{winner} يفوز",
				"ttt.hintAi": "ضد الذكاء الاصطناعي (عشوائي)",
				"ttt.hintPvp": "لاعبان",
				"ttt.winLen": "{n} متتالية",
				"memory.title": "ذاكرة · {pairs} أزواج",
				"memory.matchedLabel": "مطابق",
				"memory.done": "أنجزت في {n} حركة",
				"simon.title": "سايمون",
				"simon.roundsLabel": "الجولات",
				"simon.won": "اجتزت كل الجولات الـ{n}!",
				"simon.lost": "فشل في الجولة {n}",
				"simon.memorize": "احفظ التسلسل…",
				"simon.tap": "انقر بالترتيب",
				"lights.title": "إطفاء الأنوار {size}×{size}",
				"slide.title": "لغز 15 {size}×{size}",
				"peg.title": "بيج سوليتير {size}×{size}",
				"peg.perfect": "مثالي! بقي واحد",
				"peg.hint": "اختر بيجاً واقفز فوق بيج مجاور إلى حفرة فارغة",
				"mastermind.title": "ماسترمايند · {length} خانات، {colors} ألوان",
				"mastermind.hintRow": "أسود {black} · أبيض {white}",
				"mastermind.clickColor": "انقر لتغيير اللون",
				"mastermind.won": "فككت في {n} محاولة!",
				"mastermind.lost": "فشل! الإجابة {answer}",
				"mastermind.legend": "أسود=لون وموقع صحيح · أبيض=لون صحيح وموقع خاطئ",
				"twentyfour.title": "لعبة 24",
				"twentyfour.result": "{correct}/{total} جولة",
				"twentyfour.progress": "24 {n}/{total}",
				"twentyfour.correct": "صحيح!",
				"twentyfour.placeholder": "مثل: (3+3)*8/2",
				"water.title": "سكب · الهدف {target}ل",
				"water.fill": "املأ",
				"water.empty": "أفرغ",
				"water.selected": "الوعاء المحدد {sel} ({cap}ل)",
				"water.infeasible": "هذا التكوين لا يمكنه قياس الهدف؛ اختر لغزاً آخر",
				"water.hint": "اختر وعاء المصدر ثم الوعاء الهدف للسكب؛ أو املأ/أفرغ الوعاء المحدد",
				"hanoi.title": "برج هانوي · {disks} أقراص",
				"hanoi.optimal": "الأمثل",
				"hanoi.done": "أنجزت في {n} حركة (الأمثل {min})",
				"connect4.title": "أربعة في صف {cols}×{rows}",
				"connect4.red": "أحمر",
				"connect4.yellow": "أصفر",
				"connect4.turn": "دور {color}",
				"connect4.winner": "{color} يفوز",
				"knight.title": "جولة الفارس {size}×{size}",
				"knight.visited": "تمت زيارتها",
				"knight.done": "اكتملت الجولة!",
				"knight.hint": "انقر خانة البداية ثم تجول كل الخانات بحركة L",
				"mines.title": "ألغام · {mines} لغماً",
				"mines.flagsLabel": "أعلام",
				"mines.won": "نظفت!",
				"mines.lost": "انفجار!",
				"mines.hint": "النقر الأيسر اكتشاف · النقر الأيمن علم",
				"sudoku.title": "سودوكو {size}×{size}",
				"sudoku.erase": "مسح",
				"nonogram.title": "نونوغرام {size}×{size}",
				"nonogram.hint": "انقر للتنقل: فارغ → معبأ → معلّم",
				"game2048.title": "2048 · بلغ {target}",
				"game2048.won": "بلغت {target}!",
				"game2048.over": "لا توجد حركات",
				"nqueens.title": "{size} ملكات",
				"nqueens.placed": "مُوضعات",
				"nqueens.hint": "ضع {n} ملكات لا يهاجمن بعضهن",
				"pathfind.title": "مسار بضربة واحدة · {length} خانة",
				"pathfind.done": "اكتمل! كل الـ{n} خانات في خط واحد",
				"pathfind.stuck": "لا توجد خانات متاحة — تراجع بضع خطوات أو أعد التعيين",
				"pathfind.hint": "ابدأ من أي خانة وتجول الـ{length} خانة دون تكرار؛ الخانات المضيئة هي الحركات التالية",
				"snake.title": "الثعبان {size}×{size}",
				"snake.over": "انتهت اللعبة! النقاط {score}",
				"breakout.title": "الكسارة",
				"breakout.livesLabel": "أرواح",
				"breakout.over": "انتهت اللعبة! {score} نقاط",
				"breakout.won": "واضح! {score} نقاط",
				"breakout.hint": "الماوس يتحكم بالمجداف · أو ← →",
				"pong.title": "بونغ",
				"arcade.best": "الأفضل",
				"pong.done": "أبقيت الكرة حية {score} مرة",
				"flappy.title": "فلابي",
				"flappy.hint": "انقر على اللوحة أو المسافة للطيران",
				"dodge.title": "تفادِ {size}×{size}",
				"dodge.over": "النقاط {score}",
				"dino.title": "دينو ران",
				"dino.hint": "انقر أو المسافة للقفز",
				"asteroids.title": "كويكبات",
				"asteroids.timeLabel": "الوقت",
				"asteroids.survived": "نجا {time} ث",
				"asteroids.hint": "↑ دفع · ← → توجيه · المسافة للبدء",
				"maze.title": "متاهة {size}×{size}",
				"maze.done": "خرجت! {n} خطوة",
				"colorseq.title": "تسلسل ألوان · {length}",
				"colorseq.memorize": "احفظ…",
				"colorseq.input": "أدخل {n}/{total}",
				"colorseq.failed": "فشل",
				"colorseq.wrong": "خطأ!",
				"colorseq.passed": "نجحت!",
				"catch.title": "التقاط",
				"catch.timeUp": "انتهى الوقت! {score} نقاط",
				"arcade.crashed": "تحطم! {score} نقاط"
			},
			hi: {
				"menu.title": "🎮 मनोरंजक खेल",
				"menu.dismiss": "बंद करें",
				"menu.back": "मेनू",
				"menu.expandAll": "सभी विस्तृत करें",
				"menu.collapseAll": "सभी समेटें",
				"menu.empty": "कोई गेम उपलब्ध नहीं है",
				"wordle.won": "सही जवाब!",
				"wordle.answer": "उत्तर: {answer}",
				"match3.title": "मैच-3",
				"match3.hint": "दो आसन्न टाइलें बदलें · 3 या अधिक एक पंक्ति में हटाएँ",
				"webframe.openExternal": "नए टैब में खोलें",
				"webframe.sectionTitle": "कस्टम वेबपेज",
				"webframe.namePlaceholder": "नाम (जैसे: 2048)",
				"webframe.urlPlaceholder": "URL (जैसे: play2048.co)",
				"webframe.add": "जोड़ें",
				"webframe.deleteAria": "{name} हटाएँ",
				"common.close": "बंद करें",
				"common.replay": "फिर से खेलें",
				"common.start": "शुरू",
				"common.reset": "रीसेट",
				"common.submit": "जमा करें",
				"common.giveUp": "हार मानें",
				"common.clear": "साफ़ करें",
				"common.nextQuestion": "अगला प्रश्न",
				"common.viewResult": "परिणाम देखें",
				"common.pause": "विराम",
				"common.undo": "पूर्ववत",
				"common.new": "नया दौर",
				"common.guess": "अनुमान",
				"common.roll": "फेंकें",
				"common.done": "पूर्ण",
				"common.score": "स्कोर",
				"common.moves": "चालें",
				"common.remaining": "शेष",
				"common.hits": "हिट",
				"common.current": "वर्तमान",
				"common.best": "सर्वश्रेष्ठ",
				"common.total": "कुल",
				"common.balance": "शेष राशि",
				"common.you": "आप",
				"common.dealer": "डीलर",
				"common.draw": "ड्रॉ",
				"common.target": "लक्ष्य",
				"common.broke": "दिवालिया!",
				"common.doneElapsed": "पूर्ण! {s} सेकंड लगे",
				"common.doneMoves": "पूर्ण! {n} चालें",
				"common.complete": "पूरा हुआ!",
				"common.revealAnswer": "उत्तर है {answer}",
				"common.yourAnswer": "आपका उत्तर",
				"common.nextOne": "अगला",
				"common.correctLabel": "सही",
				"clicker.title": "{target} बार क्लिक करें",
				"clicker.click": "मुझे क्लिक करें!",
				"reaction.title": "प्रतिक्रिया",
				"reaction.round": "राउंड {round}/{total} · शुरू करने के लिए क्लिक करें",
				"reaction.waiting": "हरे पर प्रतीक्षा करें…",
				"reaction.go": "अब!",
				"reaction.tooEarly": "बहुत जल्दी! फिर कोशिश करने के लिए क्लिक करें",
				"reaction.avg": "औसत {avg}ms",
				"reaction.roundsList": "राउंड: ",
				"reaction.hint": "हरा होते ही क्लिक करें; लाल होने पर क्लिक अपराध है",
				"aim.title": "{target} लक्ष्यों पर निशाना",
				"whack.title": "मोल पीटना",
				"whack.timeUp": "समय समाप्त! स्कोर {score}",
				"bubble.title": "बबल रैप {size}×{size}",
				"bubble.popped": "फोड़ा गया",
				"bubble.allDone": "सब फोड़ दिया! संतोषजनक~",
				"etch.title": "स्केच {size}×{size}",
				"pixel.title": "पिक्सेल आर्ट {size}×{size}",
				"numguess.title": "संख्या अनुमान {min}-{max}",
				"numguess.enterNumber": "कोई संख्या दर्ज करें",
				"numguess.range": "सीमा {min}-{max}",
				"numguess.tooSmall": "{g} बहुत छोटा है",
				"numguess.tooBig": "{g} बहुत बड़ा है",
				"numguess.won": "सही! उत्तर है {answer} ({n} प्रयास)",
				"numguess.guessed": "अनुमान",
				"math.opAdd": "जोड़",
				"math.opSub": "घटाव",
				"math.opMul": "गुणा",
				"math.opDiv": "भाग",
				"math.title": "{op} क्विज़",
				"math.result": "{total} में से {correct} सही",
				"math.progress": "प्रश्न {n}/{total}",
				"trivia.history": "इतिहास",
				"trivia.science": "विज्ञान",
				"trivia.geography": "भूगोल",
				"trivia.sports": "खेल",
				"trivia.movies": "फ़िल्में",
				"trivia.literature": "साहित्य",
				"trivia.codebase": "कोडबेस",
				"trivia.title": "{cat} क्विज़",
				"trivia.result": "{total} प्रश्न, {score} सही",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "हैंगमैन",
				"hangman.won": "सही जवाब!",
				"scramble.title": "शब्द उलट-पुलट",
				"scramble.correct": "सही! {answer}",
				"typing.title": "टाइपिंग परीक्षण",
				"typing.done": "पूर्ण! औसत {avg} WPM",
				"typing.segments": "खंड: ",
				"typing.progress": "खंड {n}/{total}",
				"typing.hint": "ऊपर का पाठ टाइप करें (बड़े/छोटे अक्षर)",
				"stroop.red": "लाल",
				"stroop.green": "हरा",
				"stroop.blue": "नीला",
				"stroop.yellow": "पीला",
				"stroop.purple": "बैंगनी",
				"stroop.orange": "नारंगी",
				"stroop.titleWord": "स्ट्रूप: शब्द पढ़ें",
				"stroop.titleColor": "स्ट्रूप: रंग बोलें",
				"stroop.progress": "राउंड {n}/{total}",
				"stroop.result": "{score}/{total} राउंड",
				"stroop.hintWord": "शब्द का अर्थ क्लिक करें",
				"stroop.hintColor": "शब्द का प्रदर्शित रंग क्लिक करें",
				"riddle.title": "पहेलियाँ",
				"riddle.result": "{score} सही",
				"riddle.progress": "क्रम {n}",
				"riddle.revealed": "उत्तर: {a}",
				"coin.title": "सिक्का स्ट्रीक {target}",
				"coin.heads": "चित्र",
				"coin.tails": "पट",
				"coin.won": "{target} लगातार मिल गया!",
				"coin.hint": "सही अनुमान स्ट्रीक बढ़ाता है; गलत शून्य करता है",
				"dice.title": "{count} पासा · {target} अंक",
				"dice.rollsLabel": "फेंक",
				"dice.won": "{target} अंक मिले!",
				"spinner.title": "चक्कर · {segments} खंड",
				"spinner.hit": "हिट! {n}",
				"spinner.landed": "{landed} पर रुका; लक्ष्य {target}",
				"spinner.spinning": "घूम रहा है…",
				"spinner.spin": "घुमाएँ",
				"colorpick.title": "रंग मिलान",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} राउंड",
				"colorpick.word": "रंग",
				"colorpick.hint": "शब्द रंग से मेल खाता स्वैच टैप करें",
				"slots.title": "स्लॉट",
				"slots.triple": "ट्रिपल! +{win}",
				"slots.smallWin": "छोटी जीत +{win}",
				"slots.again": "फिर कोशिश करें",
				"slots.spinOne": "1 दाँव और घुमाएँ",
				"blackjack.title": "ब्लैकजैक",
				"blackjack.dealerScore": "डीलर ({score})",
				"blackjack.playerScore": "आप ({score})",
				"blackjack.bust": "बस्ट",
				"blackjack.win": "आप जीते +{n}",
				"blackjack.push": "ड्रॉ +{n}",
				"blackjack.dealerWins": "डीलर जीता",
				"blackjack.betStart": "1 दाँव और बाँटें",
				"blackjack.hit": "हिट",
				"blackjack.stand": "स्टैंड",
				"highlow.title": "ऊँचा या नीचा",
				"highlow.streak": "स्ट्रीक",
				"highlow.correct": "सही! स्ट्रीक {n}",
				"highlow.wrong": "गलत",
				"highlow.betDraw": "1 दाँव और पत्ता",
				"highlow.higher": "ऊँचा ↑",
				"highlow.lower": "नीचा ↓",
				"war.title": "युद्ध · {rounds} राउंड",
				"war.dealer": "प्रतिद्वंद्वी",
				"war.progress": "{n}/{total}",
				"war.won": "आप जीते!",
				"war.drawCard": "पत्ता खींचें",
				"catclick.total": "कुल",
				"catclick.perClick": "प्रति क्लिक",
				"catclick.upgrade": "अपग्रेड (लागत {cost})",
				"catclick.hint": "{emoji} क्लिक करके जमा करें; अपग्रेड प्रति क्लिक उपज बढ़ाता है",
				"ttt.title": "{size}×{size} टिक-टैक-टो",
				"ttt.turn": "{turn} की बारी",
				"ttt.winner": "{winner} जीता",
				"ttt.hintAi": "AI के विरुद्ध (यादृच्छिक)",
				"ttt.hintPvp": "दो खिलाड़ी",
				"ttt.winLen": "{n} लगातार",
				"memory.title": "मेमोरी · {pairs} जोड़े",
				"memory.matchedLabel": "मिले",
				"memory.done": "{n} चालों में पूरा!",
				"simon.title": "साइमन",
				"simon.roundsLabel": "राउंड",
				"simon.won": "सभी {n} राउंड पार किए!",
				"simon.lost": "राउंड {n} पर असफल",
				"simon.memorize": "क्रम याद रखें…",
				"simon.tap": "क्रम से टैप करें",
				"lights.title": "लाइट्स आउट {size}×{size}",
				"slide.title": "15 स्लाइडिंग {size}×{size}",
				"peg.title": "पेग सॉलिटेयर {size}×{size}",
				"peg.perfect": "उत्तम! एक ही बचा",
				"peg.hint": "पेग चुनें और पड़ोसी के ऊपर से खाली छेद में कूदें",
				"mastermind.title": "मास्टरमाइंड · {length} स्थान, {colors} रंग",
				"mastermind.hintRow": "काला {black} · सफ़ेद {white}",
				"mastermind.clickColor": "रंग बदलने के लिए क्लिक करें",
				"mastermind.won": "{n} प्रयासों में सुलझा!",
				"mastermind.lost": "असफल! उत्तर है {answer}",
				"mastermind.legend": "काला=रंग और स्थान सही · सफ़ेद=रंग सही, स्थान गलत",
				"twentyfour.title": "24 गेम",
				"twentyfour.result": "{correct}/{total} राउंड",
				"twentyfour.progress": "24 गेम {n}/{total}",
				"twentyfour.correct": "सही!",
				"twentyfour.placeholder": "जैसे: (3+3)*8/2",
				"water.title": "पानी भरना · लक्ष्य {target}L",
				"water.fill": "भरें",
				"water.empty": "खाली करें",
				"water.selected": "चयनित घड़ा {sel} ({cap}L)",
				"water.infeasible": "यह विन्यास लक्ष्य नहीं माप सकता; दूसरी पहेली चुनें",
				"water.hint": "स्रोत घड़ा चुनें, फिर लक्ष्य में डालें; या चयनित पर भरें/खाली करें",
				"hanoi.title": "हनोई टावर · {disks} डिस्क",
				"hanoi.optimal": "न्यूनतम",
				"hanoi.done": "{n} चालों में पूरा (न्यूनतम {min})",
				"connect4.title": "कनेक्ट 4 {cols}×{rows}",
				"connect4.red": "लाल",
				"connect4.yellow": "पीला",
				"connect4.turn": "{color} की बारी",
				"connect4.winner": "{color} जीता",
				"knight.title": "नाइट टूर {size}×{size}",
				"knight.visited": "देखा गया",
				"knight.done": "टूर पूरा!",
				"knight.hint": "शुरुआती खाना क्लिक करें, फिर L-आकार में सभी खानों पर जाएँ",
				"mines.title": "माइनस्वीपर · {mines} बारूद",
				"mines.flagsLabel": "झंडे",
				"mines.won": "साफ़!",
				"mines.lost": "बूम!",
				"mines.hint": "बायाँ क्लिक खोलें · दायाँ क्लिक झंडा",
				"sudoku.title": "सुडोकू {size}×{size}",
				"sudoku.erase": "मिटाएँ",
				"nonogram.title": "नोनोग्राम {size}×{size}",
				"nonogram.hint": "क्लिक करके बदलें: खाली → भरा → चिह्नित",
				"game2048.title": "2048 · {target} तक पहुँचें",
				"game2048.won": "{target} मिला!",
				"game2048.over": "कोई चाल नहीं",
				"nqueens.title": "{size} रानियाँ",
				"nqueens.placed": "रखी गईं",
				"nqueens.hint": "{n} रानियाँ रखें जो एक-दूसरे पर हमला न करें",
				"pathfind.title": "एक-रेखा पथ · {length} खाने",
				"pathfind.done": "पूरा! सभी {n} खाने एक रेखा में जुड़े",
				"pathfind.stuck": "कोई खाना नहीं बचा — कुछ कदम पीछे जाएँ या रीसेट करें",
				"pathfind.hint": "कहीं से शुरू करें, {length} खानों को बिना दोहराए चलें; चमकीले खाने अगली चालें हैं",
				"snake.title": "साँप {size}×{size}",
				"snake.over": "खेल समाप्त! स्कोर {score}",
				"breakout.title": "ब्रेकआउट",
				"breakout.livesLabel": "जीवन",
				"breakout.over": "खेल समाप्त! {score} अंक",
				"breakout.won": "साफ़! {score} अंक",
				"breakout.hint": "माउस से पैडल चलाएँ · या ← →",
				"pong.title": "पोंग",
				"arcade.best": "सर्वोच्च",
				"pong.done": "गेंद को {score} बार जीवित रखा",
				"flappy.title": "फ्लैपी",
				"flappy.hint": "कैनवास क्लिक या स्पेस से उड़ें",
				"dodge.title": "बचें {size}×{size}",
				"dodge.over": "स्कोर {score}",
				"dino.title": "डाइनो रन",
				"dino.hint": "क्लिक या स्पेस से कूदें",
				"asteroids.title": "क्षुद्रग्रह",
				"asteroids.timeLabel": "समय",
				"asteroids.survived": "{time} सेकंड जीवित",
				"asteroids.hint": "↑ प्रणोदन · ← → मोड़ना · स्पेस से शुरू",
				"maze.title": "भूलभुलैया {size}×{size}",
				"maze.done": "बाहर! {n} कदम",
				"colorseq.title": "रंग अनुक्रम · {length}",
				"colorseq.memorize": "याद करें…",
				"colorseq.input": "{n}/{total} दर्ज करें",
				"colorseq.failed": "असफल",
				"colorseq.wrong": "गलत!",
				"colorseq.passed": "पार किया!",
				"catch.title": "पकड़ें",
				"catch.timeUp": "समय समाप्त! {score} अंक",
				"arcade.crashed": "दुर्घटना! {score} अंक"
			},
			id: {
				"menu.title": "🎮 Permainan Seru",
				"menu.dismiss": "Tutup",
				"menu.back": "Menu",
				"menu.expandAll": "Bentang semua",
				"menu.collapseAll": "Ciutkan semua",
				"menu.empty": "Tidak ada game tersedia",
				"wordle.won": "Tepat!",
				"wordle.answer": "Jawaban: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Tukar dua ubin bersebelahan · samakan 3 untuk menghapus",
				"webframe.openExternal": "Buka di tab baru",
				"webframe.sectionTitle": "Halaman web kustom",
				"webframe.namePlaceholder": "Nama (mis. 2048)",
				"webframe.urlPlaceholder": "URL (mis. play2048.co)",
				"webframe.add": "Tambah",
				"webframe.deleteAria": "Hapus {name}",
				"common.close": "Tutup",
				"common.replay": "Main lagi",
				"common.start": "Mulai",
				"common.reset": "Ulangi",
				"common.submit": "Kirim",
				"common.giveUp": "Menyerah",
				"common.clear": "Bersihkan",
				"common.nextQuestion": "Soal berikutnya",
				"common.viewResult": "Lihat hasil",
				"common.pause": "Jeda",
				"common.undo": "Urungkan",
				"common.new": "Putaran baru",
				"common.guess": "Tebak",
				"common.roll": "Lempar",
				"common.done": "Selesai",
				"common.score": "Skor",
				"common.moves": "Langkah",
				"common.remaining": "Sisa",
				"common.hits": "Tertahan",
				"common.current": "Saat ini",
				"common.best": "Terbaik",
				"common.total": "Total",
				"common.balance": "Saldo",
				"common.you": "Anda",
				"common.dealer": "Bandar",
				"common.draw": "Seri",
				"common.target": "Target",
				"common.broke": "Bangkrut!",
				"common.doneElapsed": "Selesai! {s}dtk",
				"common.doneMoves": "Selesai! {n} langkah",
				"common.complete": "Berhasil!",
				"common.revealAnswer": "Jawabannya adalah {answer}",
				"common.yourAnswer": "Jawaban Anda",
				"common.nextOne": "Berikutnya",
				"common.correctLabel": "benar",
				"clicker.title": "Klik {target} kali",
				"clicker.click": "Klik saya!",
				"reaction.title": "Reaksi",
				"reaction.round": "Ron {round}/{total} · klik untuk mulai",
				"reaction.waiting": "Tunggu hijau…",
				"reaction.go": "Sekarang!",
				"reaction.tooEarly": "Terlalu cepat! Klik untuk mengulang",
				"reaction.avg": "Rata-rata {avg}ms",
				"reaction.roundsList": "Ron: ",
				"reaction.hint": "Klik begitu berubah hijau; klik saat merah adalah pelanggaran",
				"aim.title": "Arahkan {target} sasaran",
				"whack.title": "Pukul Tikus",
				"whack.timeUp": "Waktu habis! Skor {score}",
				"bubble.title": "Bubble wrap {size}×{size}",
				"bubble.popped": "Pecah",
				"bubble.allDone": "Semua pecah! Memuaskan~",
				"etch.title": "Papan gambar {size}×{size}",
				"pixel.title": "Seni piksel {size}×{size}",
				"numguess.title": "Tebak angka {min}-{max}",
				"numguess.enterNumber": "Masukkan angka",
				"numguess.range": "Rentang {min}-{max}",
				"numguess.tooSmall": "{g} terlalu kecil",
				"numguess.tooBig": "{g} terlalu besar",
				"numguess.won": "Benar! Jawabannya {answer} ({n} kali)",
				"numguess.guessed": "Tebakan",
				"math.opAdd": "Penjumlahan",
				"math.opSub": "Pengurangan",
				"math.opMul": "Perkalian",
				"math.opDiv": "Pembagian",
				"math.title": "Kuis {op}",
				"math.result": "{correct} dari {total} benar",
				"math.progress": "Soal {n}/{total}",
				"trivia.history": "Sejarah",
				"trivia.science": "Sains",
				"trivia.geography": "Geografi",
				"trivia.sports": "Olahraga",
				"trivia.movies": "Film",
				"trivia.literature": "Sastra",
				"trivia.codebase": "Basis kode",
				"trivia.title": "Kuis {cat}",
				"trivia.result": "{total} soal, {score} benar",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Hangman",
				"hangman.won": "Tepat!",
				"scramble.title": "Acak kata",
				"scramble.correct": "Benar! {answer}",
				"typing.title": "Tes mengetik",
				"typing.done": "Selesai! Rata-rata {avg} WPM",
				"typing.segments": "Segmen: ",
				"typing.progress": "Segmen {n}/{total}",
				"typing.hint": "Ketik teks di atas (perhatikan huruf besar)",
				"stroop.red": "Merah",
				"stroop.green": "Hijau",
				"stroop.blue": "Biru",
				"stroop.yellow": "Kuning",
				"stroop.purple": "Ungu",
				"stroop.orange": "Oranye",
				"stroop.titleWord": "Stroop: baca kata",
				"stroop.titleColor": "Stroop: sebut warna",
				"stroop.progress": "Ron {n}/{total}",
				"stroop.result": "{score}/{total} ron",
				"stroop.hintWord": "Klik arti kata",
				"stroop.hintColor": "Klik warna tampilan kata",
				"riddle.title": "Teka-teki",
				"riddle.result": "{score} benar",
				"riddle.progress": "No {n}",
				"riddle.revealed": "Jawaban: {a}",
				"coin.title": "Rangkaian koin {target}",
				"coin.heads": "Kepala",
				"coin.tails": "Ekor",
				"coin.won": "Meraih {target} beruntun!",
				"coin.hint": "Tebak benar melanjutkan rangkaian; salah mengulang dari nol",
				"dice.title": "{count} dadu · {target} poin",
				"dice.rollsLabel": "Lemparan",
				"dice.won": "Meraih {target} poin!",
				"spinner.title": "Roda · {segments} sektor",
				"spinner.hit": "Kena! {n}",
				"spinner.landed": "Berhenti di {landed}; target {target}",
				"spinner.spinning": "Berputar…",
				"spinner.spin": "Putar",
				"colorpick.title": "Pencocok warna",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} ron",
				"colorpick.word": "Warna",
				"colorpick.hint": "Ketuk warna yang cocok dengan warna kata",
				"slots.title": "Slot",
				"slots.triple": "Tiga serangkai! +{win}",
				"slots.smallWin": "Menang kecil +{win}",
				"slots.again": "Coba lagi",
				"slots.spinOne": "Pasang 1 & putar",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Bandar ({score})",
				"blackjack.playerScore": "Anda ({score})",
				"blackjack.bust": "Bust",
				"blackjack.win": "Anda menang +{n}",
				"blackjack.push": "Seri +{n}",
				"blackjack.dealerWins": "Bandar menang",
				"blackjack.betStart": "Pasang 1 & bagi",
				"blackjack.hit": "Ambil kartu",
				"blackjack.stand": "Stand",
				"highlow.title": "Tinggi atau Rendah",
				"highlow.streak": "Rangkaian",
				"highlow.correct": "Benar! Rangkaian {n}",
				"highlow.wrong": "Salah",
				"highlow.betDraw": "Pasang 1 & ambil",
				"highlow.higher": "Lebih tinggi ↑",
				"highlow.lower": "Lebih rendah ↓",
				"war.title": "Perang · {rounds} ron",
				"war.dealer": "Lawan",
				"war.progress": "{n}/{total}",
				"war.won": "Anda menang!",
				"war.drawCard": "Ambil kartu",
				"catclick.total": "Total",
				"catclick.perClick": "Per klik",
				"catclick.upgrade": "Tingkatkan (biaya {cost})",
				"catclick.hint": "Klik {emoji} untuk menumpuk; upgrade menaikkan hasil per klik",
				"ttt.title": "Tic-Tac-Toe {size}×{size}",
				"ttt.turn": "Giliran {turn}",
				"ttt.winner": "{winner} menang",
				"ttt.hintAi": "lawan AI (acak)",
				"ttt.hintPvp": "Dua pemain",
				"ttt.winLen": "{n} beruntun",
				"memory.title": "Memori · {pairs} pasang",
				"memory.matchedLabel": "Cocok",
				"memory.done": "Selesai dalam {n} langkah",
				"simon.title": "Simon",
				"simon.roundsLabel": "Ron",
				"simon.won": "Lolos semua {n} ron!",
				"simon.lost": "Gagal di ron {n}",
				"simon.memorize": "Ingat urutan…",
				"simon.tap": "Ketuk berurutan",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "15-puzzle {size}×{size}",
				"peg.title": "Solitaire pasak {size}×{size}",
				"peg.perfect": "Sempurna! Satu tersisa",
				"peg.hint": "Pilih pasak dan lompati pasak berdekatan ke lubang kosong",
				"mastermind.title": "Mastermind · {length} slot, {colors} warna",
				"mastermind.hintRow": "Hitam {black} · Putih {white}",
				"mastermind.clickColor": "Klik untuk ganti warna",
				"mastermind.won": "Dipecahkan dalam {n} tebakan!",
				"mastermind.lost": "Gagal! Jawabannya {answer}",
				"mastermind.legend": "Hitam=warna & posisi benar · Putih=warna benar, posisi salah",
				"twentyfour.title": "Game 24",
				"twentyfour.result": "{correct}/{total} ron",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Benar!",
				"twentyfour.placeholder": "mis. (3+3)*8/2",
				"water.title": "Tuang air · target {target}L",
				"water.fill": "Isi",
				"water.empty": "Kosongkan",
				"water.selected": "Cerek terpilih {sel} ({cap}L)",
				"water.infeasible": "Konfigurasi ini tak bisa mengukur target; pilih teka-teki lain",
				"water.hint": "Pilih cerek sumber lalu target untuk dituang; atau Isi / Kosongkan pada cerek terpilih",
				"hanoi.title": "Menara Hanoi · {disks} cakram",
				"hanoi.optimal": "Minimal",
				"hanoi.done": "Selesai dalam {n} langkah (minimal {min})",
				"connect4.title": "Connect Four {cols}×{rows}",
				"connect4.red": "Merah",
				"connect4.yellow": "Kuning",
				"connect4.turn": "Giliran {color}",
				"connect4.winner": "{color} menang",
				"knight.title": "Jelajah kuda {size}×{size}",
				"knight.visited": "Dikunjungi",
				"knight.done": "Jelajah selesai!",
				"knight.hint": "Klik kotak awal, lalu jelajahi semua kotak dengan gerakan L",
				"mines.title": "Minesweeper · {mines} ranjau",
				"mines.flagsLabel": "Bendera",
				"mines.won": "Bersih!",
				"mines.lost": "Meledak!",
				"mines.hint": "Klik kiri ungkap · klik kanan bendera",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Hapus",
				"nonogram.title": "Nonogram {size}×{size}",
				"nonogram.hint": "Klik untuk siklus: kosong → isi → tandai",
				"game2048.title": "2048 · capai {target}",
				"game2048.won": "Mencapai {target}!",
				"game2048.over": "Tidak ada langkah",
				"nqueens.title": "{size} ratu",
				"nqueens.placed": "Ditempatkan",
				"nqueens.hint": "Tempatkan {n} ratu yang tak saling menyerang",
				"pathfind.title": "Lintasan satu coretan · {length} petak",
				"pathfind.done": "Selesai! Semua {n} petak terhubung satu garis",
				"pathfind.stuck": "Tidak ada petak yang bisa dijangkau — mundur beberapa langkah atau ulangi",
				"pathfind.hint": "Mulai di mana saja, lalui {length} petak tanpa ulang; petak terang adalah langkah berikutnya",
				"snake.title": "Ular {size}×{size}",
				"snake.over": "Game over! Skor {score}",
				"breakout.title": "Breakout",
				"breakout.livesLabel": "Nyawa",
				"breakout.over": "Game over! {score} poin",
				"breakout.won": "Bersih! {score} poin",
				"breakout.hint": "Mouse mengontrol papan · atau ← →",
				"pong.title": "Pong",
				"arcade.best": "Tertinggi",
				"pong.done": "Menjaga bola hidup {score} kali",
				"flappy.title": "Flappy",
				"flappy.hint": "Klik kanvas atau Spasi untuk terbang",
				"dodge.title": "Menghindar {size}×{size}",
				"dodge.over": "Skor {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Klik atau Spasi untuk melompat",
				"asteroids.title": "Asteroid",
				"asteroids.timeLabel": "Waktu",
				"asteroids.survived": "Bertahan {time} dtk",
				"asteroids.hint": "↑ dorong · ← → kemudi · Spasi mulai",
				"maze.title": "Labirin {size}×{size}",
				"maze.done": "Keluar! {n} langkah",
				"colorseq.title": "Urutan warna · {length}",
				"colorseq.memorize": "Ingat…",
				"colorseq.input": "Masukkan {n}/{total}",
				"colorseq.failed": "Gagal",
				"colorseq.wrong": "Salah!",
				"colorseq.passed": "Lolos!",
				"catch.title": "Tangkap",
				"catch.timeUp": "Waktu habis! {score} poin",
				"arcade.crashed": "Jatuh! {score} poin"
			},
			tr: {
				"menu.title": "🎮 Eğlenceli Oyunlar",
				"menu.dismiss": "Kapat",
				"menu.back": "Menü",
				"menu.expandAll": "Tümünü aç",
				"menu.collapseAll": "Tümünü kapat",
				"menu.empty": "Kullanılabilir oyun yok",
				"wordle.won": "Bildin!",
				"wordle.answer": "Cevap: {answer}",
				"match3.title": "Eşleştir-3",
				"match3.hint": "İki komşu taşı değiştir · 3 veya daha fazlasını eşleştir",
				"webframe.openExternal": "Yeni sekmede aç",
				"webframe.sectionTitle": "Özel web sayfaları",
				"webframe.namePlaceholder": "Ad (örn. 2048)",
				"webframe.urlPlaceholder": "URL (örn. play2048.co)",
				"webframe.add": "Ekle",
				"webframe.deleteAria": "{name} sil",
				"common.close": "Kapat",
				"common.replay": "Tekrar oyna",
				"common.start": "Başlat",
				"common.reset": "Sıfırla",
				"common.submit": "Gönder",
				"common.giveUp": "Vazgeç",
				"common.clear": "Temizle",
				"common.nextQuestion": "Sonraki soru",
				"common.viewResult": "Sonucu gör",
				"common.pause": "Duraklat",
				"common.undo": "Geri al",
				"common.new": "Yeni tur",
				"common.guess": "Tahmin",
				"common.roll": "At",
				"common.done": "Bitti",
				"common.score": "Skor",
				"common.moves": "Hamle",
				"common.remaining": "Kalan",
				"common.hits": "İsabet",
				"common.current": "Anlık",
				"common.best": "En iyi",
				"common.total": "Toplam",
				"common.balance": "Bakiye",
				"common.you": "Sen",
				"common.dealer": "Dağıtıcı",
				"common.draw": "Berabere",
				"common.target": "Hedef",
				"common.broke": "İflas!",
				"common.doneElapsed": "Bitti! {s}sn",
				"common.doneMoves": "Bitti! {n} hamle",
				"common.complete": "Tamamlandı!",
				"common.revealAnswer": "Cevap {answer}",
				"common.yourAnswer": "Senin cevabın",
				"common.nextOne": "Sonraki",
				"common.correctLabel": "doğru",
				"clicker.title": "{target} kez tıkla",
				"clicker.click": "Bana tıkla!",
				"reaction.title": "Tepki",
				"reaction.round": "Tur {round}/{total} · başlamak için tıkla",
				"reaction.waiting": "Yeşili bekle…",
				"reaction.go": "Şimdi!",
				"reaction.tooEarly": "Çok erken! Yeniden dene",
				"reaction.avg": "Ortalama {avg}ms",
				"reaction.roundsList": "Turlar: ",
				"reaction.hint": "Yeşil olur olmaz tıkla; kırmızıda tıklamak sayılmaz",
				"aim.title": "{target} hedefe nişan al",
				"whack.title": "Köstebek Vurma",
				"whack.timeUp": "Süre doldu! Skor {score}",
				"bubble.title": "Balonlu naylon {size}×{size}",
				"bubble.popped": "Patlatıldı",
				"bubble.allDone": "Hepsini patlattın! Keyifli~",
				"etch.title": "Çizim tahtası {size}×{size}",
				"pixel.title": "Piksel sanat {size}×{size}",
				"numguess.title": "Sayı tahmin et {min}-{max}",
				"numguess.enterNumber": "Bir sayı gir",
				"numguess.range": "Aralık {min}-{max}",
				"numguess.tooSmall": "{g} çok küçük",
				"numguess.tooBig": "{g} çok büyük",
				"numguess.won": "Bildin! Cevap {answer} ({n} deneme)",
				"numguess.guessed": "Tahminler",
				"math.opAdd": "Toplama",
				"math.opSub": "Çıkarma",
				"math.opMul": "Çarpma",
				"math.opDiv": "Bölme",
				"math.title": "{op} testi",
				"math.result": "{total} sorudan {correct} doğru",
				"math.progress": "Soru {n}/{total}",
				"trivia.history": "Tarih",
				"trivia.science": "Bilim",
				"trivia.geography": "Coğrafya",
				"trivia.sports": "Spor",
				"trivia.movies": "Filmler",
				"trivia.literature": "Edebiyat",
				"trivia.codebase": "Kod tabanı",
				"trivia.title": "{cat} testi",
				"trivia.result": "{total} soru, {score} doğru",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Adam Asmaca",
				"hangman.won": "Bildin!",
				"scramble.title": "Kelime karıştırma",
				"scramble.correct": "Doğru! {answer}",
				"typing.title": "Yazma testi",
				"typing.done": "Bitti! Ortalama {avg} KDD",
				"typing.segments": "Bölümler: ",
				"typing.progress": "Bölüm {n}/{total}",
				"typing.hint": "Yukarıdaki metni yaz (büyük/küçük harf)",
				"stroop.red": "Kırmızı",
				"stroop.green": "Yeşil",
				"stroop.blue": "Mavi",
				"stroop.yellow": "Sarı",
				"stroop.purple": "Mor",
				"stroop.orange": "Turuncu",
				"stroop.titleWord": "Stroop: kelimeyi oku",
				"stroop.titleColor": "Stroop: rengi söyle",
				"stroop.progress": "Tur {n}/{total}",
				"stroop.result": "{score}/{total} tur",
				"stroop.hintWord": "Kelimenin anlamına tıkla",
				"stroop.hintColor": "Kelimenin görüntülenen rengine tıkla",
				"riddle.title": "Bilmeceler",
				"riddle.result": "{score} doğru",
				"riddle.progress": "No {n}",
				"riddle.revealed": "Cevap: {a}",
				"coin.title": "Madeni para serisi {target}",
				"coin.heads": "Yazı",
				"coin.tails": "Tura",
				"coin.won": "{target} serisi yakalandı!",
				"coin.hint": "Doğru tahmin seriyi uzatır; yanlış sıfırlar",
				"dice.title": "{count} zar · {target} puan",
				"dice.rollsLabel": "Atışlar",
				"dice.won": "{target} puana ulaştın!",
				"spinner.title": "Çark · {segments} dilim",
				"spinner.hit": "İsabet! {n}",
				"spinner.landed": "{landed} üzerinde durdu; hedef {target}",
				"spinner.spinning": "Dönüyor…",
				"spinner.spin": "Döndür",
				"colorpick.title": "Renk eşleştirme",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} tur",
				"colorpick.word": "Renk",
				"colorpick.hint": "Kelimenin rengiyle eşleşen swatch'a dokun",
				"slots.title": "Slot",
				"slots.triple": "Üçlü! +{win}",
				"slots.smallWin": "Küçük kazanç +{win}",
				"slots.again": "Tekrar dene",
				"slots.spinOne": "1 bahis & döndür",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Dağıtıcı ({score})",
				"blackjack.playerScore": "Sen ({score})",
				"blackjack.bust": "Bust",
				"blackjack.win": "Kazandın +{n}",
				"blackjack.push": "Berabere +{n}",
				"blackjack.dealerWins": "Dağıtıcı kazandı",
				"blackjack.betStart": "1 bahis & dağıt",
				"blackjack.hit": "Kart al",
				"blackjack.stand": "Dur",
				"highlow.title": "Yukarı veya Aşağı",
				"highlow.streak": "Seri",
				"highlow.correct": "Doğru! Seri {n}",
				"highlow.wrong": "Yanlış",
				"highlow.betDraw": "1 bahis & çek",
				"highlow.higher": "Daha yüksek ↑",
				"highlow.lower": "Daha düşük ↓",
				"war.title": "Savaş · {rounds} tur",
				"war.dealer": "Rakip",
				"war.progress": "{n}/{total}",
				"war.won": "Kazandın!",
				"war.drawCard": "Kart çek",
				"catclick.total": "Toplam",
				"catclick.perClick": "Tık başına",
				"catclick.upgrade": "Yükselt (maliyet {cost})",
				"catclick.hint": "{emoji} biriktirmek için tıkla; yükseltme tık başına verimi artırır",
				"ttt.title": "{size}×{size} XOX",
				"ttt.turn": "Sıra {turn}",
				"ttt.winner": "{winner} kazandı",
				"ttt.hintAi": "yapay zekâya karşı (rastgele)",
				"ttt.hintPvp": "İki oyuncu",
				"ttt.winLen": "{n} sıralı",
				"memory.title": "Hafıza · {pairs} çift",
				"memory.matchedLabel": "Eşleşti",
				"memory.done": "{n} hamlede bitti",
				"simon.title": "Simon",
				"simon.roundsLabel": "Turlar",
				"simon.won": "{n} turun hepsi geçildi!",
				"simon.lost": "Tur {n}'de başarısız",
				"simon.memorize": "Sırayı ezberle…",
				"simon.tap": "Sırayla dokun",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "15 Puzzle {size}×{size}",
				"peg.title": "Peg Solitaire {size}×{size}",
				"peg.perfect": "Mükemmel! Bir kaldı",
				"peg.hint": "Bir çivi seç ve komşunun üzerinden boş deliğe atla",
				"mastermind.title": "Mastermind · {length} yuva, {colors} renk",
				"mastermind.hintRow": "Siyah {black} · Beyaz {white}",
				"mastermind.clickColor": "Renk değiştirmek için tıkla",
				"mastermind.won": "{n} denemede çözüldü!",
				"mastermind.lost": "Başarısız! Cevap {answer}",
				"mastermind.legend": "Siyah=renk ve yer doğru · Beyaz=renk doğru, yer yanlış",
				"twentyfour.title": "24 Oyunu",
				"twentyfour.result": "{correct}/{total} tur",
				"twentyfour.progress": "24 Oyunu {n}/{total}",
				"twentyfour.correct": "Doğru!",
				"twentyfour.placeholder": "örn. (3+3)*8/2",
				"water.title": "Su dökme · hedef {target}L",
				"water.fill": "Doldur",
				"water.empty": "Boşalt",
				"water.selected": "Seçili sürahi {sel} ({cap}L)",
				"water.infeasible": "Bu düzen hedefi ölçemez; başka bir bulmaca seç",
				"water.hint": "Önce kaynak sürahiyi, sonra hedefi seç; ya da seçiliye Doldur / Boşalt uygula",
				"hanoi.title": "Hanoi Kuleleri · {disks} disk",
				"hanoi.optimal": "En iyi",
				"hanoi.done": "{n} hamlede bitti (en iyi {min})",
				"connect4.title": "Dört Sıra {cols}×{rows}",
				"connect4.red": "Kırmızı",
				"connect4.yellow": "Sarı",
				"connect4.turn": "Sıra {color}",
				"connect4.winner": "{color} kazandı",
				"knight.title": "At Turu {size}×{size}",
				"knight.visited": "Ziyaret edildi",
				"knight.done": "Tur tamamlandı!",
				"knight.hint": "Başlangıç karesine tıkla, L hareketiyle tüm kareleri gez",
				"mines.title": "Mayın Tarlası · {mines} mayın",
				"mines.flagsLabel": "Bayraklar",
				"mines.won": "Temizlendi!",
				"mines.lost": "Patlama!",
				"mines.hint": "Sol tık aç · sağ tık bayrak",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Sil",
				"nonogram.title": "Nonogram {size}×{size}",
				"nonogram.hint": "Tıklayıp döngü: boş → dolu → işaretli",
				"game2048.title": "2048 · {target} ulaş",
				"game2048.won": "{target} yakalandı!",
				"game2048.over": "Hamle yok",
				"nqueens.title": "{size} vezir",
				"nqueens.placed": "Yerleştirilen",
				"nqueens.hint": "Birbirine saldırmayan {n} vezir yerleştir",
				"pathfind.title": "Tek çizgi yol · {length} kare",
				"pathfind.done": "Bitti! {n} karenin tümü tek çizgide",
				"pathfind.stuck": "Ulaşılabilir kare yok — birkaç adım geri al veya sıfırla",
				"pathfind.hint": "İstediğin yerden başla, {length} kareyi tekrarsız geç; parlak kareler sonraki hamleler",
				"snake.title": "Yılan {size}×{size}",
				"snake.over": "Oyun bitti! Skor {score}",
				"breakout.title": "Tuğla Kırma",
				"breakout.livesLabel": "Can",
				"breakout.over": "Oyun bitti! {score} puan",
				"breakout.won": "Temizlendi! {score} puan",
				"breakout.hint": "Fare raketi kontrol eder · veya ← →",
				"pong.title": "Pong",
				"arcade.best": "En yüksek",
				"pong.done": "Topu {score} kez havada tuttun",
				"flappy.title": "Flappy",
				"flappy.hint": "Kanvasa tıkla veya Boşluk ile uç",
				"dodge.title": "Kaçın {size}×{size}",
				"dodge.over": "Skor {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Tıkla veya Boşluk ile zıpla",
				"asteroids.title": "Asteroitler",
				"asteroids.timeLabel": "Süre",
				"asteroids.survived": "{time}sn hayatta kaldın",
				"asteroids.hint": "↑ itki · ← → yön · Boşluk başlat",
				"maze.title": "Labirent {size}×{size}",
				"maze.done": "Çıktın! {n} adım",
				"colorseq.title": "Renk dizisi · {length}",
				"colorseq.memorize": "Ezberle…",
				"colorseq.input": "{n}/{total} gir",
				"colorseq.failed": "Başarısız",
				"colorseq.wrong": "Yanlış!",
				"colorseq.passed": "Geçti!",
				"catch.title": "Yakala",
				"catch.timeUp": "Süre doldu! {score} puan",
				"arcade.crashed": "Düştün! {score} puan"
			},
			vi: {
				"menu.title": "🎮 Trò chơi vui nhộn",
				"menu.dismiss": "Đóng",
				"menu.back": "Menu",
				"menu.expandAll": "Mở rộng tất cả",
				"menu.collapseAll": "Thu gọn tất cả",
				"menu.empty": "Không có trò chơi nào",
				"wordle.won": "Đoán trúng!",
				"wordle.answer": "Đáp án: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Đổi hai ô kề nhau · xếp 3 trở lên để xóa",
				"webframe.openExternal": "Mở trong tab mới",
				"webframe.sectionTitle": "Trang web tùy chỉnh",
				"webframe.namePlaceholder": "Tên (ví dụ: 2048)",
				"webframe.urlPlaceholder": "URL (ví dụ: play2048.co)",
				"webframe.add": "Thêm",
				"webframe.deleteAria": "Xóa {name}",
				"common.close": "Đóng",
				"common.replay": "Chơi lại",
				"common.start": "Bắt đầu",
				"common.reset": "Đặt lại",
				"common.submit": "Gửi",
				"common.giveUp": "Bỏ cuộc",
				"common.clear": "Xóa",
				"common.nextQuestion": "Câu tiếp theo",
				"common.viewResult": "Xem kết quả",
				"common.pause": "Tạm dừng",
				"common.undo": "Hoàn tác",
				"common.new": "Ván mới",
				"common.guess": "Đoán",
				"common.roll": "Quăng",
				"common.done": "Xong",
				"common.score": "Điểm",
				"common.moves": "Nước đi",
				"common.remaining": "Còn lại",
				"common.hits": "Trúng",
				"common.current": "Hiện tại",
				"common.best": "Tốt nhất",
				"common.total": "Tổng cộng",
				"common.balance": "Số dư",
				"common.you": "Bạn",
				"common.dealer": "Nhà cái",
				"common.draw": "Hòa",
				"common.target": "Mục tiêu",
				"common.broke": "Phá sản!",
				"common.doneElapsed": "Xong! {s} giây",
				"common.doneMoves": "Xong! {n} nước",
				"common.complete": "Hoàn thành!",
				"common.revealAnswer": "Đáp án là {answer}",
				"common.yourAnswer": "Câu trả lời của bạn",
				"common.nextOne": "Tiếp theo",
				"common.correctLabel": "đúng",
				"clicker.title": "Bấm {target} lần",
				"clicker.click": "Bấm vào tôi!",
				"reaction.title": "Phản xạ",
				"reaction.round": "Vòng {round}/{total} · bấm để bắt đầu",
				"reaction.waiting": "Chờ màu xanh…",
				"reaction.go": "Bây giờ!",
				"reaction.tooEarly": "Quá sớm! Bấm để thử lại",
				"reaction.avg": "Trung bình {avg}ms",
				"reaction.roundsList": "Các vòng: ",
				"reaction.hint": "Bấm ngay khi chuyển xanh; bấm lúc đỏ là phạm quy",
				"aim.title": "Ngắm {target} mục tiêu",
				"whack.title": "Đập Chuột Chũi",
				"whack.timeUp": "Hết giờ! Điểm {score}",
				"bubble.title": "Giấy bong bóng {size}×{size}",
				"bubble.popped": "Đã bóp",
				"bubble.allDone": "Bóp hết! Đã tay~",
				"etch.title": "Bảng vẽ {size}×{size}",
				"pixel.title": "Nghệ thuật pixel {size}×{size}",
				"numguess.title": "Đoán số {min}-{max}",
				"numguess.enterNumber": "Nhập một số",
				"numguess.range": "Khoảng {min}-{max}",
				"numguess.tooSmall": "{g} quá nhỏ",
				"numguess.tooBig": "{g} quá lớn",
				"numguess.won": "Đúng! Đáp án là {answer} ({n} lần)",
				"numguess.guessed": "Lần đoán",
				"math.opAdd": "Cộng",
				"math.opSub": "Trừ",
				"math.opMul": "Nhân",
				"math.opDiv": "Chia",
				"math.title": "Bài kiểm tra {op}",
				"math.result": "{correct}/{total} câu đúng",
				"math.progress": "Câu {n}/{total}",
				"trivia.history": "Lịch sử",
				"trivia.science": "Khoa học",
				"trivia.geography": "Địa lý",
				"trivia.sports": "Thể thao",
				"trivia.movies": "Phim",
				"trivia.literature": "Văn học",
				"trivia.codebase": "Kho mã",
				"trivia.title": "Đố {cat}",
				"trivia.result": "{total} câu, {score} đúng",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Đoán chữ",
				"hangman.won": "Đoán trúng!",
				"scramble.title": "Xáo trộn chữ",
				"scramble.correct": "Đúng! {answer}",
				"typing.title": "Kiểm tra gõ phím",
				"typing.done": "Xong! Trung bình {avg} WPM",
				"typing.segments": "Các đoạn: ",
				"typing.progress": "Đoạn {n}/{total}",
				"typing.hint": "Gõ văn bản ở trên (phân biệt hoa thường)",
				"stroop.red": "Đỏ",
				"stroop.green": "Xanh lá",
				"stroop.blue": "Xanh dương",
				"stroop.yellow": "Vàng",
				"stroop.purple": "Tím",
				"stroop.orange": "Cam",
				"stroop.titleWord": "Stroop: đọc từ",
				"stroop.titleColor": "Stroop: gọi tên màu",
				"stroop.progress": "Vòng {n}/{total}",
				"stroop.result": "{score}/{total} vòng",
				"stroop.hintWord": "Bấm nghĩa của từ",
				"stroop.hintColor": "Bấm màu hiển thị của từ",
				"riddle.title": "Câu đố",
				"riddle.result": "{score} đúng",
				"riddle.progress": "Số {n}",
				"riddle.revealed": "Đáp án: {a}",
				"coin.title": "Chuỗi đồng xu {target}",
				"coin.heads": "Sấp",
				"coin.tails": "Ngửa",
				"coin.won": "Đạt {target} liên tiếp!",
				"coin.hint": "Đoán đúng nối chuỗi; sai dừng lại",
				"dice.title": "{count} xúc xắc · {target} điểm",
				"dice.rollsLabel": "Lần tung",
				"dice.won": "Đạt {target} điểm!",
				"spinner.title": "Vòng quay · {segments} phần",
				"spinner.hit": "Trúng! {n}",
				"spinner.landed": "Dừng ở {landed}; mục tiêu {target}",
				"spinner.spinning": "Đang quay…",
				"spinner.spin": "Quay",
				"colorpick.title": "Ghép màu",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} vòng",
				"colorpick.word": "Màu",
				"colorpick.hint": "Chạm màu khớp với màu hiển thị của từ",
				"slots.title": "Máy đánh bạc",
				"slots.triple": "Tam! +{win}",
				"slots.smallWin": "Thắng nhỏ +{win}",
				"slots.again": "Thử lại",
				"slots.spinOne": "Cược 1 & quay",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Nhà cái ({score})",
				"blackjack.playerScore": "Bạn ({score})",
				"blackjack.bust": "Quá điểm",
				"blackjack.win": "Bạn thắng +{n}",
				"blackjack.push": "Hòa +{n}",
				"blackjack.dealerWins": "Nhà cái thắng",
				"blackjack.betStart": "Cược 1 & chia bài",
				"blackjack.hit": "Rút bài",
				"blackjack.stand": "Dừng",
				"highlow.title": "Cao hay Thấp",
				"highlow.streak": "Chuỗi",
				"highlow.correct": "Đúng! Chuỗi {n}",
				"highlow.wrong": "Sai",
				"highlow.betDraw": "Cược 1 & rút",
				"highlow.higher": "Cao hơn ↑",
				"highlow.lower": "Thấp hơn ↓",
				"war.title": "Chiến tranh · {rounds} vòng",
				"war.dealer": "Đối thủ",
				"war.progress": "{n}/{total}",
				"war.won": "Bạn thắng!",
				"war.drawCard": "Rút bài",
				"catclick.total": "Tổng",
				"catclick.perClick": "Mỗi lần bấm",
				"catclick.upgrade": "Nâng cấp (tốn {cost})",
				"catclick.hint": "Bấm {emoji} để tích lũy; nâng cấp tăng sản lượng mỗi lần bấm",
				"ttt.title": "Caro {size}×{size}",
				"ttt.turn": "Lượt của {turn}",
				"ttt.winner": "{winner} thắng",
				"ttt.hintAi": "đấu AI (ngẫu nhiên)",
				"ttt.hintPvp": "Hai người chơi",
				"ttt.winLen": "{n} liên tiếp",
				"memory.title": "Trí nhớ · {pairs} cặp",
				"memory.matchedLabel": "Ghép được",
				"memory.done": "Hoàn thành trong {n} nước",
				"simon.title": "Simon",
				"simon.roundsLabel": "Vòng",
				"simon.won": "Vượt qua cả {n} vòng!",
				"simon.lost": "Thất bại ở vòng {n}",
				"simon.memorize": "Ghi nhớ thứ tự…",
				"simon.tap": "Chạm theo thứ tự",
				"lights.title": "Tắt Đèn {size}×{size}",
				"slide.title": "Xếp số 15 {size}×{size}",
				"peg.title": "Cờ nhảy {size}×{size}",
				"peg.perfect": "Hoàn hảo! Còn một quân",
				"peg.hint": "Chọn một quân và nhảy qua quân kề vào lỗ trống",
				"mastermind.title": "Mastermind · {length} vị trí, {colors} màu",
				"mastermind.hintRow": "Đen {black} · Trắng {white}",
				"mastermind.clickColor": "Bấm để đổi màu",
				"mastermind.won": "Giải mã trong {n} lần!",
				"mastermind.lost": "Thất bại! Đáp án là {answer}",
				"mastermind.legend": "Đen=đúng màu và vị trí · Trắng=đúng màu, sai vị trí",
				"twentyfour.title": "Trò 24",
				"twentyfour.result": "{correct}/{total} vòng",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Đúng!",
				"twentyfour.placeholder": "vd: (3+3)*8/2",
				"water.title": "Đong nước · mục tiêu {target}L",
				"water.fill": "Đổ đầy",
				"water.empty": "Đổ hết",
				"water.selected": "Bình đã chọn {sel} ({cap}L)",
				"water.infeasible": "Cách xếp này không đong được mục tiêu; chọn câu đố khác",
				"water.hint": "Chọn bình nguồn rồi bình đích để đổ; hoặc Đổ đầy / Đổ hết bình đã chọn",
				"hanoi.title": "Tháp Hà Nội · {disks} đĩa",
				"hanoi.optimal": "Tối ưu",
				"hanoi.done": "Hoàn thành trong {n} nước (tối ưu {min})",
				"connect4.title": "Nối 4 {cols}×{rows}",
				"connect4.red": "Đỏ",
				"connect4.yellow": "Vàng",
				"connect4.turn": "Lượt của {color}",
				"connect4.winner": "{color} thắng",
				"knight.title": "Hành trình mã {size}×{size}",
				"knight.visited": "Đã đi",
				"knight.done": "Hành trình hoàn thành!",
				"knight.hint": "Bấm ô bắt đầu, rồi đi hết các ô theo nước L",
				"mines.title": "Dò mìn · {mines} quả mìn",
				"mines.flagsLabel": "Cờ",
				"mines.won": "Sạch!",
				"mines.lost": "Nổ!",
				"mines.hint": "Trái chuột mở · phải chuột cắm cờ",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Xóa",
				"nonogram.title": "Nonogram {size}×{size}",
				"nonogram.hint": "Bấm để xoay vòng: trống → điền → đánh dấu",
				"game2048.title": "2048 · đạt {target}",
				"game2048.won": "Đạt {target}!",
				"game2048.over": "Hết nước đi",
				"nqueens.title": "{size} hậu",
				"nqueens.placed": "Đã đặt",
				"nqueens.hint": "Đặt {n} quân hậu không tấn công nhau",
				"pathfind.title": "Đường một nét · {length} ô",
				"pathfind.done": "Xong! {n} ô nối thành một đường",
				"pathfind.stuck": "Không còn ô đi được — lùi vài bước hoặc đặt lại",
				"pathfind.hint": "Bắt đầu ở ô bất kỳ, đi {length} ô không lặp lại; ô sáng là bước tiếp theo",
				"snake.title": "Rắn {size}×{size}",
				"snake.over": "Game over! Điểm {score}",
				"breakout.title": "Đập gạch",
				"breakout.livesLabel": "Mạng",
				"breakout.over": "Game over! {score} điểm",
				"breakout.won": "Qua ải! {score} điểm",
				"breakout.hint": "Chuột điều khiển thanh · hoặc ← →",
				"pong.title": "Pong",
				"arcade.best": "Cao nhất",
				"pong.done": "Giữ bóng sống {score} lần",
				"flappy.title": "Flappy",
				"flappy.hint": "Bấm canvas hoặc Space để bay",
				"dodge.title": "Né {size}×{size}",
				"dodge.over": "Điểm {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Bấm hoặc Space để nhảy",
				"asteroids.title": "Tiểu hành tinh",
				"asteroids.timeLabel": "Thời gian",
				"asteroids.survived": "Sống sót {time} giây",
				"asteroids.hint": "↑ đẩy · ← → lái · Space bắt đầu",
				"maze.title": "Mê cung {size}×{size}",
				"maze.done": "Ra khỏi! {n} bước",
				"colorseq.title": "Chuỗi màu · {length}",
				"colorseq.memorize": "Ghi nhớ…",
				"colorseq.input": "Nhập {n}/{total}",
				"colorseq.failed": "Thất bại",
				"colorseq.wrong": "Sai!",
				"colorseq.passed": "Qua!",
				"catch.title": "Bắt",
				"catch.timeUp": "Hết giờ! {score} điểm",
				"arcade.crashed": "Rơi! {score} điểm"
			},
			th: {
				"menu.title": "🎮 เกมสนุก ๆ",
				"menu.dismiss": "ปิด",
				"menu.back": "เมนู",
				"menu.expandAll": "ขยายทั้งหมด",
				"menu.collapseAll": "ย่อทั้งหมด",
				"menu.empty": "ไม่มีเกม",
				"wordle.won": "ถูกต้อง!",
				"wordle.answer": "คำตอบ: {answer}",
				"match3.title": "แมตช์ 3",
				"match3.hint": "สลับชิ้นที่ติดกัน · เรียง 3 อันเพื่อลบ",
				"webframe.openExternal": "เปิดในแท็บใหม่",
				"webframe.sectionTitle": "หน้าเว็บแบบกำหนดเอง",
				"webframe.namePlaceholder": "ชื่อ (เช่น 2048)",
				"webframe.urlPlaceholder": "URL (เช่น play2048.co)",
				"webframe.add": "เพิ่ม",
				"webframe.deleteAria": "ลบ {name}",
				"common.close": "ปิด",
				"common.replay": "เล่นอีกครั้ง",
				"common.start": "เริ่ม",
				"common.reset": "รีเซ็ต",
				"common.submit": "ส่ง",
				"common.giveUp": "ยอมแพ้",
				"common.clear": "ล้าง",
				"common.nextQuestion": "คำถามถัดไป",
				"common.viewResult": "ดูผล",
				"common.pause": "หยุดชั่วคราว",
				"common.undo": "ย้อนกลับ",
				"common.new": "ตาใหม่",
				"common.guess": "ทาย",
				"common.roll": "โยน",
				"common.done": "เสร็จ",
				"common.score": "คะแนน",
				"common.moves": "การเดิน",
				"common.remaining": "เหลือ",
				"common.hits": "ถูกเป้า",
				"common.current": "ปัจจุบัน",
				"common.best": "ดีที่สุด",
				"common.total": "รวม",
				"common.balance": "ยอดเงิน",
				"common.you": "คุณ",
				"common.dealer": "เจ้ามือ",
				"common.draw": "เสมอ",
				"common.target": "เป้าหมาย",
				"common.broke": "หมดตัว!",
				"common.doneElapsed": "เสร็จ! ใช้ {s} วินาที",
				"common.doneMoves": "เสร็จ! {n} การเดิน",
				"common.complete": "สำเร็จ!",
				"common.revealAnswer": "คำตอบคือ {answer}",
				"common.yourAnswer": "คำตอบของคุณ",
				"common.nextOne": "ถัดไป",
				"common.correctLabel": "ถูก",
				"clicker.title": "คลิก {target} ครั้ง",
				"clicker.click": "คลิกฉัน!",
				"reaction.title": "ปฏิกิริยา",
				"reaction.round": "รอบ {round}/{total} · คลิกเพื่อเริ่ม",
				"reaction.waiting": "รอสีเขียว…",
				"reaction.go": "เดี๋ยวนี้!",
				"reaction.tooEarly": "เร็วเกินไป! คลิกเพื่อลองใหม่",
				"reaction.avg": "เฉลี่ย {avg}ms",
				"reaction.roundsList": "รอบ: ",
				"reaction.hint": "คลิกทันทีที่เขียว; คลิกตอนแดงถือว่าผิดกติกา",
				"aim.title": "เล็งเป้า {target} อัน",
				"whack.title": "ตีตัวตุ่น",
				"whack.timeUp": "หมดเวลา! คะแนน {score}",
				"bubble.title": "ฟองบับเบิล {size}×{size}",
				"bubble.popped": "แตกแล้ว",
				"bubble.allDone": "แตกครบ! สุขใจ~",
				"etch.title": "กระดานวาด {size}×{size}",
				"pixel.title": "พิกเซลอาร์ต {size}×{size}",
				"numguess.title": "ทายตัวเลข {min}-{max}",
				"numguess.enterNumber": "ใส่ตัวเลข",
				"numguess.range": "ช่วง {min}-{max}",
				"numguess.tooSmall": "{g} เล็กเกินไป",
				"numguess.tooBig": "{g} ใหญ่เกินไป",
				"numguess.won": "ถูก! คำตอบคือ {answer} ({n} ครั้ง)",
				"numguess.guessed": "ทายแล้ว",
				"math.opAdd": "บวก",
				"math.opSub": "ลบ",
				"math.opMul": "คูณ",
				"math.opDiv": "หาร",
				"math.title": "แบบทดสอบ{op}",
				"math.result": "ถูก {correct} จาก {total} ข้อ",
				"math.progress": "ข้อ {n}/{total}",
				"trivia.history": "ประวัติศาสตร์",
				"trivia.science": "วิทยาศาสตร์",
				"trivia.geography": "ภูมิศาสตร์",
				"trivia.sports": "กีฬา",
				"trivia.movies": "ภาพยนตร์",
				"trivia.literature": "วรรณกรรม",
				"trivia.codebase": "ฐานโค้ด",
				"trivia.title": "ตอบคำถาม{cat}",
				"trivia.result": "{total} ข้อ, ถูก {score}",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "เกมแฮงมัน",
				"hangman.won": "ถูกต้อง!",
				"scramble.title": "สลับตัวอักษร",
				"scramble.correct": "ถูก! {answer}",
				"typing.title": "ทดสอบการพิมพ์",
				"typing.done": "เสร็จ! เฉลี่ย {avg} WPM",
				"typing.segments": "ตอน: ",
				"typing.progress": "ตอน {n}/{total}",
				"typing.hint": "พิมพ์ข้อความด้านบน (ตัวพิมพ์ใหญ่เล็ก)",
				"stroop.red": "แดง",
				"stroop.green": "เขียว",
				"stroop.blue": "น้ำเงิน",
				"stroop.yellow": "เหลือง",
				"stroop.purple": "ม่วง",
				"stroop.orange": "ส้ม",
				"stroop.titleWord": "สตรูป: อ่านคำ",
				"stroop.titleColor": "สตรูป: พูดสี",
				"stroop.progress": "รอบ {n}/{total}",
				"stroop.result": "{score}/{total} รอบ",
				"stroop.hintWord": "คลิกความหมายของคำ",
				"stroop.hintColor": "คลิกสีที่พิมพ์ของคำ",
				"riddle.title": "ปริศนา",
				"riddle.result": "ถูก {score} ข้อ",
				"riddle.progress": "ข้อ {n}",
				"riddle.revealed": "คำตอบ: {a}",
				"coin.title": "เหรียญติดต่อ {target}",
				"coin.heads": "หัว",
				"coin.tails": "ก้อย",
				"coin.won": "ได้ {target} ครั้งติด!",
				"coin.hint": "ทายถูกต่อเนื่อง; ผิดต้องเริ่มใหม่",
				"dice.title": "ลูกเต๋า {count} ลูก · {target} แต้ม",
				"dice.rollsLabel": "ครั้งโยน",
				"dice.won": "ถึง {target} แต้ม!",
				"spinner.title": "วงล้อ · {segments} ช่อง",
				"spinner.hit": "โดน! {n}",
				"spinner.landed": "หยุดที่ {landed}; เป้าหมาย {target}",
				"spinner.spinning": "หมุนอยู่…",
				"spinner.spin": "หมุน",
				"colorpick.title": "จับคู่สี",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} รอบ",
				"colorpick.word": "สี",
				"colorpick.hint": "แตะสีที่ตรงกับสีของคำ",
				"slots.title": "สล็อต",
				"slots.triple": "สามตัว! +{win}",
				"slots.smallWin": "ได้เล็ก +{win}",
				"slots.again": "ลองอีกครั้ง",
				"slots.spinOne": "วาง 1 แล้วหมุน",
				"blackjack.title": "แบล็คแจ็ค",
				"blackjack.dealerScore": "เจ้ามือ ({score})",
				"blackjack.playerScore": "คุณ ({score})",
				"blackjack.bust": "เกินแต้ม",
				"blackjack.win": "คุณชนะ +{n}",
				"blackjack.push": "เสมอ +{n}",
				"blackjack.dealerWins": "เจ้ามือชนะ",
				"blackjack.betStart": "วาง 1 แล้วแจก",
				"blackjack.hit": "จั่ว",
				"blackjack.stand": "อยู่",
				"highlow.title": "สูงหรือต่ำ",
				"highlow.streak": "ติดต่อ",
				"highlow.correct": "ถูก! ติดต่อ {n}",
				"highlow.wrong": "ผิด",
				"highlow.betDraw": "วาง 1 แล้วจั่ว",
				"highlow.higher": "สูงขึ้น ↑",
				"highlow.lower": "ต่ำลง ↓",
				"war.title": "สงคราม · {rounds} รอบ",
				"war.dealer": "คู่แข่ง",
				"war.progress": "{n}/{total}",
				"war.won": "คุณชนะ!",
				"war.drawCard": "จั่วการ์ด",
				"catclick.total": "รวม",
				"catclick.perClick": "ต่อคลิก",
				"catclick.upgrade": "อัปเกรด (เสีย {cost})",
				"catclick.hint": "คลิก {emoji} เพื่อสะสม; อัปเกรดเพิ่มผลผลิตต่อคลิก",
				"ttt.title": "XO {size}×{size}",
				"ttt.turn": "ตาของ {turn}",
				"ttt.winner": "{winner} ชนะ",
				"ttt.hintAi": "สู้ AI (สุ่ม)",
				"ttt.hintPvp": "ผู้เล่นสองคน",
				"ttt.winLen": "{n} ตัวติด",
				"memory.title": "เกมความจำ · {pairs} คู่",
				"memory.matchedLabel": "จับคู่ได้",
				"memory.done": "สำเร็จใน {n} การเดิน",
				"simon.title": "ไซมอน",
				"simon.roundsLabel": "รอบ",
				"simon.won": "ผ่านครบ {n} รอบ!",
				"simon.lost": "แพ้รอบที่ {n}",
				"simon.memorize": "จำลำดับ…",
				"simon.tap": "แตะตามลำดับ",
				"lights.title": "ไลท์เอาท์ {size}×{size}",
				"slide.title": "สไลด์ 15 {size}×{size}",
				"peg.title": "เป็กโซลิแทร์ {size}×{size}",
				"peg.perfect": "สมบูรณ์! เหลือหนึ่ง",
				"peg.hint": "เลือกเป็กแล้วกระโดดข้ามเป็กที่ติดกันลงหลุมว่าง",
				"mastermind.title": "มาสเตอร์มายด์ · {length} ช่อง {colors} สี",
				"mastermind.hintRow": "ดำ {black} · ขาว {white}",
				"mastermind.clickColor": "คลิกเพื่อเปลี่ยนสี",
				"mastermind.won": "เดาแตกใน {n} ครั้ง!",
				"mastermind.lost": "แพ้! คำตอบคือ {answer}",
				"mastermind.legend": "ดำ=สีและตำแหน่งถูก · ขาว=สีถูก ตำแหน่งผิด",
				"twentyfour.title": "เกม 24",
				"twentyfour.result": "ถูก {correct}/{total} รอบ",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "ถูก!",
				"twentyfour.placeholder": "เช่น (3+3)*8/2",
				"water.title": "ตวงน้ำ · เป้า {target}ล",
				"water.fill": "เติมเต็ม",
				"water.empty": "เททิ้ง",
				"water.selected": "ขวดที่เลือก {sel} ({cap}ล)",
				"water.infeasible": "ชุดนี้ตวงเป้าไม่ได้; เลือกปริศนาอื่น",
				"water.hint": "เลือกขวดต้นทางแล้วขวดปลายทางเพื่อเท; หรือ เติม/เท ขวดที่เลือก",
				"hanoi.title": "หอคอยฮานอย · {disks} แผ่น",
				"hanoi.optimal": "น้อยที่สุด",
				"hanoi.done": "เสร็จใน {n} การเดิน (น้อยสุด {min})",
				"connect4.title": "เชื่อม 4 {cols}×{rows}",
				"connect4.red": "แดง",
				"connect4.yellow": "เหลือง",
				"connect4.turn": "ตาของ {color}",
				"connect4.winner": "{color} ชนะ",
				"knight.title": "ม้าเติน {size}×{size}",
				"knight.visited": "เดินแล้ว",
				"knight.done": "ครบรอบ!",
				"knight.hint": "คลิกช่องเริ่ม แล้วเดินครบทุกช่องเป็นรูปตัว L",
				"mines.title": "ทุ่งระเบิด · {mines} ลูก",
				"mines.flagsLabel": "ธง",
				"mines.won": "ล้างหมด!",
				"mines.lost": "บูม!",
				"mines.hint": "คลิกซ้ายเปิด · คลิกขวาปักธง",
				"sudoku.title": "ซูโดกุ {size}×{size}",
				"sudoku.erase": "ลบ",
				"nonogram.title": "โนโนแกรม {size}×{size}",
				"nonogram.hint": "คลิกสลับ: ว่าง → เติม → ทำเครื่องหมาย",
				"game2048.title": "2048 · ถึง {target}",
				"game2048.won": "ถึง {target}!",
				"game2048.over": "เดินต่อไม่ได้",
				"nqueens.title": "{size} ราชินี",
				"nqueens.placed": "วางแล้ว",
				"nqueens.hint": "วางราชินี {n} ตัวไม่ให้โจมตีกัน",
				"pathfind.title": "เส้นเดียวจบ · {length} ช่อง",
				"pathfind.done": "เสร็จ! {n} ช่องต่อเป็นเส้นเดียว",
				"pathfind.stuck": "ไม่มีช่องเดินได้ — ถอยสองสามก้าวหรือรีเซ็ต",
				"pathfind.hint": "เริ่มที่ช่องใดก็ได้ เดิน {length} ช่องไม่ซ้ำ; ช่องสว่างคือก้าวถัดไป",
				"snake.title": "งู {size}×{size}",
				"snake.over": "เกมจบ! คะแนน {score}",
				"breakout.title": "ตีอิฐ",
				"breakout.livesLabel": "ชีวิต",
				"breakout.over": "เกมจบ! {score} แต้ม",
				"breakout.won": "ล้าง! {score} แต้ม",
				"breakout.hint": "เมาส์ควบคุมแท่น · หรือ ← →",
				"pong.title": "ปอง",
				"arcade.best": "สูงสุด",
				"pong.done": "ยกลูกบอลได้ {score} ครั้ง",
				"flappy.title": "แฟลปปี้",
				"flappy.hint": "คลิกแคนวาสหรือ Space เพื่อบิน",
				"dodge.title": "หลบ {size}×{size}",
				"dodge.over": "คะแนน {score}",
				"dino.title": "ไดโนรัน",
				"dino.hint": "คลิกหรือ Space เพื่อกระโดด",
				"asteroids.title": "ดาวตก",
				"asteroids.timeLabel": "เวลา",
				"asteroids.survived": "รอด {time} วินาที",
				"asteroids.hint": "↑ ขับ · ← → เลี้ยว · Space เริ่ม",
				"maze.title": "เขาวงกต {size}×{size}",
				"maze.done": "ออกจาก! {n} ก้าว",
				"colorseq.title": "ลำดับสี · {length}",
				"colorseq.memorize": "จำ…",
				"colorseq.input": "ป้อน {n}/{total}",
				"colorseq.failed": "แพ้",
				"colorseq.wrong": "ผิด!",
				"colorseq.passed": "ผ่าน!",
				"catch.title": "รับของ",
				"catch.timeUp": "หมดเวลา! {score} แต้ม",
				"arcade.crashed": "ตก! {score} แต้ม"
			},
			ru: {
				"menu.title": "🎮 Игривые игры",
				"menu.dismiss": "Закрыть",
				"menu.back": "Меню",
				"menu.expandAll": "Развернуть всё",
				"menu.collapseAll": "Свернуть всё",
				"menu.empty": "Нет доступных игр",
				"wordle.won": "Угадал!",
				"wordle.answer": "Ответ: {answer}",
				"match3.title": "Матч-3",
				"match3.hint": "Меняйте две соседние плитки · 3+ в ряд удаляются",
				"webframe.openExternal": "Открыть в новой вкладке",
				"webframe.sectionTitle": "Свои веб-страницы",
				"webframe.namePlaceholder": "Название (напр. 2048)",
				"webframe.urlPlaceholder": "URL (напр. play2048.co)",
				"webframe.add": "Добавить",
				"webframe.deleteAria": "Удалить {name}",
				"common.close": "Закрыть",
				"common.replay": "Ещё раз",
				"common.start": "Начать",
				"common.reset": "Сбросить",
				"common.submit": "Отправить",
				"common.giveUp": "Сдаться",
				"common.clear": "Очистить",
				"common.nextQuestion": "Следующий вопрос",
				"common.viewResult": "Посмотреть результат",
				"common.pause": "Пауза",
				"common.undo": "Отменить",
				"common.new": "Новая партия",
				"common.guess": "Угадать",
				"common.roll": "Бросить",
				"common.done": "Готово",
				"common.score": "Счёт",
				"common.moves": "Ходы",
				"common.remaining": "Осталось",
				"common.hits": "Попаданий",
				"common.current": "Текущий",
				"common.best": "Лучший",
				"common.total": "Всего",
				"common.balance": "Баланс",
				"common.you": "Вы",
				"common.dealer": "Дилер",
				"common.draw": "Ничья",
				"common.target": "Цель",
				"common.broke": "Банкрот!",
				"common.doneElapsed": "Готово! За {s}с",
				"common.doneMoves": "Готово! {n} ходов",
				"common.complete": "Выполнено!",
				"common.revealAnswer": "Ответ: {answer}",
				"common.yourAnswer": "Ваш ответ",
				"common.nextOne": "Дальше",
				"common.correctLabel": "верно",
				"clicker.title": "Кликните {target} раз",
				"clicker.click": "Кликни меня!",
				"reaction.title": "Реакция",
				"reaction.round": "Раунд {round}/{total} · кликните для старта",
				"reaction.waiting": "Ждите зелёный…",
				"reaction.go": "Сейчас!",
				"reaction.tooEarly": "Слишком рано! Кликните и попробуйте снова",
				"reaction.avg": "В среднем {avg}мс",
				"reaction.roundsList": "Раунды: ",
				"reaction.hint": "Кликните, как только станет зелёным; клик на красном — нарушение",
				"aim.title": "Прицельтесь в {target} целей",
				"whack.title": "Ударь крота",
				"whack.timeUp": "Время вышло! Счёт {score}",
				"bubble.title": "Пупырчатая плёнка {size}×{size}",
				"bubble.popped": "Лопнуло",
				"bubble.allDone": "Всё лопнуло! Приятно~",
				"etch.title": "Планшет {size}×{size}",
				"pixel.title": "Пиксель-арт {size}×{size}",
				"numguess.title": "Угадай число {min}-{max}",
				"numguess.enterNumber": "Введите число",
				"numguess.range": "Диапазон {min}-{max}",
				"numguess.tooSmall": "{g} слишком мало",
				"numguess.tooBig": "{g} слишком много",
				"numguess.won": "Угадал! Ответ {answer} ({n} попыток)",
				"numguess.guessed": "Попытки",
				"math.opAdd": "Сложение",
				"math.opSub": "Вычитание",
				"math.opMul": "Умножение",
				"math.opDiv": "Деление",
				"math.title": "Тест: {op}",
				"math.result": "{correct} из {total} верно",
				"math.progress": "Вопрос {n}/{total}",
				"trivia.history": "История",
				"trivia.science": "Наука",
				"trivia.geography": "География",
				"trivia.sports": "Спорт",
				"trivia.movies": "Фильмы",
				"trivia.literature": "Литература",
				"trivia.codebase": "Кодовая база",
				"trivia.title": "Викторина: {cat}",
				"trivia.result": "{total} вопросов, {score} верно",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Виселица",
				"hangman.won": "Угадал!",
				"scramble.title": "Перемешанные буквы",
				"scramble.correct": "Верно! {answer}",
				"typing.title": "Тест печати",
				"typing.done": "Готово! В среднем {avg} зн/мин",
				"typing.segments": "Отрывки: ",
				"typing.progress": "Отрывок {n}/{total}",
				"typing.hint": "Введите текст выше (учтите регистр)",
				"stroop.red": "Красный",
				"stroop.green": "Зелёный",
				"stroop.blue": "Синий",
				"stroop.yellow": "Жёлтый",
				"stroop.purple": "Фиолетовый",
				"stroop.orange": "Оранжевый",
				"stroop.titleWord": "Струп: прочитайте слово",
				"stroop.titleColor": "Струп: назовите цвет",
				"stroop.progress": "Раунд {n}/{total}",
				"stroop.result": "{score}/{total} раундов",
				"stroop.hintWord": "Кликните по значению слова",
				"stroop.hintColor": "Кликните по отображаемому цвету слова",
				"riddle.title": "Загадки",
				"riddle.result": "{score} верно",
				"riddle.progress": "№{n}",
				"riddle.revealed": "Ответ: {a}",
				"coin.title": "Серия монет {target}",
				"coin.heads": "Орёл",
				"coin.tails": "Решка",
				"coin.won": "Серия из {target} достигнута!",
				"coin.hint": "Верный выбор продлевает серию; ошибка обнуляет",
				"dice.title": "{count} кубика · {target} очков",
				"dice.rollsLabel": "Броски",
				"dice.won": "Набрано {target} очков!",
				"spinner.title": "Колесо · {segments} секторов",
				"spinner.hit": "Попадание! {n}",
				"spinner.landed": "Остановился на {landed}; цель {target}",
				"spinner.spinning": "Крутится…",
				"spinner.spin": "Крутить",
				"colorpick.title": "Цвет",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} раундов",
				"colorpick.word": "Цвет",
				"colorpick.hint": "Кликните образец, совпадающий с цветом слова",
				"slots.title": "Слоты",
				"slots.triple": "Тройня! +{win}",
				"slots.smallWin": "Малый выигрыш +{win}",
				"slots.again": "Попробуйте снова",
				"slots.spinOne": "Ставка 1 и вращение",
				"blackjack.title": "Блэкджек",
				"blackjack.dealerScore": "Дилер ({score})",
				"blackjack.playerScore": "Вы ({score})",
				"blackjack.bust": "Перебор",
				"blackjack.win": "Вы выиграли +{n}",
				"blackjack.push": "Ничья +{n}",
				"blackjack.dealerWins": "Дилер выиграл",
				"blackjack.betStart": "Ставка 1 и раздача",
				"blackjack.hit": "Ещё",
				"blackjack.stand": "Хватит",
				"highlow.title": "Больше или меньше",
				"highlow.streak": "Серия",
				"highlow.correct": "Верно! Серия {n}",
				"highlow.wrong": "Неверно",
				"highlow.betDraw": "Ставка 1 и карта",
				"highlow.higher": "Больше ↑",
				"highlow.lower": "Меньше ↓",
				"war.title": "Война · {rounds} раундов",
				"war.dealer": "Соперник",
				"war.progress": "{n}/{total}",
				"war.won": "Вы выиграли!",
				"war.drawCard": "Взять карту",
				"catclick.total": "Всего",
				"catclick.perClick": "За клик",
				"catclick.upgrade": "Улучшить (стоит {cost})",
				"catclick.hint": "Кликайте {emoji} для накопления; улучшение повышает выход за клик",
				"ttt.title": "Крестики-нолики {size}×{size}",
				"ttt.turn": "Ход {turn}",
				"ttt.winner": "{winner} победил",
				"ttt.hintAi": "против ИИ (случайно)",
				"ttt.hintPvp": "Два игрока",
				"ttt.winLen": "{n} подряд",
				"memory.title": "Мемори · {pairs} пар",
				"memory.matchedLabel": "Совпало",
				"memory.done": "Выполнено за {n} ходов",
				"simon.title": "Саймон",
				"simon.roundsLabel": "Раунды",
				"simon.won": "Все {n} раундов пройдены!",
				"simon.lost": "Провал на раунде {n}",
				"simon.memorize": "Запомните последовательность…",
				"simon.tap": "Нажимайте по порядку",
				"lights.title": "Свет вон {size}×{size}",
				"slide.title": "Пятнашки {size}×{size}",
				"peg.title": "Солитер {size}×{size}",
				"peg.perfect": "Идеально! Осталась одна",
				"peg.hint": "Выберите колышек и перепрыгните через соседний в пустое отверстие",
				"mastermind.title": "Мастермайнд · {length} ячеек, {colors} цветов",
				"mastermind.hintRow": "Чёрных {black} · Белых {white}",
				"mastermind.clickColor": "Кликните, чтобы сменить цвет",
				"mastermind.won": "Разгадано за {n} попыток!",
				"mastermind.lost": "Провал! Ответ {answer}",
				"mastermind.legend": "Чёрный=цвет и место верны · Белый=цвет верен, место нет",
				"twentyfour.title": "Игра 24",
				"twentyfour.result": "{correct}/{total} раундов",
				"twentyfour.progress": "24 {n}/{total}",
				"twentyfour.correct": "Верно!",
				"twentyfour.placeholder": "напр. (3+3)*8/2",
				"water.title": "Переливание · цель {target}л",
				"water.fill": "Наполнить",
				"water.empty": "Опустошить",
				"water.selected": "Выбран сосуд {sel} ({cap}л)",
				"water.infeasible": "Эта конфигурация не может отмерить цель; выберите другую головоломку",
				"water.hint": "Сначала выберите сосуд-источник, затем цель для перелива; или Наполнить / Опустошить выбранный",
				"hanoi.title": "Ханойская башня · {disks} дисков",
				"hanoi.optimal": "Минимум",
				"hanoi.done": "Выполнено за {n} ходов (минимум {min})",
				"connect4.title": "Четыре в ряд {cols}×{rows}",
				"connect4.red": "Красный",
				"connect4.yellow": "Жёлтый",
				"connect4.turn": "Ход {color}",
				"connect4.winner": "{color} победил",
				"knight.title": "Обход коня {size}×{size}",
				"knight.visited": "Пройдено",
				"knight.done": "Обход завершён!",
				"knight.hint": "Кликните стартовую клетку и пройдите все клетки ходом коня (буква Г)",
				"mines.title": "Сапёр · {mines} мин",
				"mines.flagsLabel": "Флаги",
				"mines.won": "Очищено!",
				"mines.lost": "Бум!",
				"mines.hint": "ЛКМ открыть · ПКМ флаг",
				"sudoku.title": "Судоку {size}×{size}",
				"sudoku.erase": "Стереть",
				"nonogram.title": "Японская головоломка {size}×{size}",
				"nonogram.hint": "Кликайте для цикла: пусто → закрашено → отметка",
				"game2048.title": "2048 · достигните {target}",
				"game2048.won": "Достигнуто {target}!",
				"game2048.over": "Нет ходов",
				"nqueens.title": "{size} ферзей",
				"nqueens.placed": "Расставлено",
				"nqueens.hint": "Расставьте {n} ферзей, не атакующих друг друга",
				"pathfind.title": "Путь в один росчерк · {length} клеток",
				"pathfind.done": "Готово! Все {n} клеток в одну линию",
				"pathfind.stuck": "Доступных клеток нет — откатите пару шагов или сбросьте",
				"pathfind.hint": "Начните где угодно, пройдите {length} клеток без повторов; светлые — следующие ходы",
				"snake.title": "Змейка {size}×{size}",
				"snake.over": "Игра окончена! Счёт {score}",
				"breakout.title": "Арканоид",
				"breakout.livesLabel": "Жизни",
				"breakout.over": "Игра окончена! {score} очков",
				"breakout.won": "Пройдено! {score} очков",
				"breakout.hint": "Мышь управляет ракеткой · или ← →",
				"pong.title": "Понг",
				"arcade.best": "Лучший",
				"pong.done": "Мяч продержался {score} раз",
				"flappy.title": "Флэппи",
				"flappy.hint": "Клик по холсту или пробел — полёт",
				"dodge.title": "Уклонение {size}×{size}",
				"dodge.over": "Счёт {score}",
				"dino.title": "Динозаврик",
				"dino.hint": "Кликните или пробел — прыжок",
				"asteroids.title": "Астероиды",
				"asteroids.timeLabel": "Время",
				"asteroids.survived": "Выжил {time} с",
				"asteroids.hint": "↑ тяга · ← → руль · пробел старт",
				"maze.title": "Лабиринт {size}×{size}",
				"maze.done": "Вышел! {n} шагов",
				"colorseq.title": "Цветовая последовательность · {length}",
				"colorseq.memorize": "Запомните…",
				"colorseq.input": "Ввод {n}/{total}",
				"colorseq.failed": "Провал",
				"colorseq.wrong": "Неверно!",
				"colorseq.passed": "Пройдено!",
				"catch.title": "Ловля",
				"catch.timeUp": "Время вышло! {score} очков",
				"arcade.crashed": "Крушение! {score} очков"
			},
			it: {
				"menu.title": "🎮 Giochi divertenti",
				"menu.dismiss": "Chiudi",
				"menu.back": "Menu",
				"menu.expandAll": "Espandi tutto",
				"menu.collapseAll": "Comprimi tutto",
				"menu.empty": "Nessun gioco disponibile",
				"wordle.won": "Indovinato!",
				"wordle.answer": "Risposta: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Scambia due tessere adiacenti · allinea 3 per eliminarle",
				"webframe.openExternal": "Apri in una nuova scheda",
				"webframe.sectionTitle": "Pagine web personalizzate",
				"webframe.namePlaceholder": "Nome (es. 2048)",
				"webframe.urlPlaceholder": "URL (es. play2048.co)",
				"webframe.add": "Aggiungi",
				"webframe.deleteAria": "Elimina {name}",
				"common.close": "Chiudi",
				"common.replay": "Rigioca",
				"common.start": "Inizia",
				"common.reset": "Reimposta",
				"common.submit": "Invia",
				"common.giveUp": "Arrenditi",
				"common.clear": "Cancella",
				"common.nextQuestion": "Domanda successiva",
				"common.viewResult": "Vedi i risultati",
				"common.pause": "Pausa",
				"common.undo": "Annulla",
				"common.new": "Nuovo turno",
				"common.guess": "Indovina",
				"common.roll": "Lancia",
				"common.done": "Fatto",
				"common.score": "Punteggio",
				"common.moves": "Mosse",
				"common.remaining": "Rimanenti",
				"common.hits": "Colpi",
				"common.current": "Attuale",
				"common.best": "Migliore",
				"common.total": "Totale",
				"common.balance": "Saldo",
				"common.you": "Tu",
				"common.dealer": "Banco",
				"common.draw": "Pareggio",
				"common.target": "Obiettivo",
				"common.broke": "Fallito!",
				"common.doneElapsed": "Fatto! {s}s",
				"common.doneMoves": "Fatto! {n} mosse",
				"common.complete": "Completato!",
				"common.revealAnswer": "La risposta è {answer}",
				"common.yourAnswer": "La tua risposta",
				"common.nextOne": "Avanti",
				"common.correctLabel": "giusto",
				"clicker.title": "Clicca {target} volte",
				"clicker.click": "Cliccami!",
				"reaction.title": "Reazione",
				"reaction.round": "Turno {round}/{total} · clicca per iniziare",
				"reaction.waiting": "Aspetta il verde…",
				"reaction.go": "Ora!",
				"reaction.tooEarly": "Troppo presto! Clicca per riprovare",
				"reaction.avg": "Media {avg}ms",
				"reaction.roundsList": "Turni: ",
				"reaction.hint": "Clicca appena diventa verde; cliccare sul rosso è un errore",
				"aim.title": "Mira a {target} bersagli",
				"whack.title": "Colpisci la Talpa",
				"whack.timeUp": "Tempo scaduto! Punteggio {score}",
				"bubble.title": "Pellicola a bolle {size}×{size}",
				"bubble.popped": "Scoppiate",
				"bubble.allDone": "Tutte scoppiate! Soddisfacente~",
				"etch.title": "Lavagna {size}×{size}",
				"pixel.title": "Pixel art {size}×{size}",
				"numguess.title": "Indovina il numero {min}-{max}",
				"numguess.enterNumber": "Inserisci un numero",
				"numguess.range": "Intervallo {min}-{max}",
				"numguess.tooSmall": "{g} è troppo piccolo",
				"numguess.tooBig": "{g} è troppo grande",
				"numguess.won": "Indovinato! La risposta è {answer} ({n} tentativi)",
				"numguess.guessed": "Tentativi",
				"math.opAdd": "Addizione",
				"math.opSub": "Sottrazione",
				"math.opMul": "Moltiplicazione",
				"math.opDiv": "Divisione",
				"math.title": "Quiz {op}",
				"math.result": "{correct} su {total} corrette",
				"math.progress": "Domanda {n}/{total}",
				"trivia.history": "Storia",
				"trivia.science": "Scienza",
				"trivia.geography": "Geografia",
				"trivia.sports": "Sport",
				"trivia.movies": "Film",
				"trivia.literature": "Letteratura",
				"trivia.codebase": "Codebase",
				"trivia.title": "Quiz {cat}",
				"trivia.result": "{total} domande, {score} corrette",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Impiccato",
				"hangman.won": "Indovinato!",
				"scramble.title": "Parole scompigliate",
				"scramble.correct": "Giusto! {answer}",
				"typing.title": "Test di digitazione",
				"typing.done": "Fatto! Media {avg} P/M",
				"typing.segments": "Brani: ",
				"typing.progress": "Brano {n}/{total}",
				"typing.hint": "Digita il testo sopra (maiuscole/minuscole)",
				"stroop.red": "Rosso",
				"stroop.green": "Verde",
				"stroop.blue": "Blu",
				"stroop.yellow": "Giallo",
				"stroop.purple": "Viola",
				"stroop.orange": "Arancione",
				"stroop.titleWord": "Stroop: leggi la parola",
				"stroop.titleColor": "Stroop: di' il colore",
				"stroop.progress": "Turno {n}/{total}",
				"stroop.result": "{score}/{total} turni",
				"stroop.hintWord": "Clicca il significato della parola",
				"stroop.hintColor": "Clicca il colore mostrato della parola",
				"riddle.title": "Indovinelli",
				"riddle.result": "{score} giuste",
				"riddle.progress": "N. {n}",
				"riddle.revealed": "Risposta: {a}",
				"coin.title": "Serie di monete {target}",
				"coin.heads": "Testa",
				"coin.tails": "Croce",
				"coin.won": "Serie di {target} raggiunta!",
				"coin.hint": "Indovinare prolunga la serie; sbagliare azzera",
				"dice.title": "{count} dadi · {target} punti",
				"dice.rollsLabel": "Lanci",
				"dice.won": "{target} punti raggiunti!",
				"spinner.title": "Ruota · {segments} settori",
				"spinner.hit": "Centro! {n}",
				"spinner.landed": "Fermato su {landed}; obiettivo {target}",
				"spinner.spinning": "Gira…",
				"spinner.spin": "Gira",
				"colorpick.title": "Colore",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} turni",
				"colorpick.word": "Colore",
				"colorpick.hint": "Tocca la casella che corrisponde al colore della parola",
				"slots.title": "Slot",
				"slots.triple": "Tripla! +{win}",
				"slots.smallWin": "Piccola vincita +{win}",
				"slots.again": "Riprova",
				"slots.spinOne": "Scommetti 1 e gira",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Banco ({score})",
				"blackjack.playerScore": "Tu ({score})",
				"blackjack.bust": "Sballato",
				"blackjack.win": "Hai vinto +{n}",
				"blackjack.push": "Pareggio +{n}",
				"blackjack.dealerWins": "Vince il banco",
				"blackjack.betStart": "Scommetti 1 e distribuisci",
				"blackjack.hit": "Carta",
				"blackjack.stand": "Stai",
				"highlow.title": "Alto o Basso",
				"highlow.streak": "Serie",
				"highlow.correct": "Giusto! Serie {n}",
				"highlow.wrong": "Sbagliato",
				"highlow.betDraw": "Scommetti 1 e pesca",
				"highlow.higher": "Più alto ↑",
				"highlow.lower": "Più basso ↓",
				"war.title": "Guerra · {rounds} turni",
				"war.dealer": "Avversario",
				"war.progress": "{n}/{total}",
				"war.won": "Hai vinto!",
				"war.drawCard": "Pesca una carta",
				"catclick.total": "Totale",
				"catclick.perClick": "Per clic",
				"catclick.upgrade": "Migliora (costa {cost})",
				"catclick.hint": "Clicca {emoji} per accumulare; i miglioramenti aumentano il guadagno per clic",
				"ttt.title": "Tris {size}×{size}",
				"ttt.turn": "Turno di {turn}",
				"ttt.winner": "{winner} vince",
				"ttt.hintAi": "contro IA (casuale)",
				"ttt.hintPvp": "Due giocatori",
				"ttt.winLen": "{n} in fila",
				"memory.title": "Memory · {pairs} coppie",
				"memory.matchedLabel": "Trovate",
				"memory.done": "Fatto in {n} mosse",
				"simon.title": "Simon",
				"simon.roundsLabel": "Turni",
				"simon.won": "Tutti i {n} turni superati!",
				"simon.lost": "Fallito al turno {n}",
				"simon.memorize": "Memorizza la sequenza…",
				"simon.tap": "Tocca in ordine",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "Blocco 15 {size}×{size}",
				"peg.title": "Solitaire {size}×{size}",
				"peg.perfect": "Perfetto! Ne resta uno",
				"peg.hint": "Scegli un piolo e salta sopra uno adiacente verso una buca vuota",
				"mastermind.title": "Mastermind · {length} caselle, {colors} colori",
				"mastermind.hintRow": "Nero {black} · Bianco {white}",
				"mastermind.clickColor": "Clicca per cambiare colore",
				"mastermind.won": "Decifrato in {n} tentativi!",
				"mastermind.lost": "Fallito! La risposta è {answer}",
				"mastermind.legend": "Nero=colore e posizione giusti · Bianco=colore giusto, posizione sbagliata",
				"twentyfour.title": "Gioco del 24",
				"twentyfour.result": "{correct}/{total} turni",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Giusto!",
				"twentyfour.placeholder": "es. (3+3)*8/2",
				"water.title": "Versare · obiettivo {target}L",
				"water.fill": "Riempi",
				"water.empty": "Svuota",
				"water.selected": "Bottiglia selezionata {sel} ({cap}L)",
				"water.infeasible": "Questa configurazione non misura l'obiettivo; scegli un'altra sfida",
				"water.hint": "Seleziona la sorgente e poi la destinazione per versare; oppure Riempi / Svuota sulla bottiglia selezionata",
				"hanoi.title": "Torre di Hanoi · {disks} dischi",
				"hanoi.optimal": "Ottimo",
				"hanoi.done": "Fatto in {n} mosse (ottimo {min})",
				"connect4.title": "Forza 4 {cols}×{rows}",
				"connect4.red": "Rosso",
				"connect4.yellow": "Giallo",
				"connect4.turn": "Turno di {color}",
				"connect4.winner": "{color} vince",
				"knight.title": "Giro del cavallo {size}×{size}",
				"knight.visited": "Visitate",
				"knight.done": "Giro completato!",
				"knight.hint": "Clicca la casella iniziale e copri tutte le caselle a L",
				"mines.title": "Campo minato · {mines} mine",
				"mines.flagsLabel": "Bandiere",
				"mines.won": "Liberato!",
				"mines.lost": "Boom!",
				"mines.hint": "Clic sinistro scopri · clic destro bandiera",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Cancella",
				"nonogram.title": "Nonogramma {size}×{size}",
				"nonogram.hint": "Clic per scorrere: vuoto → pieno → segnato",
				"game2048.title": "2048 · raggiungi {target}",
				"game2048.won": "Raggiunto {target}!",
				"game2048.over": "Nessuna mossa",
				"nqueens.title": "{size} regine",
				"nqueens.placed": "Piazzate",
				"nqueens.hint": "Piazza {n} regine che non si attaccano a vicenda",
				"pathfind.title": "Percorso a tratto unico · {length} caselle",
				"pathfind.done": "Fatto! Tutte le {n} caselle collegate in una linea",
				"pathfind.stuck": "Nessuna casella raggiungibile — torna indietro di qualche passo o reimposta",
				"pathfind.hint": "Inizia ovunque, percorri {length} caselle senza ripetizioni; le caselle chiare sono le prossime mosse",
				"snake.title": "Serpente {size}×{size}",
				"snake.over": "Game over! Punteggio {score}",
				"breakout.title": "Breakout",
				"breakout.livesLabel": "Vite",
				"breakout.over": "Game over! {score} punti",
				"breakout.won": "Liberato! {score} punti",
				"breakout.hint": "Il mouse controlla la racchetta · o ← →",
				"pong.title": "Pong",
				"arcade.best": "Record",
				"pong.done": "Palla tenuta in vita {score} volte",
				"flappy.title": "Flappy",
				"flappy.hint": "Clicca il canvas o Spazio per volare",
				"dodge.title": "Schiva {size}×{size}",
				"dodge.over": "Punteggio {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Clicca o Spazio per saltare",
				"asteroids.title": "Asteroide",
				"asteroids.timeLabel": "Tempo",
				"asteroids.survived": "Sopravvissuto {time} s",
				"asteroids.hint": "↑ spinta · ← → sterzo · Spazio per iniziare",
				"maze.title": "Labirinto {size}×{size}",
				"maze.done": "Uscito! {n} passi",
				"colorseq.title": "Sequenza di colori · {length}",
				"colorseq.memorize": "Memorizza…",
				"colorseq.input": "Inserisci {n}/{total}",
				"colorseq.failed": "Fallito",
				"colorseq.wrong": "Sbagliato!",
				"colorseq.passed": "Superato!",
				"catch.title": "Cattura",
				"catch.timeUp": "Tempo scaduto! {score} punti",
				"arcade.crashed": "Schianto! {score} punti"
			},
			nl: {
				"menu.title": "🎮 Speelse Spellen",
				"menu.dismiss": "Sluiten",
				"menu.back": "Menu",
				"menu.expandAll": "Alles uitvouwen",
				"menu.collapseAll": "Alles invouwen",
				"menu.empty": "Geen spellen beschikbaar",
				"wordle.won": "Goed geraden!",
				"wordle.answer": "Antwoord: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Twee aangrenzende tegels wisselen · 3 op een rij verdwijnt",
				"webframe.openExternal": "In nieuw tabblad openen",
				"webframe.sectionTitle": "Eigen webpagina's",
				"webframe.namePlaceholder": "Naam (bijv. 2048)",
				"webframe.urlPlaceholder": "URL (bijv. play2048.co)",
				"webframe.add": "Toevoegen",
				"webframe.deleteAria": "{name} verwijderen",
				"common.close": "Sluiten",
				"common.replay": "Opnieuw",
				"common.start": "Start",
				"common.reset": "Resetten",
				"common.submit": "Verzenden",
				"common.giveUp": "Opgeven",
				"common.clear": "Wissen",
				"common.nextQuestion": "Volgende vraag",
				"common.viewResult": "Resultaat bekijken",
				"common.pause": "Pauze",
				"common.undo": "Ongedaan maken",
				"common.new": "Nieuwe ronde",
				"common.guess": "Raad",
				"common.roll": "Gooien",
				"common.done": "Klaar",
				"common.score": "Score",
				"common.moves": "Zetten",
				"common.remaining": "Over",
				"common.hits": "Raken",
				"common.current": "Huidig",
				"common.best": "Beste",
				"common.total": "Totaal",
				"common.balance": "Saldo",
				"common.you": "Jij",
				"common.dealer": "Dealer",
				"common.draw": "Gelijkspel",
				"common.target": "Doel",
				"common.broke": "Failliet!",
				"common.doneElapsed": "Klaar! {s}s",
				"common.doneMoves": "Klaar! {n} zetten",
				"common.complete": "Voltooid!",
				"common.revealAnswer": "Het antwoord is {answer}",
				"common.yourAnswer": "Jouw antwoord",
				"common.nextOne": "Volgende",
				"common.correctLabel": "goed",
				"clicker.title": "Klik {target} keer",
				"clicker.click": "Klik op mij!",
				"reaction.title": "Reactie",
				"reaction.round": "Ronde {round}/{total} · klik om te starten",
				"reaction.waiting": "Wacht op groen…",
				"reaction.go": "Nu!",
				"reaction.tooEarly": "Te vroeg! Klik om opnieuw te proberen",
				"reaction.avg": "Gemiddeld {avg}ms",
				"reaction.roundsList": "Rondes: ",
				"reaction.hint": "Klik zodra het groen wordt; klikken tijdens rood is een overtreding",
				"aim.title": "Mik op {target} doelen",
				"whack.title": "Klets de Mol",
				"whack.timeUp": "Tijd om! Score {score}",
				"bubble.title": "Noppenzak {size}×{size}",
				"bubble.popped": "Geknapt",
				"bubble.allDone": "Alles geknapt! Bevredigend~",
				"etch.title": "Tekentafel {size}×{size}",
				"pixel.title": "Pixelkunst {size}×{size}",
				"numguess.title": "Raad het getal {min}-{max}",
				"numguess.enterNumber": "Voer een getal in",
				"numguess.range": "Bereik {min}-{max}",
				"numguess.tooSmall": "{g} is te klein",
				"numguess.tooBig": "{g} is te groot",
				"numguess.won": "Goed! Het antwoord is {answer} ({n} pogingen)",
				"numguess.guessed": "Pogingen",
				"math.opAdd": "Optellen",
				"math.opSub": "Aftrekken",
				"math.opMul": "Vermenigvuldigen",
				"math.opDiv": "Delen",
				"math.title": "{op}-quiz",
				"math.result": "{correct} van {total} goed",
				"math.progress": "Vraag {n}/{total}",
				"trivia.history": "Geschiedenis",
				"trivia.science": "Wetenschap",
				"trivia.geography": "Aardrijkskunde",
				"trivia.sports": "Sport",
				"trivia.movies": "Films",
				"trivia.literature": "Literatuur",
				"trivia.codebase": "Codebasis",
				"trivia.title": "{cat}-quiz",
				"trivia.result": "{total} vragen, {score} goed",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Galgje",
				"hangman.won": "Goed geraden!",
				"scramble.title": "Woordhusseling",
				"scramble.correct": "Goed! {answer}",
				"typing.title": "Typtest",
				"typing.done": "Klaar! Gemiddeld {avg} WPM",
				"typing.segments": "Stukken: ",
				"typing.progress": "Stuk {n}/{total}",
				"typing.hint": "Typ de tekst hierboven (hoofdletters tellen)",
				"stroop.red": "Rood",
				"stroop.green": "Groen",
				"stroop.blue": "Blauw",
				"stroop.yellow": "Geel",
				"stroop.purple": "Paars",
				"stroop.orange": "Oranje",
				"stroop.titleWord": "Stroop: lees het woord",
				"stroop.titleColor": "Stroop: noem de kleur",
				"stroop.progress": "Ronde {n}/{total}",
				"stroop.result": "{score}/{total} rondes",
				"stroop.hintWord": "Klik de betekenis van het woord",
				"stroop.hintColor": "Klik de weergegeven kleur van het woord",
				"riddle.title": "Raadsels",
				"riddle.result": "{score} goed",
				"riddle.progress": "Nr. {n}",
				"riddle.revealed": "Antwoord: {a}",
				"coin.title": "Muntreeks {target}",
				"coin.heads": "Kop",
				"coin.tails": "Munt",
				"coin.won": "Reeks van {target} gehaald!",
				"coin.hint": "Goed raden verlengt de reeks; fout zet terug op nul",
				"dice.title": "{count} dobbelstenen · {target} punten",
				"dice.rollsLabel": "Worpen",
				"dice.won": "{target} punten gehaald!",
				"spinner.title": "Wiel · {segments} sectoren",
				"spinner.hit": "Geraakt! {n}",
				"spinner.landed": "Gestopt op {landed}; doel {target}",
				"spinner.spinning": "Draait…",
				"spinner.spin": "Draaien",
				"colorpick.title": "Kleurenmatch",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} rondes",
				"colorpick.word": "Kleur",
				"colorpick.hint": "Tik de kleur die overeenkomt met de kleur van het woord",
				"slots.title": "Gokkast",
				"slots.triple": "Drie op rij! +{win}",
				"slots.smallWin": "Kleine winst +{win}",
				"slots.again": "Nog een keer",
				"slots.spinOne": "Inzet 1 & draai",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Dealer ({score})",
				"blackjack.playerScore": "Jij ({score})",
				"blackjack.bust": "Over de 21",
				"blackjack.win": "Jij wint +{n}",
				"blackjack.push": "Gelijkspel +{n}",
				"blackjack.dealerWins": "Dealer wint",
				"blackjack.betStart": "Inzet 1 & deal",
				"blackjack.hit": "Kaart",
				"blackjack.stand": "Passen",
				"highlow.title": "Hoger of Lager",
				"highlow.streak": "Reeks",
				"highlow.correct": "Goed! Reeks {n}",
				"highlow.wrong": "Fout",
				"highlow.betDraw": "Inzet 1 & trek",
				"highlow.higher": "Hoger ↑",
				"highlow.lower": "Lager ↓",
				"war.title": "Oorlog · {rounds} rondes",
				"war.dealer": "Tegenstander",
				"war.progress": "{n}/{total}",
				"war.won": "Jij wint!",
				"war.drawCard": "Kaart trekken",
				"catclick.total": "Totaal",
				"catclick.perClick": "Per klik",
				"catclick.upgrade": "Upgrade (kost {cost})",
				"catclick.hint": "Klik {emoji} om op te stapelen; upgrades verhogen opbrengst per klik",
				"ttt.title": "Boter, kaas en eieren {size}×{size}",
				"ttt.turn": "Beurt {turn}",
				"ttt.winner": "{winner} wint",
				"ttt.hintAi": "tegen AI (willekeurig)",
				"ttt.hintPvp": "Twee spelers",
				"ttt.winLen": "{n} op rij",
				"memory.title": "Memory · {pairs} paren",
				"memory.matchedLabel": "Gevonden",
				"memory.done": "Klaar in {n} zetten",
				"simon.title": "Simon",
				"simon.roundsLabel": "Rondes",
				"simon.won": "Alle {n} rondes gehaald!",
				"simon.lost": "Gefaald in ronde {n}",
				"simon.memorize": "Onthoud de volgorde…",
				"simon.tap": "Tik in volgorde",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "15-puzzel {size}×{size}",
				"peg.title": "Peg Solitaire {size}×{size}",
				"peg.perfect": "Perfect! Eén over",
				"peg.hint": "Kies een pin en spring over een aangrenzende pin naar een leeg gat",
				"mastermind.title": "Mastermind · {length} posities, {colors} kleuren",
				"mastermind.hintRow": "Zwart {black} · Wit {white}",
				"mastermind.clickColor": "Klik om van kleur te wisselen",
				"mastermind.won": "Gekraakt in {n} pogingen!",
				"mastermind.lost": "Gefaald! Het antwoord is {answer}",
				"mastermind.legend": "Zwart=kleur en plek goed · Wit=kleur goed, plek fout",
				"twentyfour.title": "24-spel",
				"twentyfour.result": "{correct}/{total} rondes",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Goed!",
				"twentyfour.placeholder": "bijv. (3+3)*8/2",
				"water.title": "Overgieten · doel {target}L",
				"water.fill": "Vullen",
				"water.empty": "Legen",
				"water.selected": "Geselecteerde kan {sel} ({cap}L)",
				"water.infeasible": "Deze opstelling kan het doel niet afmeten; kies een andere puzzel",
				"water.hint": "Kies eerst de bronkan en dan de doelkan om over te gieten; of Vul / Leeg op de geselecteerde kan",
				"hanoi.title": "Torens van Hanoi · {disks} schijven",
				"hanoi.optimal": "Minimaal",
				"hanoi.done": "Klaar in {n} zetten (minimaal {min})",
				"connect4.title": "Vier op een rij {cols}×{rows}",
				"connect4.red": "Rood",
				"connect4.yellow": "Geel",
				"connect4.turn": "Beurt {color}",
				"connect4.winner": "{color} wint",
				"knight.title": "Paardenroute {size}×{size}",
				"knight.visited": "Bezocht",
				"knight.done": "Route voltooid!",
				"knight.hint": "Klik een startvak en loop alle vakken in L-vormen",
				"mines.title": "Mijnenveger · {mines} mijnen",
				"mines.flagsLabel": "Vlaggen",
				"mines.won": "Opgelost!",
				"mines.lost": "Boem!",
				"mines.hint": "Linksklik onthult · rechtsklik vlag",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Wissen",
				"nonogram.title": "Nonogram {size}×{size}",
				"nonogram.hint": "Klik om te wisselen: leeg → gevuld → gemarkeerd",
				"game2048.title": "2048 · bereik {target}",
				"game2048.won": "{target} bereikt!",
				"game2048.over": "Geen zetten meer",
				"nqueens.title": "{size} koninginnen",
				"nqueens.placed": "Geplaatst",
				"nqueens.hint": "Plaats {n} koninginnen die elkaar niet aanvallen",
				"pathfind.title": "Eén-streekpad · {length} vakken",
				"pathfind.done": "Klaar! Alle {n} vakken in één lijn",
				"pathfind.stuck": "Geen bereikbare vakken — ga een paar stappen terug of reset",
				"pathfind.hint": "Start overal, loop alle {length} vakken zonder herhaling; lichte vakken zijn de volgende zetten",
				"snake.title": "Slang {size}×{size}",
				"snake.over": "Game over! Score {score}",
				"breakout.title": "Breakout",
				"breakout.livesLabel": "Levens",
				"breakout.over": "Game over! {score} punten",
				"breakout.won": "Opgelost! {score} punten",
				"breakout.hint": "Muis bestuurt het peddel · of ← →",
				"pong.title": "Pong",
				"arcade.best": "Hoogste",
				"pong.done": "Bal {score} keer in leven gehouden",
				"flappy.title": "Flappy",
				"flappy.hint": "Klik op het canvas of Spatie om te vliegen",
				"dodge.title": "Ontwijken {size}×{size}",
				"dodge.over": "Score {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Klik of Spatie om te springen",
				"asteroids.title": "Asteroïden",
				"asteroids.timeLabel": "Tijd",
				"asteroids.survived": "{time}s overleefd",
				"asteroids.hint": "↑ stuwkracht · ← → sturen · Spatie om te starten",
				"maze.title": "Doolhof {size}×{size}",
				"maze.done": "Klaar! {n} stappen",
				"colorseq.title": "Kleurvolgorde · {length}",
				"colorseq.memorize": "Onthoud…",
				"colorseq.input": "Voer {n}/{total} in",
				"colorseq.failed": "Gefaald",
				"colorseq.wrong": "Fout!",
				"colorseq.passed": "Geslaagd!",
				"catch.title": "Vangen",
				"catch.timeUp": "Tijd om! {score} punten",
				"arcade.crashed": "Gecrasht! {score} punten"
			},
			sv: {
				"menu.title": "🎮 Lekfulla Spel",
				"menu.dismiss": "Stäng",
				"menu.back": "Meny",
				"menu.expandAll": "Expandera alla",
				"menu.collapseAll": "Kollapsa alla",
				"menu.empty": "Inga spel tillgängliga",
				"wordle.won": "Rätt!",
				"wordle.answer": "Svar: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Byt två intilliggande brickor · 3 i rad försvinner",
				"webframe.openExternal": "Öppna i ny flik",
				"webframe.sectionTitle": "Egna webbsidor",
				"webframe.namePlaceholder": "Namn (t.ex. 2048)",
				"webframe.urlPlaceholder": "URL (t.ex. play2048.co)",
				"webframe.add": "Lägg till",
				"webframe.deleteAria": "Ta bort {name}",
				"common.close": "Stäng",
				"common.replay": "Spela igen",
				"common.start": "Starta",
				"common.reset": "Återställ",
				"common.submit": "Skicka",
				"common.giveUp": "Ge upp",
				"common.clear": "Rensa",
				"common.nextQuestion": "Nästa fråga",
				"common.viewResult": "Se resultat",
				"common.pause": "Paus",
				"common.undo": "Ångra",
				"common.new": "Ny omgång",
				"common.guess": "Gissa",
				"common.roll": "Kasta",
				"common.done": "Klart",
				"common.score": "Poäng",
				"common.moves": "Drag",
				"common.remaining": "Kvar",
				"common.hits": "Träffar",
				"common.current": "Nuvarande",
				"common.best": "Bästa",
				"common.total": "Totalt",
				"common.balance": "Saldo",
				"common.you": "Du",
				"common.dealer": "Croupier",
				"common.draw": "Oavgjort",
				"common.target": "Mål",
				"common.broke": "Bankrutt!",
				"common.doneElapsed": "Klart! Tog {s}s",
				"common.doneMoves": "Klart! {n} drag",
				"common.complete": "Klar!",
				"common.revealAnswer": "Svaret är {answer}",
				"common.yourAnswer": "Ditt svar",
				"common.nextOne": "Nästa",
				"common.correctLabel": "rätt",
				"clicker.title": "Klicka {target} gånger",
				"clicker.click": "Klicka på mig!",
				"reaction.title": "Reaktion",
				"reaction.round": "Omgång {round}/{total} · klicka för att starta",
				"reaction.waiting": "Vänta på grönt…",
				"reaction.go": "Nu!",
				"reaction.tooEarly": "För tidigt! Klicka för att försöka igen",
				"reaction.avg": "Medel {avg}ms",
				"reaction.roundsList": "Omgångar: ",
				"reaction.hint": "Klicka så fort det blir grönt; klick på rött är regelbrott",
				"aim.title": "Sikta på {target} mål",
				"whack.title": "Slå Mullvaden",
				"whack.timeUp": "Tiden slut! Poäng {score}",
				"bubble.title": "Bubbelplast {size}×{size}",
				"bubble.popped": "Knapade",
				"bubble.allDone": "Allt knapat! Tillfredsställande~",
				"etch.title": "Ritplatta {size}×{size}",
				"pixel.title": "Pixelkonst {size}×{size}",
				"numguess.title": "Gissa talet {min}-{max}",
				"numguess.enterNumber": "Ange ett tal",
				"numguess.range": "Intervall {min}-{max}",
				"numguess.tooSmall": "{g} är för litet",
				"numguess.tooBig": "{g} är för stort",
				"numguess.won": "Rätt! Svaret är {answer} ({n} försök)",
				"numguess.guessed": "Gissningar",
				"math.opAdd": "Addition",
				"math.opSub": "Subtraktion",
				"math.opMul": "Multiplikation",
				"math.opDiv": "Division",
				"math.title": "{op}-quiz",
				"math.result": "{correct} av {total} rätt",
				"math.progress": "Fråga {n}/{total}",
				"trivia.history": "Historia",
				"trivia.science": "Vetenskap",
				"trivia.geography": "Geografi",
				"trivia.sports": "Sport",
				"trivia.movies": "Filmer",
				"trivia.literature": "Litteratur",
				"trivia.codebase": "Kodbas",
				"trivia.title": "{cat}-quiz",
				"trivia.result": "{total} frågor, {score} rätt",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Hänga gubbe",
				"hangman.won": "Rätt!",
				"scramble.title": "Ordtrassel",
				"scramble.correct": "Rätt! {answer}",
				"typing.title": "Skrivtest",
				"typing.done": "Klart! Medel {avg} WPM",
				"typing.segments": "Avsnitt: ",
				"typing.progress": "Avsnitt {n}/{total}",
				"typing.hint": "Skriv texten ovan (skiftlägeskänsligt)",
				"stroop.red": "Röd",
				"stroop.green": "Grön",
				"stroop.blue": "Blå",
				"stroop.yellow": "Gul",
				"stroop.purple": "Lila",
				"stroop.orange": "Orange",
				"stroop.titleWord": "Stroop: läs ordet",
				"stroop.titleColor": "Stroop: säg färgen",
				"stroop.progress": "Omgång {n}/{total}",
				"stroop.result": "{score}/{total} omgångar",
				"stroop.hintWord": "Klicka ordets betydelse",
				"stroop.hintColor": "Klicka ordets visade färg",
				"riddle.title": "Gåtor",
				"riddle.result": "{score} rätt",
				"riddle.progress": "Nr {n}",
				"riddle.revealed": "Svar: {a}",
				"coin.title": "Mystserie {target}",
				"coin.heads": "Krona",
				"coin.tails": "Klave",
				"coin.won": "Serie på {target} uppnådd!",
				"coin.hint": "Rätt gissning förlänger serien; fel nollställer",
				"dice.title": "{count} tärningar · {target} poäng",
				"dice.rollsLabel": "Kast",
				"dice.won": "{target} poäng uppnådda!",
				"spinner.title": "Hjul · {segments} sektorer",
				"spinner.hit": "Träff! {n}",
				"spinner.landed": "Stannade på {landed}; mål {target}",
				"spinner.spinning": "Snurrar…",
				"spinner.spin": "Snurra",
				"colorpick.title": "Färgmatchning",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} omgångar",
				"colorpick.word": "Färg",
				"colorpick.hint": "Tryck på färg som matchar ordets färg",
				"slots.title": "Enarmad bandit",
				"slots.triple": "Trippel! +{win}",
				"slots.smallWin": "Liten vinst +{win}",
				"slots.again": "Försök igen",
				"slots.spinOne": "Satsa 1 & snurra",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Croupier ({score})",
				"blackjack.playerScore": "Du ({score})",
				"blackjack.bust": "Över 21",
				"blackjack.win": "Du vann +{n}",
				"blackjack.push": "Oavgjort +{n}",
				"blackjack.dealerWins": "Croupier vinner",
				"blackjack.betStart": "Satsa 1 & dela",
				"blackjack.hit": "Kort",
				"blackjack.stand": "Stanna",
				"highlow.title": "Högre eller Lägre",
				"highlow.streak": "Serie",
				"highlow.correct": "Rätt! Serie {n}",
				"highlow.wrong": "Fel",
				"highlow.betDraw": "Satsa 1 & dra",
				"highlow.higher": "Högre ↑",
				"highlow.lower": "Lägre ↓",
				"war.title": "Krig · {rounds} omgångar",
				"war.dealer": "Motståndare",
				"war.progress": "{n}/{total}",
				"war.won": "Du vann!",
				"war.drawCard": "Dra kort",
				"catclick.total": "Totalt",
				"catclick.perClick": "Per klick",
				"catclick.upgrade": "Uppgradera (kostar {cost})",
				"catclick.hint": "Klicka {emoji} för att samla; uppgraderingar ökar avkastning per klick",
				"ttt.title": "Tre i rad {size}×{size}",
				"ttt.turn": "{turn} tur",
				"ttt.winner": "{winner} vinner",
				"ttt.hintAi": "mot AI (slump)",
				"ttt.hintPvp": "Två spelare",
				"ttt.winLen": "{n} i rad",
				"memory.title": "Memory · {pairs} par",
				"memory.matchedLabel": "Hittade",
				"memory.done": "Klart på {n} drag",
				"simon.title": "Simon",
				"simon.roundsLabel": "Omgångar",
				"simon.won": "Klarade alla {n} omgångar!",
				"simon.lost": "Misslyckades på omgång {n}",
				"simon.memorize": "Memorera sekvensen…",
				"simon.tap": "Tryck i ordning",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "15-pussel {size}×{size}",
				"peg.title": "Peg Solitaire {size}×{size}",
				"peg.perfect": "Perfekt! En kvar",
				"peg.hint": "Välj en pinne och hoppa över en intilliggande till ett tomt hål",
				"mastermind.title": "Mastermind · {length} platser, {colors} färger",
				"mastermind.hintRow": "Svart {black} · Vit {white}",
				"mastermind.clickColor": "Klicka för att byta färg",
				"mastermind.won": "Knäckt på {n} försök!",
				"mastermind.lost": "Misslyckades! Svaret är {answer}",
				"mastermind.legend": "Svart=rätt färg och plats · Vit=rätt färg, fel plats",
				"twentyfour.title": "24-spelet",
				"twentyfour.result": "{correct}/{total} omgångar",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Rätt!",
				"twentyfour.placeholder": "t.ex. (3+3)*8/2",
				"water.title": "Hällning · mål {target}L",
				"water.fill": "Fyll",
				"water.empty": "Töm",
				"water.selected": "Vald kanna {sel} ({cap}L)",
				"water.infeasible": "Denna uppställning kan inte mäta målet; välj ett annat pussel",
				"water.hint": "Välj först källkanna och sedan målkanna att hälla i; eller Fyll / Töm på vald kanna",
				"hanoi.title": "Tornen i Hanoi · {disks} skivor",
				"hanoi.optimal": "Minimalt",
				"hanoi.done": "Klart på {n} drag (minimalt {min})",
				"connect4.title": "Fyra i rad {cols}×{rows}",
				"connect4.red": "Röd",
				"connect4.yellow": "Gul",
				"connect4.turn": "{color} tur",
				"connect4.winner": "{color} vinner",
				"knight.title": "Springartur {size}×{size}",
				"knight.visited": "Besökta",
				"knight.done": "Turen klar!",
				"knight.hint": "Klicka en startruta, gå sedan alla rutor i L-former",
				"mines.title": "Minsveparen · {mines} minor",
				"mines.flagsLabel": "Flaggor",
				"mines.won": "Klart!",
				"mines.lost": "Boom!",
				"mines.hint": "Vänsterklick öppnar · högerklick flaggar",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Radera",
				"nonogram.title": "Nonogram {size}×{size}",
				"nonogram.hint": "Klicka för att växla: tom → fylld → markerad",
				"game2048.title": "2048 · nå {target}",
				"game2048.won": "{target} nått!",
				"game2048.over": "Inga drag kvar",
				"nqueens.title": "{size} damer",
				"nqueens.placed": "Placerade",
				"nqueens.hint": "Placera {n} damer som inte hotar varandra",
				"pathfind.title": "En-streckig väg · {length} rutor",
				"pathfind.done": "Klart! Alla {n} rutor i en linje",
				"pathfind.stuck": "Inga nåbara rutor — ångra några steg eller återställ",
				"pathfind.hint": "Börja var som helst, gå alla {length} rutor utan upprepning; ljusa rutor är nästa drag",
				"snake.title": "Ormen {size}×{size}",
				"snake.over": "Game over! Poäng {score}",
				"breakout.title": "Breakout",
				"breakout.livesLabel": "Liv",
				"breakout.over": "Game over! {score} poäng",
				"breakout.won": "Klar! {score} poäng",
				"breakout.hint": "Musen styr racketen · eller ← →",
				"pong.title": "Pong",
				"arcade.best": "Högsta",
				"pong.done": "Bollen hölls vid liv {score} gånger",
				"flappy.title": "Flappy",
				"flappy.hint": "Klicka på canvast eller Mellanslag för att flyga",
				"dodge.title": "Dodge {size}×{size}",
				"dodge.over": "Poäng {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Klicka eller Mellanslag för att hoppa",
				"asteroids.title": "Asteroider",
				"asteroids.timeLabel": "Tid",
				"asteroids.survived": "Överlevde {time}s",
				"asteroids.hint": "↑ framdrift · ← → styr · Mellanslag för start",
				"maze.title": "Labyrint {size}×{size}",
				"maze.done": "Ut! {n} steg",
				"colorseq.title": "Färgsekvens · {length}",
				"colorseq.memorize": "Memorera…",
				"colorseq.input": "Ange {n}/{total}",
				"colorseq.failed": "Misslyckades",
				"colorseq.wrong": "Fel!",
				"colorseq.passed": "Klar!",
				"catch.title": "Fånga",
				"catch.timeUp": "Tiden slut! {score} poäng",
				"arcade.crashed": "Krasch! {score} poäng"
			},
			pl: {
				"menu.title": "🎮 Figlarne Gry",
				"menu.dismiss": "Zamknij",
				"menu.back": "Menu",
				"menu.expandAll": "Rozwiń wszystko",
				"menu.collapseAll": "Zwiń wszystko",
				"menu.empty": "Brak dostępnych gier",
				"wordle.won": "Zgadłeś!",
				"wordle.answer": "Odpowiedź: {answer}",
				"match3.title": "Match-3",
				"match3.hint": "Zamień dwie sąsiednie płytki · 3 w rzędzie znika",
				"webframe.openExternal": "Otwórz w nowej karcie",
				"webframe.sectionTitle": "Własne strony internetowe",
				"webframe.namePlaceholder": "Nazwa (np. 2048)",
				"webframe.urlPlaceholder": "URL (np. play2048.co)",
				"webframe.add": "Dodaj",
				"webframe.deleteAria": "Usuń {name}",
				"common.close": "Zamknij",
				"common.replay": "Zagraj ponownie",
				"common.start": "Start",
				"common.reset": "Resetuj",
				"common.submit": "Wyślij",
				"common.giveUp": "Poddaj się",
				"common.clear": "Wyczyść",
				"common.nextQuestion": "Następne pytanie",
				"common.viewResult": "Zobacz wynik",
				"common.pause": "Pauza",
				"common.undo": "Cofnij",
				"common.new": "Nowa runda",
				"common.guess": "Zgadnij",
				"common.roll": "Rzuć",
				"common.done": "Gotowe",
				"common.score": "Wynik",
				"common.moves": "Ruchy",
				"common.remaining": "Pozostało",
				"common.hits": "Trafienia",
				"common.current": "Obecny",
				"common.best": "Najlepszy",
				"common.total": "Razem",
				"common.balance": "Saldo",
				"common.you": "Ty",
				"common.dealer": "Krupier",
				"common.draw": "Remis",
				"common.target": "Cel",
				"common.broke": "Bankrut!",
				"common.doneElapsed": "Gotowe! {s}s",
				"common.doneMoves": "Gotowe! {n} ruchów",
				"common.complete": "Ukończone!",
				"common.revealAnswer": "Odpowiedź to {answer}",
				"common.yourAnswer": "Twoja odpowiedź",
				"common.nextOne": "Dalej",
				"common.correctLabel": "poprawnie",
				"clicker.title": "Kliknij {target} razy",
				"clicker.click": "Kliknij mnie!",
				"reaction.title": "Reakcja",
				"reaction.round": "Runda {round}/{total} · kliknij, aby zacząć",
				"reaction.waiting": "Czekaj na zielony…",
				"reaction.go": "Teraz!",
				"reaction.tooEarly": "Za wcześnie! Kliknij, aby spróbować ponownie",
				"reaction.avg": "Średnia {avg}ms",
				"reaction.roundsList": "Rundy: ",
				"reaction.hint": "Kliknij natychmiast po zmianie na zielony; klik przy czerwonym to błąd",
				"aim.title": "Wyceluj w {target} celów",
				"whack.title": "Kretobójca",
				"whack.timeUp": "Koniec czasu! Wynik {score}",
				"bubble.title": "Folie bąbelkowe {size}×{size}",
				"bubble.popped": "Pęknięte",
				"bubble.allDone": "Wszystko pękło! Satysfakcja~",
				"etch.title": "Tablica rysunkowa {size}×{size}",
				"pixel.title": "Pixel art {size}×{size}",
				"numguess.title": "Zgadnij liczbę {min}-{max}",
				"numguess.enterNumber": "Wpisz liczbę",
				"numguess.range": "Zakres {min}-{max}",
				"numguess.tooSmall": "{g} jest za małe",
				"numguess.tooBig": "{g} jest za duże",
				"numguess.won": "Zgadłeś! Odpowiedź to {answer} ({n} prób)",
				"numguess.guessed": "Próby",
				"math.opAdd": "Dodawanie",
				"math.opSub": "Odejmowanie",
				"math.opMul": "Mnożenie",
				"math.opDiv": "Dzielenie",
				"math.title": "Quiz: {op}",
				"math.result": "{correct} z {total} poprawnych",
				"math.progress": "Pytanie {n}/{total}",
				"trivia.history": "Historia",
				"trivia.science": "Nauka",
				"trivia.geography": "Geografia",
				"trivia.sports": "Sport",
				"trivia.movies": "Filmy",
				"trivia.literature": "Literatura",
				"trivia.codebase": "Baza kodu",
				"trivia.title": "Quiz: {cat}",
				"trivia.result": "{total} pytań, {score} poprawnych",
				"trivia.progress": "{n}/{total}",
				"hangman.title": "Wisielec",
				"hangman.won": "Zgadłeś!",
				"scramble.title": "Pomieszane słowa",
				"scramble.correct": "Dobrze! {answer}",
				"typing.title": "Test pisania",
				"typing.done": "Gotowe! Średnia {avg} WPM",
				"typing.segments": "Fragmenty: ",
				"typing.progress": "Fragment {n}/{total}",
				"typing.hint": "Wpisz tekst powyżej (wielkość liter ma znaczenie)",
				"stroop.red": "Czerwony",
				"stroop.green": "Zielony",
				"stroop.blue": "Niebieski",
				"stroop.yellow": "Żółty",
				"stroop.purple": "Fioletowy",
				"stroop.orange": "Pomarańczowy",
				"stroop.titleWord": "Stroop: przeczytaj słowo",
				"stroop.titleColor": "Stroop: podaj kolor",
				"stroop.progress": "Runda {n}/{total}",
				"stroop.result": "{score}/{total} rund",
				"stroop.hintWord": "Kliknij znaczenie słowa",
				"stroop.hintColor": "Kliknij wyświetlany kolor słowa",
				"riddle.title": "Zagadki",
				"riddle.result": "{score} poprawnych",
				"riddle.progress": "Nr {n}",
				"riddle.revealed": "Odpowiedź: {a}",
				"coin.title": "Seria monet {target}",
				"coin.heads": "Orzeł",
				"coin.tails": "Reszka",
				"coin.won": "Osiągnięto serię {target}!",
				"coin.hint": "Dobry typ przedłuża serię; błąd zeruje",
				"dice.title": "{count} kostki · {target} pkt",
				"dice.rollsLabel": "Rzuty",
				"dice.won": "Osiągnięto {target} pkt!",
				"spinner.title": "Koło · {segments} segmentów",
				"spinner.hit": "Trafienie! {n}",
				"spinner.landed": "Zatrzymał się na {landed}; cel {target}",
				"spinner.spinning": "Kręci się…",
				"spinner.spin": "Zakręć",
				"colorpick.title": "Dopasuj kolor",
				"colorpick.progress": "{n}/{total}",
				"colorpick.result": "{score}/{total} rund",
				"colorpick.word": "Kolor",
				"colorpick.hint": "Dotknij koloru odpowiadającego kolorowi słowa",
				"slots.title": "Jednoręki bandyta",
				"slots.triple": "Trójka! +{win}",
				"slots.smallWin": "Mała wygrana +{win}",
				"slots.again": "Spróbuj ponownie",
				"slots.spinOne": "Postaw 1 i zakręć",
				"blackjack.title": "Blackjack",
				"blackjack.dealerScore": "Krupier ({score})",
				"blackjack.playerScore": "Ty ({score})",
				"blackjack.bust": "Fura",
				"blackjack.win": "Wygrywasz +{n}",
				"blackjack.push": "Remis +{n}",
				"blackjack.dealerWins": "Krupier wygrywa",
				"blackjack.betStart": "Postaw 1 i rozdaj",
				"blackjack.hit": "Dobierz",
				"blackjack.stand": "Stop",
				"highlow.title": "Wyżej czy Niżej",
				"highlow.streak": "Seria",
				"highlow.correct": "Dobrze! Seria {n}",
				"highlow.wrong": "Źle",
				"highlow.betDraw": "Postaw 1 i dobierz",
				"highlow.higher": "Wyżej ↑",
				"highlow.lower": "Niżej ↓",
				"war.title": "Wojna · {rounds} rund",
				"war.dealer": "Przeciwnik",
				"war.progress": "{n}/{total}",
				"war.won": "Wygrywasz!",
				"war.drawCard": "Dobierz kartę",
				"catclick.total": "Razem",
				"catclick.perClick": "Za klik",
				"catclick.upgrade": "Ulepsz (koszt {cost})",
				"catclick.hint": "Klikaj {emoji}, aby gromadzić; ulepszenia zwiększają zysk za klik",
				"ttt.title": "Kółko i krzyżyk {size}×{size}",
				"ttt.turn": "Ruch {turn}",
				"ttt.winner": "{winner} wygrywa",
				"ttt.hintAi": "z AI (losowe)",
				"ttt.hintPvp": "Dwóch graczy",
				"ttt.winLen": "{n} z rzędu",
				"memory.title": "Memory · {pairs} par",
				"memory.matchedLabel": "Znalezione",
				"memory.done": "Ukończone w {n} ruchów",
				"simon.title": "Simon",
				"simon.roundsLabel": "Rundy",
				"simon.won": "Przeszedłeś wszystkie {n} rund!",
				"simon.lost": "Porażka w rundzie {n}",
				"simon.memorize": "Zapamiętaj sekwencję…",
				"simon.tap": "Dotykaj po kolei",
				"lights.title": "Lights Out {size}×{size}",
				"slide.title": "Puzzle 15 {size}×{size}",
				"peg.title": "Soliter {size}×{size}",
				"peg.perfect": "Idealnie! Został jeden",
				"peg.hint": "Wybierz kołek i przeskocz przez sąsiedni do pustego otworu",
				"mastermind.title": "Mastermind · {length} pozycji, {colors} kolorów",
				"mastermind.hintRow": "Czarne {black} · Białe {white}",
				"mastermind.clickColor": "Kliknij, aby zmienić kolor",
				"mastermind.won": "Złamane w {n} próbach!",
				"mastermind.lost": "Porażka! Odpowiedź to {answer}",
				"mastermind.legend": "Czarny=kolor i pozycja dobre · Biały=kolor dobry, pozycja zła",
				"twentyfour.title": "Gra 24",
				"twentyfour.result": "{correct}/{total} rund",
				"twentyfour.progress": "24 Game {n}/{total}",
				"twentyfour.correct": "Dobrze!",
				"twentyfour.placeholder": "np. (3+3)*8/2",
				"water.title": "Przelewanie · cel {target}L",
				"water.fill": "Napełnij",
				"water.empty": "Opróżnij",
				"water.selected": "Wybrany dzban {sel} ({cap}L)",
				"water.infeasible": "Ta konfiguracja nie odmierzy celu; wybierz inną zagadkę",
				"water.hint": "Najpierw wybierz dzban źródłowy, potem docelowy; lub Napełnij / Opróżnij na wybranym",
				"hanoi.title": "Wieże Hanoi · {disks} krążków",
				"hanoi.optimal": "Optymalnie",
				"hanoi.done": "Ukończone w {n} ruchów (optymalnie {min})",
				"connect4.title": "Cztery w rzędzie {cols}×{rows}",
				"connect4.red": "Czerwony",
				"connect4.yellow": "Żółty",
				"connect4.turn": "Ruch {color}",
				"connect4.winner": "{color} wygrywa",
				"knight.title": "Skoczek {size}×{size}",
				"knight.visited": "Odwiedzone",
				"knight.done": "Trasa ukończona!",
				"knight.hint": "Kliknij pole startowe i obejdź wszystkie pola ruchem L",
				"mines.title": "Saper · {mines} min",
				"mines.flagsLabel": "Flagi",
				"mines.won": "Wyczyszczone!",
				"mines.lost": "Bum!",
				"mines.hint": "LPM otwiera · PPM flaga",
				"sudoku.title": "Sudoku {size}×{size}",
				"sudoku.erase": "Wymaż",
				"nonogram.title": "Nonogram {size}×{size}",
				"nonogram.hint": "Klik, aby zmieniać: puste → wypełnione → zaznaczone",
				"game2048.title": "2048 · zdobądź {target}",
				"game2048.won": "Zdobyto {target}!",
				"game2048.over": "Brak ruchów",
				"nqueens.title": "{size} hetmanów",
				"nqueens.placed": "Ustawione",
				"nqueens.hint": "Ustaw {n} hetmanów, które się nie atakują",
				"pathfind.title": "Ścieżka jednego pociągnięcia · {length} pól",
				"pathfind.done": "Gotowe! Wszystkie {n} pól w jednej linii",
				"pathfind.stuck": "Brak dostępnych pól — cofnij kilka kroków lub zresetuj",
				"pathfind.hint": "Zacznij gdziekolwiek, przejdź {length} pól bez powtórzeń; jasne pola to następne ruchy",
				"snake.title": "Wąż {size}×{size}",
				"snake.over": "Koniec gry! Wynik {score}",
				"breakout.title": "Arkanoid",
				"breakout.livesLabel": "Życia",
				"breakout.over": "Koniec gry! {score} pkt",
				"breakout.won": "Czysto! {score} pkt",
				"breakout.hint": "Mysz steruje paletką · lub ← →",
				"pong.title": "Pong",
				"arcade.best": "Najwyższy",
				"pong.done": "Utrzymano piłkę {score} razy",
				"flappy.title": "Flappy",
				"flappy.hint": "Kliknij canvas lub Spację, aby lecieć",
				"dodge.title": "Unik {size}×{size}",
				"dodge.over": "Wynik {score}",
				"dino.title": "Dino Run",
				"dino.hint": "Kliknij lub Spacja, aby skoczyć",
				"asteroids.title": "Asteroidy",
				"asteroids.timeLabel": "Czas",
				"asteroids.survived": "Przetrwałeś {time}s",
				"asteroids.hint": "↑ ciąg · ← → sterowanie · Spacja start",
				"maze.title": "Labirynt {size}×{size}",
				"maze.done": "Wyszedłeś! {n} kroków",
				"colorseq.title": "Sekwencja kolorów · {length}",
				"colorseq.memorize": "Zapamiętaj…",
				"colorseq.input": "Wpisz {n}/{total}",
				"colorseq.failed": "Porażka",
				"colorseq.wrong": "Źle!",
				"colorseq.passed": "Zaliczono!",
				"catch.title": "Złap",
				"catch.timeUp": "Koniec czasu! {score} pkt",
				"arcade.crashed": "Katastrofa! {score} pkt"
			},
			"zh-HK": {
				"menu.title": "🎮 貪玩藍鯨",
				"menu.dismiss": "關閉提醒",
				"menu.back": "選單",
				"menu.expandAll": "全部展開",
				"menu.collapseAll": "全部收埋",
				"menu.empty": "暫無可用遊戲",
				"wordle.won": "估中喇！",
				"wordle.answer": "答案: {answer}",
				"match3.title": "消消樂",
				"match3.hint": "點選相鄰方塊交換 · 三個同色消除",
				"webframe.openExternal": "在新分頁開啟",
				"webframe.sectionTitle": "自訂網頁",
				"webframe.namePlaceholder": "名稱（如：2048）",
				"webframe.urlPlaceholder": "網址（如：play2048.co）",
				"webframe.add": "新增",
				"webframe.deleteAria": "刪除 {name}",
				"common.close": "關閉",
				"common.replay": "再嚟",
				"common.start": "開始",
				"common.reset": "重設",
				"common.submit": "提交",
				"common.giveUp": "放棄",
				"common.clear": "清空",
				"common.nextQuestion": "下一題",
				"common.viewResult": "睇結果",
				"common.pause": "暫停",
				"common.undo": "還原",
				"common.new": "新局",
				"common.guess": "估",
				"common.roll": "擲",
				"common.done": "完成",
				"common.score": "分數",
				"common.moves": "步數",
				"common.remaining": "剩餘",
				"common.hits": "命中",
				"common.current": "當前",
				"common.best": "最佳",
				"common.total": "累計",
				"common.balance": "餘額",
				"common.you": "你",
				"common.dealer": "莊家",
				"common.draw": "和局",
				"common.target": "目標",
				"common.broke": "破產！",
				"common.doneElapsed": "完成！用咗 {s}秒",
				"common.doneMoves": "完成！{n}步",
				"common.complete": "完成！",
				"common.revealAnswer": "答案係 {answer}",
				"common.yourAnswer": "你嘅答案",
				"common.nextOne": "下一個",
				"common.correctLabel": "啱",
				"clicker.title": "連點 {target} 次",
				"clicker.click": "點我！",
				"reaction.title": "反應速度",
				"reaction.round": "第 {round}/{total} 回合 · 撳開始",
				"reaction.waiting": "等綠色…",
				"reaction.go": "點！",
				"reaction.tooEarly": "太早喇！撳嚟重試",
				"reaction.avg": "平均 {avg}ms",
				"reaction.roundsList": "各回合: ",
				"reaction.hint": "睇到綠色就要即刻撳；紅色期間撳當犯規",
				"aim.title": "瞄準 {target} 目標",
				"whack.title": "打地鼠",
				"whack.timeUp": "時間到！分數 {score}",
				"bubble.title": "泡泡紙 {size}×{size}",
				"bubble.popped": "已撳爆",
				"bubble.allDone": "全部撳爆！治癒~",
				"etch.title": "畫板 {size}×{size}",
				"pixel.title": "像素畫 {size}×{size}",
				"numguess.title": "猜數字 {min}-{max}",
				"numguess.enterNumber": "請輸入數字",
				"numguess.range": "範圍 {min}-{max}",
				"numguess.tooSmall": "{g} 太細",
				"numguess.tooBig": "{g} 太大",
				"numguess.won": "估中！答案係 {answer}（{n} 次）",
				"numguess.guessed": "已猜",
				"math.opAdd": "加法",
				"math.opSub": "減法",
				"math.opMul": "乘法",
				"math.opDiv": "除法",
				"math.title": "{op}測驗",
				"math.result": "{total} 題啱 {correct} 題",
				"math.progress": "第 {n}/{total} 題",
				"trivia.history": "歷史",
				"trivia.science": "科學",
				"trivia.geography": "地理",
				"trivia.sports": "體育",
				"trivia.movies": "電影",
				"trivia.literature": "文學",
				"trivia.codebase": "程式碼庫",
				"trivia.title": "{cat}問答",
				"trivia.result": "完成 {total} 題，啱 {score} 題",
				"trivia.progress": "第 {n}/{total}",
				"hangman.title": "猜單詞",
				"hangman.won": "估中喇！",
				"scramble.title": "字母重組",
				"scramble.correct": "啱晒！{answer}",
				"typing.title": "打字測試",
				"typing.done": "完成！平均 {avg} WPM",
				"typing.segments": "各段: ",
				"typing.progress": "第 {n}/{total} 段",
				"typing.hint": "輸入上方文字（區分大小寫）",
				"stroop.red": "紅",
				"stroop.green": "綠",
				"stroop.blue": "藍",
				"stroop.yellow": "黃",
				"stroop.purple": "紫",
				"stroop.orange": "橙",
				"stroop.titleWord": "斯特魯普：讀字",
				"stroop.titleColor": "斯特魯普：講色",
				"stroop.progress": "第 {n}/{total} 回合",
				"stroop.result": "{total} 回合啱 {score} 回合",
				"stroop.hintWord": "撳字面意思",
				"stroop.hintColor": "撳字顯示嘅顏色",
				"riddle.title": "謎語",
				"riddle.result": "答啱 {score} 題",
				"riddle.progress": "第 {n}",
				"riddle.revealed": "答案：{a}",
				"coin.title": "擲銀連勝 {target}",
				"coin.heads": "公",
				"coin.tails": "字",
				"coin.won": "達成 {target} 連勝！",
				"coin.hint": "估啱繼續連勝，估錯歸零",
				"dice.title": "{count}骰子 {target}分",
				"dice.rollsLabel": "投擲",
				"dice.won": "達成 {target} 分！",
				"spinner.title": "輪盤 {segments} 格",
				"spinner.hit": "中咗！{n}",
				"spinner.landed": "停喺 {landed}，目標 {target}",
				"spinner.spinning": "轉緊…",
				"spinner.spin": "轉",
				"colorpick.title": "辨色",
				"colorpick.progress": "第 {n}/{total}",
				"colorpick.result": "{total} 回合啱 {score}",
				"colorpick.word": "顏色",
				"colorpick.hint": "撳同字色相符嘅色塊",
				"slots.title": "老虎機",
				"slots.triple": "三連！+{win}",
				"slots.smallWin": "小獎 +{win}",
				"slots.again": "再試一次",
				"slots.spinOne": "押 1 轉",
				"blackjack.title": "21點",
				"blackjack.dealerScore": "莊家 ({score})",
				"blackjack.playerScore": "你 ({score})",
				"blackjack.bust": "爆牌",
				"blackjack.win": "你贏咗 +{n}",
				"blackjack.push": "和局 +{n}",
				"blackjack.dealerWins": "莊家贏",
				"blackjack.betStart": "押 1 開局",
				"blackjack.hit": "要牌",
				"blackjack.stand": "停牌",
				"highlow.title": "大細估牌",
				"highlow.streak": "連勝",
				"highlow.correct": "啱！連勝 {n}",
				"highlow.wrong": "錯咗",
				"highlow.betDraw": "押 1 抽牌",
				"highlow.higher": "大啲 ↑",
				"highlow.lower": "細啲 ↓",
				"war.title": "大戰 {rounds} 回合",
				"war.dealer": "對手",
				"war.progress": "第 {n}/{total}",
				"war.won": "你贏咗！",
				"war.drawCard": "抽牌",
				"catclick.total": "總數",
				"catclick.perClick": "每次",
				"catclick.upgrade": "升級 (花費 {cost})",
				"catclick.hint": "撳 {emoji} 累計，升級提高每次產出",
				"ttt.title": "{size}×{size} 井字棋",
				"ttt.turn": "輪到 {turn}",
				"ttt.winner": "{winner} 勝",
				"ttt.hintAi": "對 AI（隨機）",
				"ttt.hintPvp": "雙人對戰",
				"ttt.winLen": "{n} 連勝",
				"memory.title": "記憶翻牌 {pairs} 對",
				"memory.matchedLabel": "已配對",
				"memory.done": "完成！用咗 {n} 步",
				"simon.title": "西蒙記憶",
				"simon.roundsLabel": "回合",
				"simon.won": "全過 {n} 回合！",
				"simon.lost": "喺第 {n} 回合失敗",
				"simon.memorize": "記住順序…",
				"simon.tap": "順序撳",
				"lights.title": "熄燈 {size}×{size}",
				"slide.title": "數字華容道 {size}×{size}",
				"peg.title": "獨立鑽石 {size}×{size}",
				"peg.perfect": "完美！剩返一粒",
				"peg.hint": "揀一粒，跳過相鄰珠子到空位（食中間）",
				"mastermind.title": "大師碼 {length}位{colors}色",
				"mastermind.hintRow": "黑 {black} · 白 {white}",
				"mastermind.clickColor": "撳嚟切換顏色",
				"mastermind.won": "破解！用咗 {n} 次",
				"mastermind.lost": "失敗！答案係 {answer}",
				"mastermind.legend": "黑=啱色啱位 · 白=啱色錯位",
				"twentyfour.title": "算24點",
				"twentyfour.result": "{total} 回合答啱 {correct} 回合",
				"twentyfour.progress": "算24點 第{n}/{total}",
				"twentyfour.correct": "答啱！",
				"twentyfour.placeholder": "如: (3+3)*8/2",
				"water.title": "倒水 目標{target}L",
				"water.fill": "裝滿",
				"water.empty": "倒空",
				"water.selected": "已揀 {sel} 號瓶（{cap}L）",
				"water.infeasible": "呢個設定量唔到目標，請揀其他謎題",
				"water.hint": "先揀源瓶，再揀目標瓶倒入；或喺已揀瓶「裝滿 / 倒空」",
				"hanoi.title": "漢諾塔 {disks}盤",
				"hanoi.optimal": "最少",
				"hanoi.done": "完成！{n} 步（最少 {min}）",
				"connect4.title": "四連棋 {cols}×{rows}",
				"connect4.red": "紅",
				"connect4.yellow": "黃",
				"connect4.turn": "輪到 {color}",
				"connect4.winner": "{color} 勝",
				"knight.title": "騎士巡遊 {size}×{size}",
				"knight.visited": "已走",
				"knight.done": "完成巡遊！",
				"knight.hint": "撳起點 → 用 L 字行晒所有格",
				"mines.title": "掃雷 {mines}雷",
				"mines.flagsLabel": "旗",
				"mines.won": "通關！",
				"mines.lost": "踩雷喇",
				"mines.hint": "左鍵揭示 · 右鍵插旗",
				"sudoku.title": "數獨 {size}×{size}",
				"sudoku.erase": "清",
				"nonogram.title": "數織 {size}×{size}",
				"nonogram.hint": "撳嚟循環：空 → 填 → 標記",
				"game2048.title": "2048 目標{target}",
				"game2048.won": "達成 {target}！",
				"game2048.over": "冇得郁",
				"nqueens.title": "{size}皇后",
				"nqueens.placed": "已放",
				"nqueens.hint": "放 {n} 個皇后互不攻擊",
				"pathfind.title": "一筆畫 {length}格",
				"pathfind.done": "完成！{n} 格全部連成一條線",
				"pathfind.stuck": "冇得行嘅格喇——還原幾步換條路線，或重設再嚟",
				"pathfind.hint": "由任何格開始，一格接一格行晒全部 {length} 格（必須相鄰、唔可以重複），亮格係可行嘅下一點",
				"snake.title": "貪食蛇 {size}×{size}",
				"snake.over": "遊戲結束！分數 {score}",
				"breakout.title": "打磚塊",
				"breakout.livesLabel": "命",
				"breakout.over": "遊戲結束！{score} 分",
				"breakout.won": "通關！{score} 分",
				"breakout.hint": "滑鼠控制擋板 · 亦可用 ← →",
				"pong.title": "乒乓接龍",
				"arcade.best": "最高",
				"pong.done": "接咗 {score} 下",
				"flappy.title": "飛翔小鳥",
				"flappy.hint": "撳畫布或空白鍵起飛",
				"dodge.title": "閃避 {size}×{size}",
				"dodge.over": "分數 {score}",
				"dino.title": "恐龍跑酷",
				"dino.hint": "撳或空格跳躍",
				"asteroids.title": "隕石躲避",
				"asteroids.timeLabel": "時間",
				"asteroids.survived": "存活 {time} 秒",
				"asteroids.hint": "↑ 推進 · ← → 轉向 · 空格開始",
				"maze.title": "迷宮 {size}×{size}",
				"maze.done": "通關！{n} 步",
				"colorseq.title": "色序記憶 {length}",
				"colorseq.memorize": "記住…",
				"colorseq.input": "輸入 {n}/{total}",
				"colorseq.failed": "失敗",
				"colorseq.wrong": "錯咗！",
				"colorseq.passed": "通過！",
				"catch.title": "接物品",
				"catch.timeUp": "時間到！{score} 分",
				"arcade.crashed": "跌落！{score} 分"
			},
			"zh-TW": {
				"menu.title": "🎮 貪玩藍鯨",
				"menu.dismiss": "關閉提醒",
				"menu.back": "選單",
				"menu.expandAll": "全部展開",
				"menu.collapseAll": "全部收合",
				"menu.empty": "暫無可用遊戲",
				"wordle.won": "猜對了！",
				"wordle.answer": "答案: {answer}",
				"match3.title": "消消樂",
				"match3.hint": "點選相鄰方塊交換 · 三個同色消除",
				"webframe.openExternal": "在新分頁開啟",
				"webframe.sectionTitle": "自訂網頁",
				"webframe.namePlaceholder": "名稱（如：2048）",
				"webframe.urlPlaceholder": "網址（如：play2048.co）",
				"webframe.add": "新增",
				"webframe.deleteAria": "刪除 {name}",
				"common.close": "關閉",
				"common.replay": "再來一次",
				"common.start": "開始",
				"common.reset": "重設",
				"common.submit": "送出",
				"common.giveUp": "放棄",
				"common.clear": "清空",
				"common.nextQuestion": "下一題",
				"common.viewResult": "查看結果",
				"common.pause": "暫停",
				"common.undo": "復原",
				"common.new": "新局",
				"common.guess": "猜",
				"common.roll": "擲",
				"common.done": "完成",
				"common.score": "分數",
				"common.moves": "步數",
				"common.remaining": "剩餘",
				"common.hits": "命中",
				"common.current": "目前",
				"common.best": "最佳",
				"common.total": "累計",
				"common.balance": "餘額",
				"common.you": "你",
				"common.dealer": "莊家",
				"common.draw": "平手",
				"common.target": "目標",
				"common.broke": "破產！",
				"common.doneElapsed": "完成！花了 {s}秒",
				"common.doneMoves": "完成！{n} 步",
				"common.complete": "完成！",
				"common.revealAnswer": "答案是 {answer}",
				"common.yourAnswer": "你的答案",
				"common.nextOne": "下一個",
				"common.correctLabel": "對",
				"clicker.title": "連點 {target} 次",
				"clicker.click": "點我！",
				"reaction.title": "反應速度",
				"reaction.round": "第 {round}/{total} 回合 · 點擊開始",
				"reaction.waiting": "等待綠色…",
				"reaction.go": "點！",
				"reaction.tooEarly": "太早了！點擊重試",
				"reaction.avg": "平均 {avg}ms",
				"reaction.roundsList": "各回合: ",
				"reaction.hint": "看到綠色立即點擊；紅色時點擊算違規",
				"aim.title": "瞄準 {target} 目標",
				"whack.title": "打地鼠",
				"whack.timeUp": "時間到！分數 {score}",
				"bubble.title": "泡泡紙 {size}×{size}",
				"bubble.popped": "已戳",
				"bubble.allDone": "全部戳完！治癒~",
				"etch.title": "畫板 {size}×{size}",
				"pixel.title": "像素畫 {size}×{size}",
				"numguess.title": "猜數字 {min}-{max}",
				"numguess.enterNumber": "請輸入數字",
				"numguess.range": "範圍 {min}-{max}",
				"numguess.tooSmall": "{g} 太小",
				"numguess.tooBig": "{g} 太大",
				"numguess.won": "猜中了！答案是 {answer}（{n} 次）",
				"numguess.guessed": "已猜",
				"math.opAdd": "加法",
				"math.opSub": "減法",
				"math.opMul": "乘法",
				"math.opDiv": "除法",
				"math.title": "{op}測驗",
				"math.result": "{total} 題對 {correct} 題",
				"math.progress": "第 {n}/{total} 題",
				"trivia.history": "歷史",
				"trivia.science": "科學",
				"trivia.geography": "地理",
				"trivia.sports": "體育",
				"trivia.movies": "電影",
				"trivia.literature": "文學",
				"trivia.codebase": "程式碼庫",
				"trivia.title": "{cat}問答",
				"trivia.result": "完成 {total} 題，對 {score} 題",
				"trivia.progress": "第 {n}/{total}",
				"hangman.title": "猜單字",
				"hangman.won": "猜對了！",
				"scramble.title": "字母重組",
				"scramble.correct": "對了！{answer}",
				"typing.title": "打字測試",
				"typing.done": "完成！平均 {avg} WPM",
				"typing.segments": "各段: ",
				"typing.progress": "第 {n}/{total} 段",
				"typing.hint": "輸入上方文字（區分大小寫）",
				"stroop.red": "紅",
				"stroop.green": "綠",
				"stroop.blue": "藍",
				"stroop.yellow": "黃",
				"stroop.purple": "紫",
				"stroop.orange": "橙",
				"stroop.titleWord": "斯特魯普：讀字",
				"stroop.titleColor": "斯特魯普：說色",
				"stroop.progress": "第 {n}/{total} 回合",
				"stroop.result": "{total} 回合對 {score} 回合",
				"stroop.hintWord": "點擊字面意思",
				"stroop.hintColor": "點擊字的顯示顏色",
				"riddle.title": "腦筋急轉彎",
				"riddle.result": "答對 {score} 題",
				"riddle.progress": "第 {n}",
				"riddle.revealed": "答案：{a}",
				"coin.title": "擲硬幣連勝 {target}",
				"coin.heads": "正面",
				"coin.tails": "反面",
				"coin.won": "達成 {target} 連勝！",
				"coin.hint": "猜對繼續連勝，猜錯歸零",
				"dice.title": "{count}骰子 {target}分",
				"dice.rollsLabel": "投擲",
				"dice.won": "達成 {target} 分！",
				"spinner.title": "輪盤 {segments} 格",
				"spinner.hit": "中了！{n}",
				"spinner.landed": "停在 {landed}，目標 {target}",
				"spinner.spinning": "旋轉中…",
				"spinner.spin": "旋轉",
				"colorpick.title": "辨色",
				"colorpick.progress": "第 {n}/{total}",
				"colorpick.result": "{total} 回合對 {score}",
				"colorpick.word": "顏色",
				"colorpick.hint": "點擊與文字顏色相符的色塊",
				"slots.title": "吃角子老虎",
				"slots.triple": "三連！+{win}",
				"slots.smallWin": "小獎 +{win}",
				"slots.again": "再試一次",
				"slots.spinOne": "押 1 轉",
				"blackjack.title": "21點",
				"blackjack.dealerScore": "莊家 ({score})",
				"blackjack.playerScore": "你 ({score})",
				"blackjack.bust": "爆牌",
				"blackjack.win": "你贏了 +{n}",
				"blackjack.push": "平手 +{n}",
				"blackjack.dealerWins": "莊家贏",
				"blackjack.betStart": "押 1 開始",
				"blackjack.hit": "要牌",
				"blackjack.stand": "停牌",
				"highlow.title": "大細猜牌",
				"highlow.streak": "連勝",
				"highlow.correct": "對！連勝 {n}",
				"highlow.wrong": "錯了",
				"highlow.betDraw": "押 1 抽牌",
				"highlow.higher": "更大 ↑",
				"highlow.lower": "更小 ↓",
				"war.title": "大戰 {rounds} 回合",
				"war.dealer": "對手",
				"war.progress": "第 {n}/{total}",
				"war.won": "你贏了！",
				"war.drawCard": "抽牌",
				"catclick.total": "總數",
				"catclick.perClick": "每次",
				"catclick.upgrade": "升級 (花費 {cost})",
				"catclick.hint": "點擊 {emoji} 累計，升級提高每次產出",
				"ttt.title": "{size}×{size} 井字棋",
				"ttt.turn": "輪到 {turn}",
				"ttt.winner": "{winner} 勝",
				"ttt.hintAi": "對 AI（隨機）",
				"ttt.hintPvp": "雙人對戰",
				"ttt.winLen": "{n} 連線",
				"memory.title": "記憶翻牌 {pairs} 對",
				"memory.matchedLabel": "已配對",
				"memory.done": "完成！用了 {n} 步",
				"simon.title": "西蒙記憶",
				"simon.roundsLabel": "回合",
				"simon.won": "全過 {n} 回合！",
				"simon.lost": "在第 {n} 回合失敗",
				"simon.memorize": "記住順序…",
				"simon.tap": "依序點擊",
				"lights.title": "滅燈遊戲 {size}×{size}",
				"slide.title": "數字華容道 {size}×{size}",
				"peg.title": "獨立鑽石 {size}×{size}",
				"peg.perfect": "完美！只剩一顆",
				"peg.hint": "選一顆，跳過相鄰珠子到空位（吃掉中間）",
				"mastermind.title": "大師碼 {length}位{colors}色",
				"mastermind.hintRow": "黑 {black} · 白 {white}",
				"mastermind.clickColor": "點擊切換顏色",
				"mastermind.won": "破解！用了 {n} 次",
				"mastermind.lost": "失敗！答案是 {answer}",
				"mastermind.legend": "黑=對色對位 · 白=對色錯位",
				"twentyfour.title": "算24點",
				"twentyfour.result": "{total} 回合答對 {correct} 回合",
				"twentyfour.progress": "算24點 第{n}/{total}",
				"twentyfour.correct": "答對！",
				"twentyfour.placeholder": "如: (3+3)*8/2",
				"water.title": "倒水 目標{target}L",
				"water.fill": "裝滿",
				"water.empty": "倒空",
				"water.selected": "已選 {sel} 號瓶（{cap}L）",
				"water.infeasible": "此配置無法量出目標，請選擇其他謎題",
				"water.hint": "先選源瓶，再選目標瓶倒入；或對已選瓶「裝滿 / 倒空」",
				"hanoi.title": "漢諾塔 {disks}盤",
				"hanoi.optimal": "最少",
				"hanoi.done": "完成！{n} 步（最少 {min}）",
				"connect4.title": "四連棋 {cols}×{rows}",
				"connect4.red": "紅",
				"connect4.yellow": "黃",
				"connect4.turn": "輪到 {color}",
				"connect4.winner": "{color} 勝",
				"knight.title": "騎士巡遊 {size}×{size}",
				"knight.visited": "已走",
				"knight.done": "完成巡遊！",
				"knight.hint": "點擊起點 → 用 L 字走遍所有格子",
				"mines.title": "踩地雷 {mines}雷",
				"mines.flagsLabel": "旗",
				"mines.won": "通關！",
				"mines.lost": "踩到地雷",
				"mines.hint": "左鍵揭示 · 右鍵插旗",
				"sudoku.title": "數獨 {size}×{size}",
				"sudoku.erase": "清",
				"nonogram.title": "數織 {size}×{size}",
				"nonogram.hint": "點擊循環：空 → 填 → 標記",
				"game2048.title": "2048 目標{target}",
				"game2048.won": "達成 {target}！",
				"game2048.over": "無法移動",
				"nqueens.title": "{size}皇后",
				"nqueens.placed": "已放",
				"nqueens.hint": "放 {n} 個皇后互不攻擊",
				"pathfind.title": "一筆畫 {length}格",
				"pathfind.done": "完成！{n} 格全部連成一條線",
				"pathfind.stuck": "沒有可走的格子了——還原幾步換條路線，或重設再來",
				"pathfind.hint": "從任意格子開始，一格接一格走完全部 {length} 格（必須相鄰、不可重複），亮格是可走的下一點",
				"snake.title": "貪食蛇 {size}×{size}",
				"snake.over": "遊戲結束！分數 {score}",
				"breakout.title": "打磚塊",
				"breakout.livesLabel": "命",
				"breakout.over": "遊戲結束！{score} 分",
				"breakout.won": "通關！{score} 分",
				"breakout.hint": "滑鼠控制擋板 · 也可用 ← →",
				"pong.title": "彈球接龍",
				"arcade.best": "最高",
				"pong.done": "接了 {score} 下",
				"flappy.title": "飛翔小鳥",
				"flappy.hint": "點擊畫布或空白鍵起飛",
				"dodge.title": "閃避 {size}×{size}",
				"dodge.over": "分數 {score}",
				"dino.title": "恐龍跑酷",
				"dino.hint": "點擊或空白鍵跳躍",
				"asteroids.title": "隕石躲避",
				"asteroids.timeLabel": "時間",
				"asteroids.survived": "存活 {time} 秒",
				"asteroids.hint": "↑ 推進 · ← → 轉向 · 空白鍵開始",
				"maze.title": "迷宮 {size}×{size}",
				"maze.done": "通關！{n} 步",
				"colorseq.title": "色序記憶 {length}",
				"colorseq.memorize": "記住…",
				"colorseq.input": "輸入 {n}/{total}",
				"colorseq.failed": "失敗",
				"colorseq.wrong": "錯了！",
				"colorseq.passed": "通過！",
				"catch.title": "接物品",
				"catch.timeUp": "時間到！{score} 分",
				"arcade.crashed": "摔落！{score} 分"
			},
			"zh-MO": {
				"menu.title": "🎮 貪玩藍鯨",
				"menu.dismiss": "關閉提醒",
				"menu.back": "選單",
				"menu.expandAll": "全部展開",
				"menu.collapseAll": "全部收起",
				"menu.empty": "暫無可用遊戲",
				"wordle.won": "估中喇！",
				"wordle.answer": "答案: {answer}",
				"match3.title": "消消樂",
				"match3.hint": "點選相鄰方塊交換 · 三個同色消除",
				"webframe.openExternal": "喺新分頁開啟",
				"webframe.sectionTitle": "自訂網頁",
				"webframe.namePlaceholder": "名稱（如：2048）",
				"webframe.urlPlaceholder": "網址（如：play2048.co）",
				"webframe.add": "新增",
				"webframe.deleteAria": "刪除 {name}",
				"common.close": "關閉",
				"common.replay": "再嚟",
				"common.start": "開始",
				"common.reset": "重設",
				"common.submit": "提交",
				"common.giveUp": "放棄",
				"common.clear": "清空",
				"common.nextQuestion": "下一題",
				"common.viewResult": "睇結果",
				"common.pause": "暫停",
				"common.undo": "還原",
				"common.new": "新局",
				"common.guess": "估",
				"common.roll": "擲",
				"common.done": "完成",
				"common.score": "分數",
				"common.moves": "步數",
				"common.remaining": "剩餘",
				"common.hits": "命中",
				"common.current": "當前",
				"common.best": "最佳",
				"common.total": "累計",
				"common.balance": "餘額",
				"common.you": "你",
				"common.dealer": "莊家",
				"common.draw": "和局",
				"common.target": "目標",
				"common.broke": "破產！",
				"common.doneElapsed": "完成！用咗 {s}秒",
				"common.doneMoves": "完成！{n}步",
				"common.complete": "完成！",
				"common.revealAnswer": "答案係 {answer}",
				"common.yourAnswer": "你嘅答案",
				"common.nextOne": "下一個",
				"common.correctLabel": "啱",
				"clicker.title": "連點 {target} 次",
				"clicker.click": "點我！",
				"reaction.title": "反應速度",
				"reaction.round": "第 {round}/{total} 回合 · 撳開始",
				"reaction.waiting": "等綠色…",
				"reaction.go": "點！",
				"reaction.tooEarly": "太早喇！撳嚟重試",
				"reaction.avg": "平均 {avg}ms",
				"reaction.roundsList": "各回合: ",
				"reaction.hint": "睇到綠色即時撳；紅色期間撳當犯規",
				"aim.title": "瞄準 {target} 目標",
				"whack.title": "打地鼠",
				"whack.timeUp": "時間到！分數 {score}",
				"bubble.title": "泡泡紙 {size}×{size}",
				"bubble.popped": "已撳爆",
				"bubble.allDone": "全部撳爆！治癒~",
				"etch.title": "畫板 {size}×{size}",
				"pixel.title": "像素畫 {size}×{size}",
				"numguess.title": "猜數字 {min}-{max}",
				"numguess.enterNumber": "請輸入數字",
				"numguess.range": "範圍 {min}-{max}",
				"numguess.tooSmall": "{g} 太細",
				"numguess.tooBig": "{g} 太大",
				"numguess.won": "估中！答案係 {answer}（{n} 次）",
				"numguess.guessed": "已猜",
				"math.opAdd": "加法",
				"math.opSub": "減法",
				"math.opMul": "乘法",
				"math.opDiv": "除法",
				"math.title": "{op}測驗",
				"math.result": "{total} 題啱 {correct} 題",
				"math.progress": "第 {n}/{total} 題",
				"trivia.history": "歷史",
				"trivia.science": "科學",
				"trivia.geography": "地理",
				"trivia.sports": "體育",
				"trivia.movies": "電影",
				"trivia.literature": "文學",
				"trivia.codebase": "程式碼庫",
				"trivia.title": "{cat}問答",
				"trivia.result": "完成 {total} 題，啱 {score} 題",
				"trivia.progress": "第 {n}/{total}",
				"hangman.title": "猜單詞",
				"hangman.won": "估中喇！",
				"scramble.title": "字母重組",
				"scramble.correct": "啱晒！{answer}",
				"typing.title": "打字測試",
				"typing.done": "完成！平均 {avg} WPM",
				"typing.segments": "各段: ",
				"typing.progress": "第 {n}/{total} 段",
				"typing.hint": "輸入上方文字（區分大小寫）",
				"stroop.red": "紅",
				"stroop.green": "綠",
				"stroop.blue": "藍",
				"stroop.yellow": "黃",
				"stroop.purple": "紫",
				"stroop.orange": "橙",
				"stroop.titleWord": "斯特魯普：讀字",
				"stroop.titleColor": "斯特魯普：講色",
				"stroop.progress": "第 {n}/{total} 回合",
				"stroop.result": "{total} 回合啱 {score} 回合",
				"stroop.hintWord": "撳字面意思",
				"stroop.hintColor": "撳字顯示嘅顏色",
				"riddle.title": "謎語",
				"riddle.result": "答啱 {score} 題",
				"riddle.progress": "第 {n}",
				"riddle.revealed": "答案：{a}",
				"coin.title": "擲銀連勝 {target}",
				"coin.heads": "公",
				"coin.tails": "字",
				"coin.won": "達成 {target} 連勝！",
				"coin.hint": "估啱繼續連勝，估錯歸零",
				"dice.title": "{count}骰子 {target}分",
				"dice.rollsLabel": "投擲",
				"dice.won": "達成 {target} 分！",
				"spinner.title": "輪盤 {segments} 格",
				"spinner.hit": "中咗！{n}",
				"spinner.landed": "停喺 {landed}，目標 {target}",
				"spinner.spinning": "轉緊…",
				"spinner.spin": "轉",
				"colorpick.title": "辨色",
				"colorpick.progress": "第 {n}/{total}",
				"colorpick.result": "{total} 回合啱 {score}",
				"colorpick.word": "顏色",
				"colorpick.hint": "撳同字色相符嘅色塊",
				"slots.title": "老虎機",
				"slots.triple": "三連！+{win}",
				"slots.smallWin": "小獎 +{win}",
				"slots.again": "再試一次",
				"slots.spinOne": "押 1 轉",
				"blackjack.title": "21點",
				"blackjack.dealerScore": "莊家 ({score})",
				"blackjack.playerScore": "你 ({score})",
				"blackjack.bust": "爆牌",
				"blackjack.win": "你贏咗 +{n}",
				"blackjack.push": "和局 +{n}",
				"blackjack.dealerWins": "莊家贏",
				"blackjack.betStart": "押 1 開局",
				"blackjack.hit": "要牌",
				"blackjack.stand": "停牌",
				"highlow.title": "大細估牌",
				"highlow.streak": "連勝",
				"highlow.correct": "啱！連勝 {n}",
				"highlow.wrong": "錯咗",
				"highlow.betDraw": "押 1 抽牌",
				"highlow.higher": "大啲 ↑",
				"highlow.lower": "細啲 ↓",
				"war.title": "大戰 {rounds} 回合",
				"war.dealer": "對手",
				"war.progress": "第 {n}/{total}",
				"war.won": "你贏咗！",
				"war.drawCard": "抽牌",
				"catclick.total": "總數",
				"catclick.perClick": "每次",
				"catclick.upgrade": "升級 (花費 {cost})",
				"catclick.hint": "撳 {emoji} 累計，升級提高每次產出",
				"ttt.title": "{size}×{size} 井字棋",
				"ttt.turn": "輪到 {turn}",
				"ttt.winner": "{winner} 勝",
				"ttt.hintAi": "對 AI（隨機）",
				"ttt.hintPvp": "雙人對戰",
				"ttt.winLen": "{n} 連線",
				"memory.title": "記憶翻牌 {pairs} 對",
				"memory.matchedLabel": "已配對",
				"memory.done": "完成！用咗 {n} 步",
				"simon.title": "西蒙記憶",
				"simon.roundsLabel": "回合",
				"simon.won": "全過 {n} 回合！",
				"simon.lost": "喺第 {n} 回合失敗",
				"simon.memorize": "記住順序…",
				"simon.tap": "順序撳",
				"lights.title": "熄燈 {size}×{size}",
				"slide.title": "數字華容道 {size}×{size}",
				"peg.title": "獨立鑽石 {size}×{size}",
				"peg.perfect": "完美！剩返一粒",
				"peg.hint": "揀一粒，跳過相鄰珠子到空位（食中間）",
				"mastermind.title": "大師碼 {length}位{colors}色",
				"mastermind.hintRow": "黑 {black} · 白 {white}",
				"mastermind.clickColor": "撳嚟切換顏色",
				"mastermind.won": "破解！用咗 {n} 次",
				"mastermind.lost": "失敗！答案係 {answer}",
				"mastermind.legend": "黑=啱色啱位 · 白=啱色錯位",
				"twentyfour.title": "算24點",
				"twentyfour.result": "{total} 回合答啱 {correct} 回合",
				"twentyfour.progress": "算24點 第{n}/{total}",
				"twentyfour.correct": "答啱！",
				"twentyfour.placeholder": "如: (3+3)*8/2",
				"water.title": "倒水 目標{target}L",
				"water.fill": "裝滿",
				"water.empty": "倒空",
				"water.selected": "已揀 {sel} 號瓶（{cap}L）",
				"water.infeasible": "呢個設定量唔到目標，請揀其他謎題",
				"water.hint": "先揀源瓶，再揀目標瓶倒入；或喺已揀瓶「裝滿 / 倒空」",
				"hanoi.title": "漢諾塔 {disks}盤",
				"hanoi.optimal": "最少",
				"hanoi.done": "完成！{n} 步（最少 {min}）",
				"connect4.title": "四連棋 {cols}×{rows}",
				"connect4.red": "紅",
				"connect4.yellow": "黃",
				"connect4.turn": "輪到 {color}",
				"connect4.winner": "{color} 勝",
				"knight.title": "騎士巡遊 {size}×{size}",
				"knight.visited": "已走",
				"knight.done": "完成巡遊！",
				"knight.hint": "撳起點 → 用 L 字行晒所有格",
				"mines.title": "掃雷 {mines}雷",
				"mines.flagsLabel": "旗",
				"mines.won": "通關！",
				"mines.lost": "踩雷喇",
				"mines.hint": "左鍵揭示 · 右鍵插旗",
				"sudoku.title": "數獨 {size}×{size}",
				"sudoku.erase": "清",
				"nonogram.title": "數織 {size}×{size}",
				"nonogram.hint": "撳嚟循環：空 → 填 → 標記",
				"game2048.title": "2048 目標{target}",
				"game2048.won": "達成 {target}！",
				"game2048.over": "冇得郁",
				"nqueens.title": "{size}皇后",
				"nqueens.placed": "已放",
				"nqueens.hint": "放 {n} 個皇后互不攻擊",
				"pathfind.title": "一筆畫 {length}格",
				"pathfind.done": "完成！{n} 格全部連成一條線",
				"pathfind.stuck": "冇得行嘅格喇——還原幾步換條路線，或重設再嚟",
				"pathfind.hint": "由任何格開始，一格接一格行晒全部 {length} 格（必須相鄰、唔可以重複），亮格係可行嘅下一點",
				"snake.title": "貪食蛇 {size}×{size}",
				"snake.over": "遊戲結束！分數 {score}",
				"breakout.title": "打磚塊",
				"breakout.livesLabel": "命",
				"breakout.over": "遊戲結束！{score} 分",
				"breakout.won": "通關！{score} 分",
				"breakout.hint": "滑鼠控制擋板 · 亦可用 ← →",
				"pong.title": "乒乓接龍",
				"arcade.best": "最高",
				"pong.done": "接咗 {score} 下",
				"flappy.title": "飛翔小鳥",
				"flappy.hint": "撳畫布或空白鍵起飛",
				"dodge.title": "閃避 {size}×{size}",
				"dodge.over": "分數 {score}",
				"dino.title": "恐龍跑酷",
				"dino.hint": "撳或空格跳躍",
				"asteroids.title": "隕石躲避",
				"asteroids.timeLabel": "時間",
				"asteroids.survived": "存活 {time} 秒",
				"asteroids.hint": "↑ 推進 · ← → 轉向 · 空格開始",
				"maze.title": "迷宮 {size}×{size}",
				"maze.done": "通關！{n} 步",
				"colorseq.title": "色序記憶 {length}",
				"colorseq.memorize": "記住…",
				"colorseq.input": "輸入 {n}/{total}",
				"colorseq.failed": "失敗",
				"colorseq.wrong": "錯咗！",
				"colorseq.passed": "通過！",
				"catch.title": "接物品",
				"catch.timeUp": "時間到！{score} 分",
				"arcade.crashed": "跌落！{score} 分"
			}
		};
		//#endregion
		//#region src/client/index.tsx
		/** Required services: the client runtime (sessions + effect + provide) + locale. */
		const inject = ["sessions", "locale"];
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
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "dsh-d399: own copy namespace");
			ctx.effect(() => {
				let dispose;
				const sync = () => {
					dispose?.();
					dispose = void 0;
					const store = ctx.get("betterLocale");
					if (store !== void 0) dispose = store.register(NS, dicts);
				};
				sync();
				const unsubscribe = ctx.locale.subscribe(sync);
				return () => {
					unsubscribe();
					dispose?.();
				};
			}, "dsh-d399: better-locale override dicts");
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