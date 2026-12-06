# 星铠纪元

原创巨人题材的卡牌战役与 3D 格斗游戏。界面使用 React 和 TypeScript，格斗画面使用 Three.js，对战房间使用 Node.js 和 WebSocket。

## 启动

需要 Node.js 24。

```sh
npm ci
npm run build
npm start
```

游戏与房间服务共用 3000 端口。可用环境变量 `PORT` 指定其他端口。开发时，在一个终端运行 `PORT=3001 npm start`，在另一个终端运行 `npm run dev`。Vite 会把房间请求代理到 3001 端口。

## 游玩

- 指挥部提供卡牌战斗、手动格斗和多人对战。两个单人模式共享由四个战区组成的 400 关战役。
- 卡牌收藏支持三卡编队以及同名同等级合成。商城有十种金币卡包，各自显示抽率和保底。
- 格斗使用方向键或 WASD 移动，空格跳跃，Shift 防御。J、K、L 分别用于拳击、踢击、闪避，I 和 U 发动光线与必杀，E 使用一次修复胶囊。光线强度相同时，按 F 或点按屏幕蓄力。手机可横屏使用触屏控制。
- 多人对战使用房间码。所有玩家打开同一个游戏服务，房主开战时由 AI 补齐空位。服务重启会清空房间。
- 单人存档保存在浏览器。通过 HTTPS 或本机访问正式构建时，浏览器可缓存单人游戏并提供 PWA 安装选项。联机需要保持与同一房间服务的连接。

## GitHub Pages

运行 `npm run build:pages` 后，将 `dist-pages/` 的内容发布到 Pages 站点的 `astral-armor/` 目录，保留站点根目录的 `.nojekyll` 和游戏目录的 `.vite/manifest.json`。静态站支持单人战役、训练、卡包和离线缓存。

需要在 HTTPS 页面提供多人对战时，可先运行本项目的 Node.js 房间服务并在反向代理上启用 TLS 和 WebSocket，再配置地址并重新构建。

```sh
VITE_ROOM_SOCKET_URL=wss://rooms.example.com/socket npm run build:pages
```
