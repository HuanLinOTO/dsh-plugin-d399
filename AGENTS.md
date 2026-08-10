# dsh-d399 — Agent Guide

## Plugin overview

贪玩蓝鲸 — 当模型生成时右下角弹出小游戏菜单。纯客户端 UI 插件，host half 为空。

## Key conventions

- **Bundle form**: `cordis.patch.yml` inserts one plugin row; `package.json` has `dsh.bundle.patch`. No source patches to DSH staging.
- **Client-only**: the host half (`src/index.ts`) has an empty `apply`. All work is in the browser half (`src/client/`).
- **预构建 lib/**: `lib/` 入库，无 `prepare` 脚本（含 `@deepseek-ai/*` private peer → 必须预构建策略）。
- **Peer deps**: cordis + react + react-dom + `@deepseek-ai/dsh-client-runtime` + `@deepseek-ai/dsh-invariants`（host 提供）。零运行时 npm 依赖。
- **Game registry service**: `ctx.provide('d399Games', registry)` 暴露给第三方插件注册游戏。

## File responsibilities

| File | Role |
|------|------|
| `src/index.ts` | Host entry: `name`, 空 `apply` |
| `src/invariant.ts` | `./invariant` companion（空 installer） |
| `src/client/index.tsx` | Client entry: `inject = ['sessions']`，provide d399Games 服务 + 注册内置游戏 + 挂载 overlay |
| `src/client/registry.ts` | `D399GamesService` 实现 + `Game`/`GameProps` 类型 |
| `src/client/useSessionRunning.ts` | `useSyncExternalStore` 订阅 current session 的 `running` |
| `src/client/D399Overlay.tsx` | 主组件: teaser / menu / game modal（portal 到 document.body） |
| `src/client/games/types.ts` | `GameProps` 共享类型 |
| `src/client/games/index.ts` | `registerBuiltinGames`: wordle + match3 |
| `src/client/games/wordle/logic.ts` | Wordle 纯逻辑（evaluateGuess / computeStatus / validateGuess） |
| `src/client/games/wordle/words.ts` | 5 字母词表（答案词 + 接受猜测词） |
| `src/client/games/wordle/Wordle.tsx` | Wordle 组件 |
| `src/client/games/match3/logic.ts` | 消消乐纯逻辑（findMatches / trySwap / resolveCascades） |
| `src/client/games/match3/Match3.tsx` | 消消乐组件 |

## Commands

```sh
pnpm run typecheck    # tsc --noEmit（通过 ../dsh 解析 DSH 源码）
pnpm test             # vitest run（wordle / match3 / 注册表单元测试）
pnpm run build        # tsc + tsdown → lib/index.js, lib/invariant.js, lib/client.js
```

## 生成状态检测

overlay 不走 slot 系统（是 `position: fixed` DOM 贡献，portal 到 `document.body`），直接订阅 `ctx.sessions.list`：

1. `useSyncExternalStore(list.subscribe, getSnapshot)` 订阅 list 快照。
2. `getSnapshot` 读 `byId[current].running`，做引用稳定性缓存（running 未翻转时返回同一引用）。
3. `running: false→true` 弹 teaser；`true→false` 收 teaser（菜单/游戏中除外）。

## 可拓展性

`ctx.d399Games` 是 cordis 服务。第三方插件：

```ts
export const inject = ['d399Games']
export function apply(ctx) {
  ctx.effect(() => ctx.d399Games.register({
    id: 'snake', name: '贪吃蛇', icon: '🐍', Component: Snake,
  }), 'my-plugin: snake')
}
```

## Gotchas

- overlay 是 `position: fixed`，通过 `createPortal` 挂到 `document.body`，逃逸任何 ancestor `transform` / `overflow: hidden`。
- `teaser` 每次生成周期只弹一次；用户关闭后同一次生成不再弹（生成结束重新武装）。
- `useSessionRunning` 的 snapshot 缓存必须按 `(id, running)` 双键比较，否则切换会话时会误触发。
- match3 `generateBoard` 用「试错法」避免初始匹配（最多 20 次重试），理论上极小概率仍可能有匹配——`resolveCascades` 会兜底清除。
