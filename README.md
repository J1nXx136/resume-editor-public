# Local Resume Editor

一个可本地运行的单页简历编辑器。内容保存在 `data/resume.json`，可实时预览并导出 A4 PDF。

## Start

```bash
pnpm install
pnpm dev
```

在另一个终端运行：

```bash
pnpm dev:server
```

浏览器访问 `http://127.0.0.1:5173`。点击“保存”会更新本地 JSON；点击“导出 PDF”会创建 `output/pdf/resume.pdf`。

## Privacy

此公开版本仅包含虚构示例资料，未包含真实简历、照片、联系方式或原始文档。提交前请再次检查 `data/resume.json`。
