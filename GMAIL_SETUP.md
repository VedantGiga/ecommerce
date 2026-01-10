# Gmail Setup for OTP Emails

## Steps to Enable Gmail for OTP:

### 1. Enable 2-Factor Authentication
- Go to Google Account settings
- Security → 2-Step Verification → Turn On

### 2. Generate App Password
- Go to Google Account → Security
- 2-Step Verification → App passwords
- Select app: Mail
- Select device: Other (Custom name) → "Ecommerce App"
- Copy the 16-character password

### 3. Update .env file
Replace `your-gmail-app-password` with the generated app password:

```env
EMAIL_USER="jhaderajat@gmail.com"
EMAIL_PASS="abcd efgh ijkl mnop"  # Your 16-character app password
```

### 4. Test OTP
- Register with any email
- OTP will be sent to that email address
- Check spam folder if not in inbox

## Current Status:
- ✅ Email configured: jhaderajat@gmail.com
- ❌ App password needed
- ✅ HTML email template ready
- ✅ Error handling added

## After Setup:
- OTP will be sent to user's email
- No more console logging
- Professional email template
- 10-minute expiry