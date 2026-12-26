# 个人作品集

使用 React 和 Vite 构建。

## 本地预览

```powershell
npm.cmd install
npm.cmd run dev
```

## 发布

```powershell
npm.cmd ci
npm.cmd run build
```

Render 静态站点的根目录留空，构建命令填写 `npm ci && npm run build`，发布目录填写 `dist`。

仓库也包含预先构建的 `dist`，便于直接发布。修改源码后请重新构建并提交更新后的 `dist`。
