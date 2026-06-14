#!/bin/bash
# =============================================
# ⚡ One-Click Deploy to GitHub Pages
# =============================================

cd /Users/laughing/.haiclaw/workspace/pbl_site

echo "⚡ Kirchhoff PBL — Deploy to GitHub Pages"
echo "========================================="
echo ""

# Step 1: Configure Git
echo "📝 Step 1: Configure Git"
echo ""
read -p "  你的名字 (用于 Git 提交): " GIT_NAME
read -p "  你的邮箱 (用于 Git 提交): " GIT_EMAIL

git config --global user.name "$GIT_NAME"
git config --global user.email "$GIT_EMAIL"
echo "  ✅ Git configured"
echo ""

# Step 2: Clean up extra files
echo "🧹 Cleaning up..."
rm -f deploy.sh setup-github.sh
git add .
git commit -m "Add deployment scripts" 2>/dev/null || true
echo ""

# Step 3: Get GitHub username
echo "📝 Step 2: GitHub Repository"
echo ""
echo "  请先在浏览器打开 https://github.com/new"
echo "  创建一个名为 kirchhoff-pbl 的 Public 仓库"
echo ""
read -p "  创建好后，输入你的 GitHub 用户名: " GH_USER

REPO_URL="https://github.com/$GH_USER/kirchhoff-pbl.git"

echo ""
echo "🔗 Adding remote: $REPO_URL"
git remote add origin "$REPO_URL"

# Step 4: Push
echo ""
echo "📤 Pushing to GitHub..."
echo "  当提示输入用户名和密码时："
echo "  - Username: $GH_USER"
echo "  - Password: 使用 Personal Access Token (不是登录密码)"
echo ""
echo "  💡 如果没有 Token，去这里创建："
echo "  https://github.com/settings/tokens/new"
echo "  勾选 'repo' 权限，生成后复制 Token"
echo ""

git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================="
    echo "✅ 部署成功！"
    echo "========================================="
    echo ""
    echo "🌐 你的分享链接 (1-2分钟后生效):"
    echo "https://$GH_USER.github.io/kirchhoff-pbl/"
    echo ""
    echo "⚙️ 如果无法访问，请打开："
    echo "https://github.com/$GH_USER/kirchhoff-pbl/settings/pages"
    echo "设置: Source = Deploy from a branch, Branch = main, Folder = / (root)"
    echo ""
else
    echo ""
    echo "❌ 推送失败"
    echo ""
    echo "可能的原因："
    echo "1. 仓库还没有在 GitHub 上创建"
    echo "2. 用户名或 Token 不正确"
    echo "3. Token 没有 'repo' 权限"
    echo ""
    echo "请检查后重新运行此脚本"
fi
