# Publish Divyanshi's portfolio

## 1. Create the public GitHub repository

Create an empty repository named `divyanshi-portfolio` under the GitHub account you want to own this site. Choose **Public** and do not pre-create a README, license, or `.gitignore` (these are already in this folder).

GitHub's new-repository page: https://github.com/new

## 2. Push the site from Windows PowerShell

Extract `divyanshi-portfolio.zip`. Open PowerShell in the extracted `divyanshi-portfolio` folder (the one containing `index.html`) and run:

```powershell
git init
git add .
git commit -m "Create Divyanshi Mangal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/divyanshi-portfolio.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with the account that owns the new repository. Git must be installed and authenticated with GitHub.

## 3. Deploy on Vercel

1. Open https://vercel.com/new and sign in.
2. Choose **Import Git Repository** and select `divyanshi-portfolio`.
3. Use the **Other** framework preset. Leave Build Command and Output Directory empty.
4. Click **Deploy**. The root `index.html` is served as the homepage.

After deployment, Vercel will show the production URL. Each push to the repository's production branch will trigger a new deployment.
