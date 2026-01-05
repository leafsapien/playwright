# 🎭 Playwright Tests

> 🎓 **She Codes 2026 MasterClass Learning Project**  
> Welcome to the Playwright testing suite for a crowdfunding platform for urban gardens lovingly named "Harvest Circle"! This project is designed to teach absolute beginners how to write, run, and debug automated tests using Playwright. Get ready to level up your testing skills! 🚀

---

## 📚 Table of Contents

- [What You'll Learn](#-what-youll-learn)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Installing VS Code Extension](#-installing-vs-code-extension)
- [Your First Test Run](#-your-first-test-run)
- [What Are We Testing?](#-what-are-we-testing)
- [Understanding the Tests](#-understanding-the-tests)
- [Project Structure](#-project-structure)
- [Commands Cheatsheet](#-commands-cheatsheet)
- [Debugging Like a Pro](#-debugging-like-a-pro)
- [Viewing Test Reports](#-viewing-test-reports)
- [Writing Your Own Tests](#-writing-your-own-tests)
- [Troubleshooting](#-troubleshooting)
- [Next Steps](#-next-steps)

---

## 🌟 What You'll Learn

By working through this project, you'll master:

- ✅ Setting up Playwright from scratch
- ✅ Running automated browser tests
- ✅ Testing user login flows and navigation
- ✅ Using locators to find elements on a page
- ✅ Writing assertions to verify expected behavior
- ✅ Debugging tests when things go wrong
- ✅ Reading test reports like a professional tester
- ✅ Using the VS Code Playwright extension for visual testing

---

## 📋 Prerequisites

Before you begin, make sure you have:

- ✅ **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
  - Check your version: `node --version`
- ✅ **A code editor** - We recommend [VS Code](https://code.visualstudio.com/)
- ✅ **Basic command line knowledge** - Don't worry, we'll guide you!
- ✅ **A stable internet connection** - For downloading Chromium (~150MB)

---

## 🚀 Getting Started

### Step 1: Clone This Repository

Open your terminal and run:

```bash
# Clone the repository
git clone <your-repo-url-here>

# Navigate into the project folder
cd playwright
```

### Step 2: Install Dependencies

This installs all the packages your project needs (Playwright, TypeScript, etc.):

```bash
npm install
```

💡 **What just happened?**  
npm (Node Package Manager) read your `package.json` file and installed Playwright and other tools into a `node_modules` folder.

### Step 3: Install Playwright Browsers

This is the **magic step** that downloads the browsers Playwright will use:

```bash
npx playwright install chromium
```

💡 **What's happening here?**
- Downloads **Chromium** (Chrome-like browser)
- Total size: ~150MB
- This is a **one-time setup**!
- **Note:** We're focusing on Chromium only for this MasterClass to keep things simple!

⏱️ **Pro tip:** This might take a few minutes depending on your internet speed. Perfect time for a coffee break! ☕

---

## 🎨 Installing VS Code Extension

The Playwright Test extension makes running and debugging tests SUPER easy with a visual interface!

### Installation Steps:

1. **Open VS Code**
2. Click on the **Extensions** icon in the sidebar (or press `Ctrl+Shift+X` / `Cmd+Shift+X`)
3. Search for **"Playwright Test for VSCode"**
4. Click **Install** on the official extension by Microsoft
5. Look for the **Testing** icon (🧪) in your sidebar - that's your new best friend!
6. Go ahead and install **Playwright Snippets** while you're at it

### How to Use the Extension:

Once installed, you'll see:

- 🎯 **Play buttons** next to each test - Click to run individual tests
- 🐛 **Debug icons** - Click to debug with breakpoints
- ✅ **Green checkmarks** - Tests that passed
- ❌ **Red X marks** - Tests that failed
- 👁️ **Watch mode** - Automatically reruns tests when you save files

**Visual Testing Superpowers:**
- Run tests without touching the terminal
- See test results inline in your code
- Click on failures to jump to the exact line
- Record videos of test failures automatically

---

## 🏃‍♀️ Your First Test Run

Let's run your tests! You have several options:

### Option 1: Run All Tests (Headless Mode)

"Headless" means browsers run invisibly in the background (super fast!):

```bash
npm test
```

or

```bash
npx playwright test
```

### Option 2: Watch the Browsers in Action (Headed Mode)

See the actual browsers open and tests execute:

```bash
npm run test:headed
```

or

```bash
npx playwright test --headed
```

🎬 **Cool, right?!** You'll see browser windows pop up, navigate to the website, click buttons, and fill forms automatically!

### Option 3: UI Mode (Visual Interactive Mode)

The most beginner-friendly way - a visual interface to run and explore tests:

```bash
npm run test:ui
```

or

```bash
npx playwright test --ui
```

**UI Mode gives you:**
- 🖱️ Click to run specific tests
- 👀 Watch tests execute step-by-step
- 🔍 Inspect the DOM at each step
- ⏮️ Time travel through test execution
- 📸 See screenshots and videos

### Option 4: Debug Mode (Step Through Line-by-Line)

Perfect for understanding what each line of code does:

```bash
npm run test:debug
```

or

```bash
npx playwright test --debug
```

**Debug Mode opens Playwright Inspector** where you can:
- ▶️ Play, pause, and step through tests
- 🔎 See which line is executing
- 🕵️ Inspect page elements in real-time
- 📝 See console logs and network requests

---

## 🎯 What Are We Testing?

**Test Website:** [Harvezt Cirkle](https://harveztcirkle.netlify.app/)

Harvezt Cirkle is a crowdfunding platform for urban gardens where people can:
- 🌱 Create projects for urban farming initiatives
- 💰 Pledge money to support projects
- 👤 Create accounts and manage profiles
- 🔐 Login and logout

**Test Credentials:**
- **Username:** `test123`
- **Password:** `password`

---

## 🧪 Understanding the Tests

We have two test files in the `tests/` folder:

### 1. `crowdfunding.spec.ts` - Main Test Suite

This file contains the real tests for our crowdfunding platform!

#### Test 1: "home page shows login and signup links"

**What it does:**
1. Opens the Harvezt Cirkle homepage
2. Checks that "Log Out" is NOT visible (we're logged out)
3. Verifies the navigation bar is visible
4. Checks "Home" link exists
5. Checks "Login" link exists
6. Verifies there are exactly 2 "Sign up" buttons

**What you learn:**
- Using `page.goto()` to navigate
- Using `getByRole('navigation')` to find elements
- Assertions like `toBeVisible()` and `toBeHidden()`
- Counting elements with `toHaveCount()`

#### Test 2: "user can log in"

**What it does step-by-step:**
1. Opens the homepage
2. Confirms we're logged out (no "Log Out" link)
3. Clicks the "Login" link
4. Verifies we're on the login page (sees "Login to Your Account")
5. Fills in username: `test123`
6. Fills in password: `password`
7. Clicks the "Login" button
8. Verifies we're now logged in by checking:
   - ✅ "Logout" link IS visible
   - ✅ "My Details" link IS visible
   - ✅ "Create Project" link IS visible
   - ❌ "Login" link is now hidden

**What you learn:**
- Form interactions with `page.getByLabel()` and `fill()`
- Button clicks with `page.getByRole('button')`
- Testing multi-step user flows
- Verifying state changes (logged out → logged in)

### 2. `example.spec.ts` - Playwright Demo Tests

These are basic example tests from Playwright:
- ✅ Checking a page title
- ✅ Clicking a link and verifying navigation

**Purpose:** Great reference for basic Playwright syntax!

---

## 📁 Project Structure

```
playwright/
├── 📄 package.json                  # Project dependencies and npm scripts
├── ⚙️ playwright.config.ts          # Playwright configuration (browsers, reporters, etc.)
├── 📖 readme.md                     # This file! Your guide to everything
├── 🗂️ tests/                        # All your test files go here
│   ├── crowdfunding.spec.ts        # Main crowdfunding tests
│   └── example.spec.ts             # Playwright demo tests
├── 📊 playwright-report/            # HTML test reports (auto-generated)
│   └── index.html                  # Open this to see test results
├── 📋 test-results/                 # Detailed test execution results
│   ├── screenshots/                # Screenshots of failures
│   └── traces/                     # Recorded traces for debugging
└── 🧩 node_modules/                 # Installed packages (don't edit!)
```

**Important Files:**

- **`playwright.config.ts`** - Controls how tests run:
  - Which browsers to use (Chromium, Firefox, WebKit)
  - Where test files are located (`tests/` folder)
  - How many times to retry failed tests
  - Report settings

- **`*.spec.ts` files** - Your actual tests:
  - Must be in the `tests/` folder
  - Must end with `.spec.ts`
  - Each file can have multiple tests

---

## 🛠️ Commands Cheatsheet

Here are all the commands you'll need:

### Running Tests

```bash
# Run all tests (headless, all browsers)
npm test
npx playwright test

# Run tests in headed mode (see browsers)
npm run test:headed
npx playwright test --headed

# Run tests in UI mode (interactive visual mode)
npm run test:ui
npx playwright test --ui

# Run a specific test file
npx playwright test crowdfunding.spec.ts

# Run tests matching a title
npx playwright test -g "login"

# Note: We're using Chromium only for this MasterClass!
```

### Debugging

```bash
# Debug mode (step through tests)
npm run test:debug
npx playwright test --debug

# Debug a specific test
npx playwright test crowdfunding.spec.ts --debug

# Generate code by recording your actions
npm run codegen
npx playwright codegen https://harveztcirkle.netlify.app/
```

### Reports

```bash
# View last test report
npm run report
npx playwright show-report

# Run tests and show report automatically
npx playwright test --reporter=html
```

---

## 🐛 Debugging Like a Pro

When tests fail (and they will - it's totally normal!), here are your debugging superpowers:

### 1. Use UI Mode (Easiest!)

```bash
npm run test:ui
```

**Why it's awesome:**
- See exactly where tests fail
- Inspect the page at that moment
- See what the test was looking for
- Time-travel through test execution

### 2. Use Debug Mode

```bash
npm run test:debug
```

**Features:**
- Pause execution at any point
- Step through code line by line
- See live page state
- Try different selectors in the console

### 3. Use Playwright Codegen (Code Generator)

```bash
npm run codegen
```

**What it does:**
- Opens a browser window
- Records your actions (clicks, typing, navigation)
- Generates Playwright code automatically
- Perfect for learning selectors!

**How to use:**
1. Run the command
2. Interact with the website normally
3. Copy the generated code
4. Paste into your test file
5. Customize as needed

### 4. Add Console Logs

Add `console.log()` statements in your tests:

```typescript
await page.goto('https://harveztcirkle.netlify.app/');
console.log('✅ Navigated to homepage');

await page.getByRole('link', { name: 'Login' }).click();
console.log('✅ Clicked login link');
```

### 5. Take Screenshots

Capture what the page looks like at any point:

```typescript
await page.screenshot({ path: 'debug-screenshot.png' });
```

### 6. Pause Execution

Add `await page.pause()` to stop and inspect:

```typescript
await page.goto('https://harveztcirkle.netlify.app/');
await page.pause(); // Opens inspector here!
```

---

## 📊 Viewing Test Reports

After running tests, Playwright generates beautiful HTML reports!

### Opening the Report

```bash
npm run report
```

or

```bash
npx playwright show-report
```

**What you'll see:**

- 📈 **Overview:** How many tests passed/failed
- ⏱️ **Duration:** How long each test took
- 🌐 **Browser breakdown:** Results per browser (Chromium, Firefox, WebKit)
- 📸 **Screenshots:** Visual proof of failures
- 🎬 **Traces:** Click to see step-by-step video-like playback
- 📝 **Logs:** Console output and error messages

### Understanding Test Results

- ✅ **Green checkmark:** Test passed! 🎉
- ❌ **Red X:** Test failed (click to see why)
- ⏭️ **Skipped:** Test was skipped (usually intentional)
- 🔄 **Flaky:** Test passed after retry (investigate why!)

**Pro tip:** When a test fails, click on it in the report to see:
1. The exact error message
2. Which line of code failed
3. A screenshot of the page at failure
4. The full trace (step-by-step execution)

---

## ✍️ Writing Your Own Tests

Ready to create your first test? Let's do it!

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';

test('describe what your test does', async ({ page }) => {
  // 1. Navigate to a page
  await page.goto('https://harveztcirkle.netlify.app/');
  
  // 2. Interact with elements
  await page.getByRole('link', { name: 'Projects' }).click();
  
  // 3. Verify expected results
  await expect(page).toHaveURL(/projects/);
});
```

### Key Concepts

#### Locators (Finding Elements)

```typescript
// By role (BEST - accessible and reliable)
page.getByRole('button', { name: 'Login' })
page.getByRole('link', { name: 'Home' })
page.getByRole('heading', { name: 'Welcome' })

// By label (for form inputs)
page.getByLabel('Username')
page.getByLabel('Password')

// By text
page.getByText('Create Project')

// By test ID (add data-testid to HTML)
page.getByTestId('submit-button')
```

#### Actions (Doing Things)

```typescript
// Click
await page.getByRole('button').click();

// Fill text input
await page.getByLabel('Username').fill('test123');

// Check checkbox
await page.getByRole('checkbox').check();

// Select dropdown option
await page.getByRole('combobox').selectOption('Option 1');

// Press keyboard key
await page.keyboard.press('Enter');
```

#### Assertions (Checking Results)

```typescript
// Element visibility
await expect(page.getByText('Welcome')).toBeVisible();
await expect(page.getByText('Login')).toBeHidden();

// Text content
await expect(page.getByRole('heading')).toHaveText('Dashboard');

// URL
await expect(page).toHaveURL('https://example.com/dashboard');

// Count
await expect(page.getByRole('listitem')).toHaveCount(5);
```

### Test Ideas for Harvezt Cirkle

Try writing tests for:

1. **Homepage Projects Display**
   - Verify project cards are visible
   - Check project count
   - Click on a project and verify details page loads

2. **Navigation Menu**
   - Click each navigation link
   - Verify correct page loads

3. **Footer Content**
   - Verify acknowledgement text is present
   - Check footer links work

4. **Signup Form** (without actually creating account)
   - Fill in all fields
   - Verify validation messages

---

## 🚨 Troubleshooting

Running into issues? Here are solutions to common problems:

### ❌ Problem: "Executable doesn't exist at..."

**Error message:**
```
browserType.launch: Executable doesn't exist at /path/to/browser
```

**Solution:**
```bash
npx playwright install
```

**Why it happened:** You ran `npm install` but forgot to install the browsers!

---

### ❌ Problem: "Timeout exceeded while waiting for..."

**Error message:**
```
Timeout 30000ms exceeded.
```

**Common causes:**
- 🐌 Slow internet connection
- 🌐 Website is down or slow
- ❌ Wrong selector (element doesn't exist)

**Solutions:**

1. **Increase timeout for slow connections:**
   ```typescript
   await expect(page.getByText('Hello')).toBeVisible({ timeout: 60000 });
   ```

2. **Check if selector is correct:**
   ```bash
   npx playwright test --debug
   ```
   Use the inspector to find the right selector

3. **Wait for page to load:**
   ```typescript
   await page.goto('url', { waitUntil: 'networkidle' });
   ```

---

### ❌ Problem: "Element not found" or "Locator resolved to hidden"

**Why it happens:**
- Element hasn't loaded yet
- Wrong selector
- Element is hidden by CSS

**Solutions:**

1. **Use Playwright's auto-waiting** (it usually does this automatically)
2. **Check selector with debug mode:**
   ```bash
   npx playwright test --debug
   ```
3. **Use the correct locator strategy:**
   - ✅ Prefer `getByRole()` and `getByLabel()`
   - ❌ Avoid complex CSS selectors when possible

---

### ❌ Problem: Tests pass individually but fail when run together

**Why it happens:**
- Tests share state (they shouldn't!)
- Race conditions

**Solution:**
Playwright automatically isolates tests, but check:
- Each test starts fresh (no leftover login state)
- Tests don't depend on execution order
- No shared files being modified

**Check config:**
```typescript
// In playwright.config.ts
fullyParallel: true, // ✅ Tests run independently
```

---

### ❌ Problem: Can't see test report

**Solution:**
```bash
# First, run tests to generate report
npm test

# Then view report
npm run report
```

**Why it happened:** Report is only generated after running tests!

---

### ❌ Problem: VS Code extension not showing tests

**Solutions:**
1. **Reload VS Code:** Press `Ctrl+Shift+P` → "Reload Window"
2. **Check extension is enabled:** Look for Testing icon in sidebar
3. **Ensure you're in the right folder:** Open the `playwright` folder as workspace root
4. **Check playwright.config.ts exists** in root

---

### ❌ Problem: Tests are too slow

**Solutions:**

1. **Run specific test file:**
   ```bash
   npx playwright test crowdfunding.spec.ts
   ```

2. **Run a single test:**
   ```bash
   npx playwright test -g "login"
   ```

---

## 🎓 Next Steps

Congratulations on setting up your Playwright testing environment! 🎉

### Keep Learning:

1. **📖 Read Playwright Docs:** [playwright.dev](https://playwright.dev/)
2. **🎬 Watch Tutorials:** Search "Playwright tutorial" on YouTube
3. **💬 Join the Community:** [Playwright Discord](https://discord.com/invite/playwright-807756831384403968)
4. **🏆 Practice:** Write more tests for Harvezt Cirkle
5. **🚀 Explore Advanced Features:**
   - Page Object Models
   - Visual regression testing
   - API testing
   - Mobile testing
   - CI/CD integration with GitHub Actions

### Challenge Yourself:

- ✨ Test the entire signup flow
- 🔍 Test project search functionality
- 📱 Add mobile viewport tests
- 🎨 Test responsive design
- 🌙 Test dark mode (if available)

---

## 🤝 She Codes 2026 Community

Remember, you're not alone! You're part of the She Codes 2026 cohort. 

**Tips for success:**
- 💬 Ask questions - there are no silly questions!
- 🤝 Help others - teaching reinforces your own learning
- 🎉 Celebrate wins - even small victories count!
- 🔄 Iterate - tests fail, you debug, you learn, you grow!

---

## 📄 License

ISC License - Feel free to use this for learning!

---

**Happy Testing! 🎭✨**

Made with 💜 by the She Codes 2026 MasterClass Cohort