# 用户管理系统

本项目用于“专业能力实训 II-统本软件2404（双语）”作业一，已完成本地项目框架搭建、注册登录、用户管理 CRUD。

## 技术栈

- 后端：Spring Boot 3.3.5、MyBatis、H2 文件数据库
- 前端：Vite、React、TypeScript
- 默认端口：后端 18080，前端 15173

## 默认账号

- 用户名：admin
- 密码：123456

## 启动后端

可双击根目录的 `start-backend.bat`，也可以手动运行：

```powershell
cd backend
mvn spring-boot:run
```

后端健康检查地址：

```text
http://localhost:18080/api/health
```

## 启动前端

可双击根目录的 `start-frontend.bat`，也可以手动运行：

第一次运行先安装依赖：

```powershell
cd frontend
npm install
npm run dev
```

浏览器打开：

```text
http://127.0.0.1:15173
```

也可以直接双击根目录的 `start-all.bat`，一次打开前端和后端两个命令窗口。

## 功能说明

- 注册：新用户可填写用户名、密码、昵称、邮箱、手机号。
- 登录：默认账号可直接登录，也可用注册账号登录。
- 用户管理：支持新增、查询、编辑、删除用户。
- 数据存储：后端运行后会在 `backend/data` 下生成 H2 数据库文件。

## 接口摘要

- `POST /api/auth/register` 注册
- `POST /api/auth/login` 登录
- `GET /api/users?keyword=` 查询用户
- `POST /api/users` 新增用户
- `PUT /api/users/{id}` 修改用户
- `DELETE /api/users/{id}` 删除用户
