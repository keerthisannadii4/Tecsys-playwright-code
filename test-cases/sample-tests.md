# UI Test Case: User Authentication (SauceDemo)

## Test Case ID: `UI_TC_001`
**Title:** Verify successful login with valid standard user credentials  
**Priority:** High  
**Severity:** Critical  
**Application Under Test (AUT):** SauceDemo (`https://www.saucedemo.com`)

---

### 1. Environment & Configuration
* **Browser:** Google Chrome (Latest) / Desktop Viewport (`1920x1080`)
* **OS:** macOS / Windows 11
* **Base URL:** `https://www.saucedemo.com/`

---

### 2. Test Data
| Field | DOM Selector (`data-test`) | Input Value | Notes |
| :--- | :--- | :--- | :--- |
| **Username** | `[data-test="username"]` | `standard_user` | Valid active account |
| **Password** | `[data-test="password"]` | `secret_sauce` | Shared sandbox password |
| **Login Button** | `[data-test="login-button"]` | *Click action* | Submits login form |

---

### 3. Preconditions
1. User has an active internet connection.
2. User is logged out and has cleared browser cookies/session storage.
3. User navigates to `https://www.saucedemo.com/`.

---

### 4. Test Steps & Expected Results

| Step # | Action | Test Data / Target Element | Expected Result |
| :--- | :--- | :--- | :--- |
| **1** | Navigate to the login page | URL: `https://www.saucedemo.com/` | Login page loads with the **Swag Labs** logo, username input, password input, and green **Login** button visible. |
| **2** | Enter valid username | `[data-test="username"]` = `standard_user` | Username field displays `standard_user` without validation errors. |
| **3** | Enter valid password | `[data-test="password"]` = `secret_sauce` | Password field masks the input characters (`••••••••••••`). |
| **4** | Click the Login button | `[data-test="login-button"]` | Page redirects to `https://www.saucedemo.com/inventory.html`. |
| **5** | Verify landing page UI state | `[data-test="title"]` | Header displays **"Products"**, shopping cart icon (`[data-test="shopping-cart-link"]`) is visible in the top-right corner, and 6 product cards are rendered. |

---

### 5. Postconditions
* User session is authenticated and active (`session-username=standard_user` cookie is set).
* User remains on the Products inventory page.