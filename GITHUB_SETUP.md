# Add this project to GitHub

Your repo is ready: initial commit is done with **106 files** (no `node_modules` or build artifacts).

## 1. Create a new repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Choose a name (e.g. `marketplace` or `backend-operations-panel`)
3. Leave it **empty** (no README, .gitignore, or license)
4. Click **Create repository**

## 2. Connect and push

In your terminal, from the project root (`/Users/rohitdubey/Documents/code/marketplace`):

```bash
# Add your new repo as remote (replace YOUR_USERNAME and YOUR_REPO with yours)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main
```

If you use SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## 3. Done

After pushing, your code will be on GitHub. Clone elsewhere with:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
cd "admin-panel/Backend Operations Control Panel (2)"
npm install
npm run dev
```
