# Fix Gmail Authentication Error

## The Error:
`535-5.7.8 Username and Password not accepted`

## Solution - Gmail App Password Setup:

### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account](https://myaccount.google.com/)
2. Click **Security** (left sidebar)
3. Under "Signing in to Google" → **2-Step Verification**
4. Click **Get Started** and follow the setup

### Step 2: Generate App Password
1. Go back to **Security** page
2. Under "Signing in to Google" → **2-Step Verification**
3. Scroll down to **App passwords**
4. Click **App passwords**
5. Select app: **Mail**
6. Select device: **Other (Custom name)**
7. Type: **"Ecommerce App"**
8. Click **Generate**
9. **Copy the 16-character password** (like: abcd efgh ijkl mnop)

### Step 3: Update .env File
Replace the EMAIL_PASS with your app password:

```env
EMAIL_USER="jhaderajat@gmail.com"
EMAIL_PASS="abcd efgh ijkl mnop"  # Your 16-character app password (no spaces)
```

### Step 4: Restart Server
```bash
npm run dev
```

## Current Status:
- ✅ Error handling added
- ✅ Fallback to console OTP
- ❌ Gmail app password needed
- ✅ Professional email template ready

## After Setup:
- OTP will be sent to user's email
- No more authentication errors
- Clean console messages

## For Testing (Current):
- OTP is shown in console with 📧 emoji
- Use that OTP for verification
- Once Gmail is set up, emails will work