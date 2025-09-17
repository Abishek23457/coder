# 🚀 Code Learner - Installation Guide

## ⚠️ PowerShell Issue Fix (Windows)

If you're getting PowerShell execution policy errors, use **Command Prompt (cmd)** instead of PowerShell.

### **Quick Fix Steps:**

1. **Open Command Prompt (cmd)** - NOT PowerShell
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to project directory:**
   ```cmd
   cd "C:\Users\abish\Downloads\dev-dungeon-learn-main\dev-dungeon-learn-main"
   ```

3. **Install dependencies:**
   ```cmd
   npm install
   ```

4. **Start the application:**
   ```cmd
   npm run dev
   ```

## 🔧 Alternative Solutions

### **Option 1: Use Command Prompt**
```cmd
npm install
npm run dev
```

### **Option 2: Fix PowerShell (Advanced)**
1. Open PowerShell as Administrator
2. Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
3. Type `Y` to confirm
4. Now you can use PowerShell normally

### **Option 3: Use the Batch File**
Double-click `start.bat` in the project folder

## 🎯 What Should Happen

After running `npm install`, you should see:
- Dependencies being downloaded and installed
- No error messages
- A `node_modules` folder created
- The app should start with `npm run dev`

## 🆘 If Still Having Issues

1. **Clear npm cache:**
   ```cmd
   npm cache clean --force
   ```

2. **Delete and reinstall:**
   ```cmd
   rmdir /s node_modules
   del package-lock.json
   npm install
   ```

3. **Check Node.js version:**
   ```cmd
   node --version
   ```
   Should be 16 or higher.

## ✅ Success Indicators

You'll know it's working when:
- `npm install` completes without errors
- `npm run dev` starts the development server
- Browser opens to `http://localhost:8080`
- You see "Code Learner" application

---

**Need help?** The issue is almost always solved by using Command Prompt instead of PowerShell! 🎓