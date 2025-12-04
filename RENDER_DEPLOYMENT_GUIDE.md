# Deploying Blog App to Render

## Prerequisites
- GitHub account (push your code there)
- Render account (https://render.com)
- MongoDB Atlas account (free tier available)
- Cloudinary account (free tier available)

---

## Part 1: Set Up MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Add a database user (note username & password)
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/blog_db?retryWrites=true&w=majority`
5. Save this for later (you'll paste it in Render env vars)

---

## Part 2: Set Up Cloudinary

1. Go to https://cloudinary.com
2. Sign up (free tier has 25GB storage)
3. Copy your **Cloud Name**, **API Key**, and **API Secret**
4. Save these for later

---

## Part 3: Push Code to GitHub

1. Initialize git in your project root (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a GitHub repo and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/blog.git
   git branch -M main
   git push -u origin main
   ```

---

## Part 4: Deploy Backend to Render

### 4.1 Create a Web Service on Render

1. Go to https://render.com and sign in
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repo
4. Select the repository
5. Fill in details:
   - **Name**: `blog-api` (or your choice)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Root Directory**: `backend` ← **IMPORTANT**

### 4.2 Add Environment Variables

1. Scroll to **"Environment"** section
2. Add these variables:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_db?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_here_at_least_32_chars_long
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
FRONTEND_URL=https://your-frontend-service.onrender.com
NODE_ENV=production
PORT=5000
```

3. Click **"Create Web Service"**

### 4.3 Wait for Deployment

- Render will build and deploy automatically
- Once deployed, you'll see a live URL like: `https://blog-api-xxxx.onrender.com`
- Test it: Visit `https://blog-api-xxxx.onrender.com/api/health`
- You should see: `{"status":"Server is running"}`

### 4.4 Seed Your Database (Optional)

Once backend is live, you can seed the database by temporarily running:

1. Create a file `seed-prod.js` at project root and deploy, or
2. Use MongoDB Atlas UI to directly insert sample data, or
3. Run locally:
   ```bash
   MONGO_URI="your-atlas-uri" node backend/seed.js
   ```

---

## Part 5: Deploy Frontend to Render

### 5.1 Create a Static Site on Render

1. Go to https://render.com
2. Click **"New +"** → **"Static Site"**
3. Connect your GitHub repo
4. Fill in details:
   - **Name**: `blog-web` (or your choice)
   - **Root Directory**: `frontend` ← **IMPORTANT**
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

### 5.2 Add Environment Variables

1. Scroll to **"Environment"** section
2. Add:

```
VITE_API_URL=https://blog-api-xxxx.onrender.com/api
```

(Replace `blog-api-xxxx` with your actual backend service name)

3. Click **"Create Static Site"**

### 5.3 Wait for Deployment

- Render will build and deploy automatically
- Once done, you'll get a live URL like: `https://blog-web-xxxx.onrender.com`
- Click it to open your blog!

---

## Part 6: Update Backend CORS & Frontend API URL

After frontend is deployed, update the backend environment variable:

1. Go to your backend service on Render
2. Click **"Environment"**
3. Update `FRONTEND_URL` to: `https://blog-web-xxxx.onrender.com`
4. Redeploy (click **"Manual Deploy"** → **"Latest"**)

---

## Part 7: Test Your Deployment

1. Open your frontend URL
2. Try these actions:
   - View home page (should show seeded posts if you ran seed)
   - Register a new account
   - Log in
   - Click the Admin link in the sidebar
   - Try creating/deleting posts

---

## Troubleshooting

### ❌ "No posts shown" or API errors
- Check backend is running: Visit `/api/health` on your backend URL
- Check env vars are set correctly on Render
- Make sure MongoDB URI is correct

### ❌ "Failed to fetch from API"
- Check `VITE_API_URL` env var is set on frontend
- Check `FRONTEND_URL` env var is set on backend
- Make sure CORS is enabled (it is by default)

### ❌ "Build failed on Render"
- Check build logs on Render dashboard
- Make sure `package.json` exists in both `frontend/` and `backend/` folders
- Run locally first: `npm install && npm run build` (frontend) and `npm start` (backend)

### ❌ Images not uploading
- Verify Cloudinary credentials are correct
- Check Cloudinary account isn't over storage quota

---

## Summary of URLs

Once deployed:
- **Backend API**: `https://blog-api-xxxx.onrender.com/api`
- **Frontend**: `https://blog-web-xxxx.onrender.com`

---

## Optional: Set up GitHub Actions for auto-deploy

You can configure Render to auto-deploy when you push to GitHub. Render detects changes automatically, so you just need to commit and push!

Example workflow:
```bash
git add .
git commit -m "Add new feature"
git push origin main
```
Render will automatically trigger a rebuild and redeploy.
