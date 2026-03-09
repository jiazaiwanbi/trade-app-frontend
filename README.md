# Trade App Frontend

课设演示版二手交易平台前端。

当前实现基于以下技术栈：

- React
- Vite
- TypeScript
- React Router
- axios

## 项目说明

本项目只对接后端 `openapi.yaml` 中已经存在的 API，不扩展支付、聊天、图片上传、评论、收藏等额外功能。

当前已经完成从注册登录到商品浏览、发布、下单、查看订单的最小演示闭环。

## 已实现页面

- 登录页
- 注册页
- 商品列表页
- 商品详情页
- 发布商品页
- 我的商品页
- 我的订单页

## 已接通 API

### 用户模块

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`

### 商品模块

- `GET /api/v1/listings`
- `GET /api/v1/listings/{id}`
- `POST /api/v1/listings`
- `GET /api/v1/users/me/listings`

### 订单模块

- `POST /api/v1/orders`
- `GET /api/v1/users/me/orders`

## 已实现功能

- 用户注册
- 用户登录
- 登录成功后保存 JWT 到 `localStorage`
- 退出登录
- 顶部导航栏
- 浏览商品列表
- 查看商品详情
- 发布商品
- 在商品详情页点击购买创建订单
- 查看我的商品
- 查看我的订单

## 未实现功能

- 支付
- 图片上传
- 聊天
- 收藏
- 评论
- 举报
- 用户资料编辑
- 商品编辑
- 订单取消
- 订单完成
- 分类筛选
- 搜索

## 环境变量

开发环境通过 Vite 代理转发后端请求，`.env` 中保持如下配置：

```env
VITE_API_BASE_URL=
```

Vite 会将 `/api`、`/healthz`、`/readyz` 代理到本地后端：`http://localhost:8080`。

## 运行步骤

### 1. 启动后端

确保后端服务已运行在：

```text
http://localhost:8080
```

### 2. 安装前端依赖

如果你使用 npm：

```powershell
npm install
```

如果你使用 pnpm：

```powershell
pnpm install
```

### 3. 加载 `.env`

项目提供了 PowerShell 脚本：

```powershell
. .\scripts\load-env.ps1
```

### 4. 启动前端开发服务器

```powershell
npm run dev
```

或者：

```powershell
pnpm dev
```

### 5. 打开浏览器

默认访问：

```text
http://localhost:5173
```

## 页面说明

### 登录与注册

- 注册成功后自动保存 JWT，并跳转到商品列表页
- 登录成功后自动保存 JWT，并跳转到商品列表页
- 退出登录后会清空本地登录信息并跳转到登录页

### 商品

- 商品列表页调用 `GET /api/v1/listings`
- 商品详情页调用 `GET /api/v1/listings/{id}`
- 发布商品页调用 `POST /api/v1/listings`
- 发布成功后跳转到“我的商品页”

### 订单

- 商品详情页点击购买时调用 `POST /api/v1/orders`
- 创建订单成功后跳转到“我的订单页”
- 我的订单页调用 `GET /api/v1/users/me/orders`

## 项目结构

```text
src/
├─ api/
├─ components/
├─ pages/
├─ types/
├─ utils/
├─ App.tsx
├─ main.tsx
└─ styles.css
```
