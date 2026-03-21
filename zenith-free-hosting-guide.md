# 🚀 Zenith: Free Live Hosting Guide
*How to host Zenith globally for free and use your GitHub Student Developer Pack to make it look professional!*

---

## The Master Plan
Since Zenith is mostly a **Frontend React App** right now, you don't need a heavy, complicated server to host it. 

You can host it on **Vercel** (the industry standard for React apps, which is 100% free forever for students and hobbyists) and then use your **GitHub Student Developer Pack** to get a free **custom professional domain name** (like `www.yourname-zenith.me` or `www.zenithapp.tech`).

---

### Step 1: Upload Your Code to GitHub
Vercel connects directly to GitHub. Whenever you save new code to GitHub, Vercel will automatically detect it and update your live website instantly!

1. Go to **[GitHub.com](https://github.com)** and log in.
2. Click the **+** icon in the top right to create a **New Repository**.
3. Name it `zenith-platform` (or similar), set it to Public or Private, and don't add a README.
4. Follow GitHub's instructions to push your existing code from your computer up to GitHub. *(If you need exact terminal commands for this, just ask me!)*

---

### Step 2: Host for FREE on Vercel
Vercel literally takes 60 seconds to set up.

1. Go to **[Vercel.com](https://vercel.com/)** and sign up using your **GitHub account**.
2. Click **Add New** > **Project** on your dashboard.
3. Vercel will show you a list of your GitHub repositories. Find your new `zenith-platform` repository and click **Import**.
4. Vercel is very smart; it will automatically detect you are using **Vite** and **React**. 
5. You don't need to change any settings! Just click the big **Deploy** button.
6. *Wait about 1-2 minutes. Vercel is building the app. When it finishes, it will give you a free live URL (something like `zenith-platform-nine.vercel.app`)!*

> **✅ Pro Tip Handled!** 
> I just automatically created a file called `vercel.json` in your project folder right now. React apps sometimes break when you refresh the page on a live website (giving a `404 Not Found` error). The file I just created tells Vercel how to handle the page routing correctly so that bug never happens to you!

---

### Step 3: Use Your GitHub Student Developer Pack! 🎓
Your Vercel link (`.vercel.app`) works perfectly, but since you have the GitHub Student Developer Pack, you can get a super professional `.me`, `.tech`, or `.live` domain name absolutely free for 1 year!

1. Go to the **[GitHub Student Developer Pack page](https://education.github.com/pack)** and log in.
2. Look for the **Namecheap** or **Name.com** offers (they both give free 1-year domain names to students).
3. Click the link to claim your free domain (e.g., `lucifer-zenith.me`).
4. Once you own the domain, go back to your **Vercel Dashboard**.
5. Go to your Zenith project > **Settings** > **Domains**.
6. Type in your brand new domain name (`lucifer-zenith.me`) and click **Add**.
7. Vercel will give you a small piece of code (called a DNS Record or CNAME) to paste inside your Namecheap/Name.com account to link the two together.
8. *Within minutes, your app is live on a custom professional domain!*

---
*Ready to start? Before we begin, do you already have your Zenith code uploaded to a GitHub repository, or do you need me to help you run the Git commands in your terminal to create one right now?*
