# dsh-d399 · 贪玩蓝鲸

> ❤深❤夜❤寂❤寞❤，❤来❤玩❤ D399❤

当模型正在生成响应时，右下角弹出一个蓝鲸游戏弹窗。点击「来♂」展开游戏菜单，内置 Wordle + 消消乐两款小游戏。等待不再寂寞。

## 功能

- **生成检测**：订阅 `ctx.sessions.list` 的 `running` 标志。`false→true` 边沿触发右下角 teaser 弹窗；`true→false` 自动收起（除非用户已打开游戏菜单或正在游戏中——此时保留到用户手动关闭）。
- **内置游戏**：
  - **Wordle** — 6 次猜 5 字母英文词，绿/黄/灰三色反馈，内置常用词表，支持物理键盘 + 屏幕键盘。
  - **消消乐** — 8×8 六色网格，点选相邻方块交换，三同色消除 + 重力下落 + 连锁。
- **可拓展**：暴露 `ctx.d399Games` 客户端服务，第三方插件可通过 `inject: ['d399Games']` 注册更多游戏。

## 架构

纯客户端 UI 插件（host half 为空 `apply`），仿 `dsh-spur` 的双 bundle 结构：

```
src/
├── index.ts                     # host half: 空 apply
├── invariant.ts                 # 包不变量伴生（空 installer）
└── client/
    ├── index.tsx                # apply: provide d399Games 服务 + 注册内置游戏 + 挂载 overlay
    ├── registry.ts              # D399GamesService 实现 + Game 类型
    ├── useSessionRunning.ts     # useSyncExternalStore 订阅 current session 的 running
    ├── D399Overlay.tsx          # 主组件: teaser / menu / game modal（portal 到 document.body）
    ├── D399.module.css
    ├── games/
    │   ├── types.ts             # GameProps 共享类型
    │   ├── index.ts             # registerBuiltinGames: wordle + match3
    │   ├── wordle/{logic.ts, words.ts, Wordle.tsx, Wordle.module.css}
    │   └── match3/{logic.ts, Match3.tsx, Match3.module.css}
    └── ...
tests/                           # vitest 单元测试（wordle 逻辑 / match3 逻辑 / 注册表）
```

### 游戏注册表服务（可拓展性）

插件在 client `apply` 里通过 `ctx.provide('d399Games', registry)` 暴露服务。第三方插件注册游戏：

```ts
// 另一个 DSH 插件
export const inject = ['d399Games']
export function apply(ctx) {
  ctx.effect(() => ctx.d399Games.register({
    id: 'snake',
    name: '贪吃蛇',
    icon: '🐍',
    Component: SnakeGame,
  }), 'my-plugin: snake game')
}
```

注册的游戏会自动出现在贪玩蓝鲸的游戏菜单中。

### 生成状态检测

overlay 是 `position: fixed` 的 DOM 贡献（portal 到 `document.body`），不经过 slot 系统，因此直接通过 `useSyncExternalStore` 订阅 `ctx.sessions.list` 快照，读取 `byId[current].running`。快照做了引用稳定性缓存：`running` 未实际翻转时返回同一引用，避免无限重渲染。

## 开发

```sh
pnpm install          # 安装开发依赖
pnpm run typecheck    # tsc --noEmit（通过 ../dsh 解析 DSH 源码类型）
pnpm test             # vitest run（wordle / match3 / 注册表单元测试）
pnpm run build        # tsc + tsdown → lib/index.js, lib/invariant.js, lib/client.js
```

### 基于 DSH checkout 类型检查

`tsconfig.json` 继承 `../dsh/tsconfig.base.client.json`，复用其 `paths` 映射到同级 DSH checkout 的 `packages/*/*/src`。需在 `../dsh` 是 DSH checkout 根目录的同级布局下运行 typecheck。

### 预构建 lib/

`lib/` 随仓库提交（与 `dsh-web-ui-notify` / `dsh-activity-plugin` / `dsh-spur` 相同模式），git 安装时无需 `prepare` 脚本。开发时改动源码后跑 `pnpm run build`（或 `pnpm run bundle:client`）重建 `lib/`，再提交。

## 安装

```sh
dsh plugin --profile web add github:dsh-external/dsh-d399
```

预构建策略（无 `prepare`）：开箱即用。

## 配置

通过 `cordis.patch.yml` 的 `config` 块覆盖默认值：

```yaml
- insert:
    - id: dsh-d399
      name: '@dsh-external/dsh-d399'
      config:
        message: '❤深❤夜❤寂❤寞❤，❤来❤玩❤ D399❤'  # teaser 文案
        buttonText: '来♂'                            # teaser 按钮文字
        enabled: true                                 # 总开关
```

## 检查

```sh
pnpm run typecheck   # 类型门禁
pnpm test            # 单元测试三件套
pnpm run build       # 重建 lib/ 产物
```

## 已知限制

- **teaser 每次生成只弹一次**。同一生成周期内用户关闭 teaser 后不会重复弹出，直到下一次 `running` 边沿。
- **match3 无动画**。消除/下落是瞬时的，不做补间动画（保持实现简洁）。
- **wordle 词表较小**。内置约 200 个猜测词 + 48 个答案词，不含全部 5 字母词；遇到不在词表的有效词会被拒。
- **游戏状态不持久化**。关闭游戏 modal 后进度丢失（刷新或切换会话也不保留）。

## 设计参考

- 插件开发规范：`plugin-development-guide.md`
- 范本插件：`dsh-spur`（client-only UI 插件 + 预构建 lib/）
- DSH 客户端架构：`dsh/packages/client/AGENTS.md`
