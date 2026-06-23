# SauceDemo E-Commerce Test Plan

## Application Overview

Comprehensive test coverage for Sauce Labs demo e-commerce at https://www.saucedemo.com/. Six user types: standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, visual_user. Password: secret_sauce. Tests cover authentication, product browsing, cart operations, checkout, navigation, and edge cases.

## Test Scenarios

### 1. Authentication and Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful Login as Standard User

**File:** `tests/saucedemo-auth.spec.ts`

**Steps:**
  1. -
    - expect: User is on login page with username/password fields
  2. Enter username 'standard_user', password 'secret_sauce', click Login
    - expect: Successfully logged in and inventory page displays with 6 products

#### 1.2. Failed Login with Invalid Credentials

**File:** `tests/saucedemo-auth.spec.ts`

**Steps:**
  1. -
    - expect: User is on login page
  2. Enter invalid username and password, click Login
    - expect: Error message appears and user remains on login page

#### 1.3. Locked Out User Rejected

**File:** `tests/saucedemo-auth.spec.ts`

**Steps:**
  1. -
    - expect: User is on login page
  2. Enter 'locked_out_user' and 'secret_sauce', click Login
    - expect: Account locked error message appears

#### 1.4. Problem User Login Shows UI Issues

**File:** `tests/saucedemo-auth.spec.ts`

**Steps:**
  1. -
    - expect: User is on login page
  2. Enter 'problem_user' and 'secret_sauce', click Login
    - expect: User logs in but UI elements may display abnormally

#### 1.5. Performance Glitch User Experiences Delays

**File:** `tests/saucedemo-auth.spec.ts`

**Steps:**
  1. -
    - expect: User is on login page
  2. Enter 'performance_glitch_user' and 'secret_sauce', click Login
    - expect: User logs in after noticeable delay

### 2. Product Management

**Seed:** `tests/seed.spec.ts`

#### 2.1. View All Products on Inventory

**File:** `tests/saucedemo-products.spec.ts`

**Steps:**
  1. -
    - expect: User is logged in on inventory page
  2. Review product list
    - expect: At least 6 products displayed with name, price, description

#### 2.2. Sort Products by Price Low to High

**File:** `tests/saucedemo-products.spec.ts`

**Steps:**
  1. -
    - expect: Inventory page is displayed
  2. Click sort dropdown and select 'Price (low to high)'
    - expect: Products re-sorted with lowest price first

#### 2.3. Sort Products by Price High to Low

**File:** `tests/saucedemo-products.spec.ts`

**Steps:**
  1. -
    - expect: Inventory page is displayed
  2. Click sort dropdown and select 'Price (high to low)'
    - expect: Products re-sorted with highest price first

#### 2.4. Add Product to Cart

**File:** `tests/saucedemo-products.spec.ts`

**Steps:**
  1. -
    - expect: Inventory page displayed
  2. Click 'Add to cart' on first product
    - expect: Button changes to 'Remove' and cart badge shows 1

#### 2.5. Remove Product from Inventory

**File:** `tests/saucedemo-products.spec.ts`

**Steps:**
  1. -
    - expect: Product with 'Remove' button is visible
  2. Click 'Remove' button
    - expect: Button changes back to 'Add to cart' and cart badge updates

### 3. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. View Empty Cart

**File:** `tests/saucedemo-cart.spec.ts`

**Steps:**
  1. -
    - expect: Cart is empty
  2. Click shopping cart icon
    - expect: Cart page shows empty state with 'Your Cart' heading

#### 3.2. View Cart with Items

**File:** `tests/saucedemo-cart.spec.ts`

**Steps:**
  1. -
    - expect: Items added to cart
  2. Click shopping cart icon
    - expect: All items display with quantity, price, subtotal

#### 3.3. Remove Item from Cart

**File:** `tests/saucedemo-cart.spec.ts`

**Steps:**
  1. -
    - expect: Cart has multiple items
  2. Click 'Remove' on one item
    - expect: Item removed and totals recalculated

#### 3.4. Continue Shopping from Cart

**File:** `tests/saucedemo-cart.spec.ts`

**Steps:**
  1. -
    - expect: Viewing shopping cart
  2. Click 'Continue Shopping'
    - expect: Redirected to inventory, cart items preserved

#### 3.5. Proceed to Checkout

**File:** `tests/saucedemo-cart.spec.ts`

**Steps:**
  1. -
    - expect: Cart has at least one item
  2. Click 'Checkout'
    - expect: Redirected to checkout page with form fields: First Name, Last Name, Zip

### 4. Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 4.1. Complete Checkout with Valid Information

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1 form
  2. Enter First Name: John, Last Name: Doe, Zip: 12345, click Continue
    - expect: Proceed to checkout step 2 overview

#### 4.2. Error Missing First Name

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1
  2. Leave First Name empty, enter Last Name and Zip, click Continue
    - expect: Error message: 'Error: First Name is required' appears

#### 4.3. Error Missing Last Name

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1
  2. Enter First Name and Zip, leave Last Name empty, click Continue
    - expect: Error message: 'Error: Last Name is required' appears

#### 4.4. Error Missing Zip Code

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1
  2. Enter First Name and Last Name, leave Zip empty, click Continue
    - expect: Error message: 'Error: Postal Code is required' appears

#### 4.5. Review Order on Step 2

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 2 overview
  2. Review order details
    - expect: Shows product, price, payment (SauceCard #31337), shipping (Free Pony Express Delivery), tax, total

#### 4.6. Complete Order

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 2
  2. Click 'Finish'
    - expect: Order completed, success page shows 'Thank you for your order!'

#### 4.7. Cancel from Step 1

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1
  2. Click 'Cancel'
    - expect: Return to cart page, items preserved

#### 4.8. Cancel from Step 2

**File:** `tests/saucedemo-checkout.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 2
  2. Click 'Cancel'
    - expect: Return to cart page, items preserved

### 5. Navigation and Menu

**Seed:** `tests/seed.spec.ts`

#### 5.1. Open and Close Menu

**File:** `tests/saucedemo-menu.spec.ts`

**Steps:**
  1. -
    - expect: On any logged-in page
  2. Click hamburger menu icon
    - expect: Menu opens showing: All Items, About, Logout, Reset App State

#### 5.2. Navigate to All Items

**File:** `tests/saucedemo-menu.spec.ts`

**Steps:**
  1. -
    - expect: Menu is open
  2. Click 'All Items'
    - expect: Navigate to inventory page

#### 5.3. Logout from Menu

**File:** `tests/saucedemo-menu.spec.ts`

**Steps:**
  1. -
    - expect: Menu is open
  2. Click 'Logout'
    - expect: Logged out and redirected to login page

#### 5.4. Reset App State

**File:** `tests/saucedemo-menu.spec.ts`

**Steps:**
  1. -
    - expect: Logged in with cart items and menu open
  2. Click 'Reset App State'
    - expect: Cart cleared, badge shows 0, buttons revert to 'Add to cart'

#### 5.5. Cart Badge Updates

**File:** `tests/saucedemo-menu.spec.ts`

**Steps:**
  1. -
    - expect: On inventory page
  2. Add 3 products to cart
    - expect: Cart badge updates to 3 in header

#### 5.6. Back Home on Confirmation

**File:** `tests/saucedemo-menu.spec.ts`

**Steps:**
  1. -
    - expect: On order confirmation page
  2. Click 'Back Home'
    - expect: Return to inventory, cart is empty

### 6. Edge Cases and Negative Testing

**Seed:** `tests/seed.spec.ts`

#### 6.1. Login with Empty Password

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: On login page
  2. Enter username but leave password empty, click Login
    - expect: Login fails with error message

#### 6.2. Login with Empty Username

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: On login page
  2. Leave username empty, enter password, click Login
    - expect: Login fails with error message

#### 6.3. SQL Injection in Login

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: On login page
  2. Enter SQL injection payload like "admin' OR '1'='1" in username
    - expect: Login fails safely, no code injection occurs

#### 6.4. Very Long Input in Checkout

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1
  2. Enter 100+ character strings in First Name, Last Name, Zip fields
    - expect: Form accepts input or shows validation error, proceeds or fails gracefully

#### 6.5. Special Characters in Checkout

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1
  2. Enter special characters (!@#$%^&*) in fields
    - expect: Form handles input appropriately

#### 6.6. Checkout with Empty Cart

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: Cart is empty
  2. Attempt to proceed to checkout
    - expect: Checkout disabled or shows error

#### 6.7. Rapid Add to Cart Clicks

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: On inventory page
  2. Rapidly click 'Add to cart' multiple times on same product
    - expect: No errors, cart count accurate

#### 6.8. Page Refresh During Checkout

**File:** `tests/saucedemo-edge.spec.ts`

**Steps:**
  1. -
    - expect: On checkout step 1 with form fields filled
  2. Press F5 to refresh page
    - expect: Page reloads and remains on checkout
