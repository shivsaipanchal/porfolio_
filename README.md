# Shiv Sai Panchal — Industrial AI & Automation Portfolio

This version follows the uploaded reference layout: a dark fixed left navigation, a narrow profile/about column, and a clean content area with project cards and a journal section.

## Run locally
1. Install Node.js LTS.
2. Extract the ZIP and open the folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the localhost URL shown by Vite.

## Before publishing
- Review the email, phone number, LinkedIn and GitHub links in `src/App.jsx`.
- Verify experience dates, responsibilities, certificate names and publication details.
- Add real GitHub repositories, screenshots and measured results to projects.
- Prototype concepts are explicitly labelled as concepts. Do not describe them as deployed factory solutions unless implemented and validated.

## Build
Run `npm run build`. The production files are generated in `dist/`.

## Publish with GitHub and Vercel
Vercel builds and publishes the portfolio automatically whenever changes are pushed to the connected GitHub repository's production branch. The project configuration is in `vercel.json`.

1. Install Git for Windows if `git --version` is not recognized.
2. Create a GitHub repository and set its default branch to `main`. Do not initialize it with a README, license, or `.gitignore`.
3. In the project folder, open a terminal and run:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```
   Replace the remote URL with the URL of your GitHub repository.
4. Sign in to [Vercel](https://vercel.com) with GitHub, choose **Add New → Project**, import your repository, and click **Deploy**. The project uses Vite and outputs the built site to `dist`.
5. Vercel will show the website URL when the deployment completes. Future pushes to the production branch trigger a new deployment automatically.

After setup, edit files locally and push the changes to `main` to publish an update:
```bash
git add .
git commit -m "Update portfolio"
git push
```
