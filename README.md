# Gokul Raj V - Personal Portfolio Website

A clean, modern, recruiter-friendly, minimalist personal portfolio website built with semantic HTML5, modern CSS3, and vanilla JavaScript.

---

## 🚀 How to Host This Website for Free on GitHub Pages

You can host this entire portfolio for **100% free** on **GitHub Pages** with custom domain support and automatic HTTPS. Follow either of the two easy methods below:

### Method 1: Using GitHub Web (Easiest & No Tools Required)

1. **Sign in to GitHub**:
   - Go to [github.com](https://github.com) and sign in (or create a free account).
2. **Create a New Repository**:
   - Click the **`+`** icon in the top-right corner and select **New repository**.
   - Repository name: Enter `portfolio` (or `yourusername.github.io`).
   - Visibility: Select **Public**.
   - **"Add a README file"**: It is **not mandatory**! 
     - *If you leave it unchecked*: You can click the upload link right away.
     - *If you checked it*: That is totally fine! Simply click **Add file** > **Upload files** on your repository page.
   - Click **Create repository**.
3. **Upload Your Files**:
   - On the repository page, click **Add file** > **Upload files** (or "uploading an existing file").
   - Drag and drop all the files and folders from this `Portfolio` directory into GitHub:
     - `index.html`
     - `.nojekyll`
     - `css/` folder (with `styles.css`)
     - `js/` folder (with `main.js`)
     - `assets/` folder (with `favicon.svg`, `Gokul_Raj_V_Resume.pdf`, and `images/`)
   - Click **Commit changes**.
4. **Enable Free GitHub Pages**:
   - In your GitHub repository, click on **Settings** (tab on the top right).
   - On the left sidebar, click **Pages**.
   - Under **Build and deployment** > **Branch**:
     - Select branch: `main` (or `master`).
     - Folder: select `/ (root)`.
     - Click **Save**.
5. **Your Live Website URL**:
   - Within 1–2 minutes, your website will be live at:
     ```
     https://<your-github-username>.github.io/portfolio/
     ```
     *(Or `https://<your-github-username>.github.io/` if you named the repo `yourusername.github.io`)*

---

### Method 2: Using Git Terminal (For Developers)

If you have Git installed:

```bash
# 1. Initialize git in this portfolio folder
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit: Gokul Raj V minimalist portfolio"

# 4. Set branch to main
git branch -M main

# 5. Connect to your GitHub repository
git remote add origin https://github.com/<your-username>/portfolio.git

# 6. Push to GitHub
git push -u origin main
```

Then go to **Repository Settings > Pages**, select `main` branch, and click **Save**.

---

## 📝 Customization & Future Updates

- **Replace Resume**:
  Simply overwrite `assets/Gokul_Raj_V_Resume.pdf` with any updated resume PDF, keeping the exact same filename.
- **Update Social Links**:
  In `index.html`, search for `https://linkedin.com` or `https://github.com` in the Contact section to paste your personal profile usernames.
- **Update Contact Info**:
  Email: `gokulraj.course@gmail.com`
  Phone: `+91 6369017733`
  Location: Puducherry, India

---

## 🎨 Design System & Highlights
- **Palette**: Clean White (`#FFFFFF`), Light Grey (`#F7F8FA`), Dark Navy text (`#172033`), Royal Blue accent (`#2563EB`).
- **Typography**: Inter (with modern system font fallback stack).
- **Features**: Smooth scrolling, mobile hamburger navigation, accessible project detail modals, dynamic copyright year, and 1-click clipboard copy for email/phone.
- **Performance**: Zero external build dependencies, sub-second load times, 100% SEO & recruiter ready.
