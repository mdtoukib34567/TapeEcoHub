# TapeEcoHub

**English + 中文** community directory of the TapeOut ecosystem: core tools, award winners, community builders (non-winners) and projects currently being built.

Pure HTML / CSS / JavaScript. No build step, no install. Works directly on GitHub Pages.

---

## 📁 Files

| File | What it does |
|---|---|
| \`index.html\` | Page structure (you don't need to edit this) |
| \`styles.css\` | Design / colours |
| \`app.js\` | Logic: language toggle, search, filters, submit form |
| \`projects.js\` | **⭐ All project data. Edit only this file to update the site.** |
| \`README.md\` | This guide |

---

## 🚀 Part 1 — Put the website on GitHub Pages

### A. Create the repository
1. Log in at <https://github.com>.
2. Click **+** (top right) → **New repository**.
3. Repository name: \`tapeecohub\`
4. Choose **Public**, then click **Create repository**.

### B. Upload the files
1. On the new empty repository page, click **uploading an existing file**.
2. Unzip \`TapeEcoHub-GitHub-Pages.zip\`.
3. Drag these 5 files into the upload box (not the zip, and not a folder):
   \`index.html\`, \`styles.css\`, \`app.js\`, \`projects.js\`, \`README.md\`
4. Click **Commit changes**.

> Using Git on your PC instead? In the folder with the files run:
> \`\`\`
> git init
> git add .
> git commit -m "TapeEcoHub first version"
> git branch -M main
> git remote add origin https://github.com/YOUR-USERNAME/tapeecohub.git
> git push -u origin main
> \`\`\`

### C. Turn on GitHub Pages
1. Open the repository → **Settings** → **Pages** (left menu).
2. Under **Build and deployment** → **Source**: choose **Deploy from a branch**.
3. **Branch**: \`main\`, folder: \`/ (root)\` → **Save**.
4. Wait 1–2 minutes and refresh the page. Your site address appears at the top:

   \`https://YOUR-USERNAME.github.io/tapeecohub/\`

---

## ✏️ Part 2 — Add or edit a project (projects.js)

1. Open your repository on GitHub and click **projects.js**.
2. Click the **✏️ pencil** icon (top right of the file).
3. To **add** a project, copy this block:

\`\`\`js
  {
    section: "building",
    name: "My New Project",
    nameZh: "我的新项目",
    handle: "@myhandle",
    x: "https://x.com/myhandle",
    url: "",
    category: "Tool",
    tags: ["Tool", "X Layer"],
    desc: "One short sentence about the project in English.",
    descZh: "用一句中文简单介绍这个项目。",
  },
\`\`\`

4. Paste it at the **end of the list, just before the last line \`];\`**
5. Change the text inside the \`"quotes"\`. Keep every comma and quote.
6. Click **Commit changes**. The live site updates in about 1 minute.

**To edit** a project: find it in \`projects.js\`, change its text, then **Commit changes**.
**To delete** a project: delete its whole block from \`{\` to \`},\`.

### Field guide
| Field | Meaning |
|---|---|
| \`section\` | \`"ecosystem"\` · \`"winners"\` · \`"community"\` · \`"building"\` |
| \`badge\` | Winners only: \`"first"\` · \`"second"\` · \`"third"\` · \`"cf"\` |
| \`prize\` / \`prizeZh\` | Winners only: prize text |
| \`category\` | \`Protocol\` \`Storage\` \`DevTool\` \`Social\` \`Media\` \`AI\` \`Game\` \`DeFi\` \`Launchpad\` \`Tool\` \`Directory\` |
| \`url\` | Website / GitHub link. No link? Write \`""\` |
| \`x\` / \`handle\` | X profile link and @handle. None? Write \`""\` |

> ⚠️ Only use real links. Never invent a website address.

### Tip: builders can prepare their own entry
On the website, click **Submit Project**, fill in the form and press **Generate Entry**. It creates a ready \`projects.js\` block with a **Copy** button. The form does not send anything automatically — the builder copies the text and sends it to you.

---

## 🇨🇳 中文说明

### 一、发布到 GitHub Pages
1. 登录 <https://github.com> → 右上角 **+** → **New repository**。
2. 名称填 \`tapeecohub\`，选择 **Public**，点击 **Create repository**。
3. 解压 \`TapeEcoHub-GitHub-Pages.zip\`，点击 **uploading an existing file**，把 5 个文件（\`index.html\`、\`styles.css\`、\`app.js\`、\`projects.js\`、\`README.md\`）拖进去，点击 **Commit changes**。
4. 进入 **Settings** → **Pages** → **Source** 选择 **Deploy from a branch**，分支选 \`main\`，目录选 \`/ (root)\`，点击 **Save**。
5. 等待 1–2 分钟，网站地址为 \`https://你的用户名.github.io/tapeecohub/\`。

### 二、添加 / 修改项目
1. 打开仓库中的 **projects.js**，点击 **✏️** 编辑。
2. 复制上面的模板，粘贴到列表末尾、最后一行 \`];\` **之前**。
3. 修改引号 \`" "\` 里的文字，保留所有逗号和引号。
4. 点击 **Commit changes**，约 1 分钟后网站自动更新。

\`section\` 可选值：\`"ecosystem"\`（生态系统）、\`"winners"\`（获奖项目）、\`"community"\`（社区项目 / 未获奖）、\`"building"\`（正在建设）。
没有链接时请写 \`""\`，不要编造网址。
