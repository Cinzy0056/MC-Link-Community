# MC-LINK · 我的世界联机与服务器社区 / Minecraft Multiplayer & Server Community

[中文](#中文) · [English](#english)

## 中文

MC-LINK 是一个采用 AI 协同开发的个人全栈项目。网站面向《我的世界》联机玩家，集中展示联机教程、服务器介绍、主播资料和社区信息。

**技术栈** · Vue 2.6、Vue Router 3、Element UI、Axios、animate.css、Flask、DBUtils、MySQL、Redis

### 项目功能

- **社区页面**：将首页和各专题拆分为 Vue 组件，使用动态路由展示教程、服务器、主播和关于页面，并加入主题样式与过渡动效。
- **内容 API**：Flask 提供栏目列表和详情接口，通过 DBUtils 连接池读取 MySQL 中的内容。
- **缓存回源与同步**：优先从 Redis 读取栏目数据，缓存未命中时回源 MySQL。后台默认每 10 秒从 MySQL 同步一次缓存。
- **前后端联调**：Flask 配置 CORS，Vue 开发服务器将 `/api` 请求代理到 Flask。

### 本地运行

先启动 MySQL 和 Redis。在启动后端的 PowerShell 中设置 `MYSQL_USER` 和 `MYSQL_PASSWORD` 为本地开发数据库凭据。默认数据库名为 `minecraft_link`，数据库账号需有建库、建表和读写权限。后端启动时会初始化表并导入种子数据。连接和同步配置见 [backend/config.py](backend/config.py)。

从项目根目录启动后端：

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\.venv\Scripts\python.exe backend/app.py
```

在另一个终端从项目根目录启动前端：

```powershell
cd trial
npm ci
npm run serve
```

打开前端终端显示的本地地址，通常是 <http://localhost:8080>。开发代理默认将请求转发到 <http://localhost:5000>。

## English

MC-LINK is a personal full-stack project developed with AI assistance. It brings together multiplayer guides, server profiles, streamer profiles, and community information for Minecraft players.

**Tech stack** · Vue 2.6, Vue Router 3, Element UI, Axios, animate.css, Flask, DBUtils, MySQL, Redis

### Features

- **Community pages** — Vue components organize the home page and content sections. Dynamic routes render guides, server and streamer profiles, and about pages with themed styling and transitions.
- **Content API** — Flask serves section lists and detail pages, using a DBUtils connection pool to read content from MySQL.
- **Cache and synchronization** — Section reads check Redis first and fall back to MySQL on a cache miss. A background task refreshes the cache from MySQL every 10 seconds by default.
- **Frontend and backend integration** — Flask enables CORS, and the Vue development server proxies `/api` requests to Flask.

### Local setup

Start MySQL and Redis. In the PowerShell session used to start the backend, set `MYSQL_USER` and `MYSQL_PASSWORD` to your local development database credentials. The default database is `minecraft_link`. The account needs permission to create the database and tables and to read and write records. The backend initializes the schema and loads seed data at startup. See [backend/config.py](backend/config.py) for connection and synchronization settings.

Start the backend from the project root:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\.venv\Scripts\python.exe backend/app.py
```

In a second terminal, start the frontend from the project root:

```powershell
cd trial
npm ci
npm run serve
```

Open the local address printed by the frontend server, typically <http://localhost:8080>. The development proxy forwards API requests to <http://localhost:5000> by default.
