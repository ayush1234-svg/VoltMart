#!/usr/bin/env python3
"""
VoltMart Backend API Test Suite
Tests all backend endpoints comprehensively
"""

import requests
import json
import hmac
import hashlib
from datetime import datetime

# Base URL for API
BASE_URL = "http://localhost:3000/api"

# Test results tracking
test_results = {
    "passed": 0,
    "failed": 0,
    "errors": []
}

# Store tokens and IDs for reuse
test_data = {
    "customer_token": None,
    "admin_token": None,
    "customer_email": None,
    "order_id": None,
    "product_id": None,
    "razorpay_order_id": None
}

def log_test(name, passed, details=""):
    """Log test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"{status}: {name}")
    if details:
        print(f"   Details: {details}")
    
    if passed:
        test_results["passed"] += 1
    else:
        test_results["failed"] += 1
        test_results["errors"].append(f"{name}: {details}")

def test_health():
    """Test health endpoint"""
    print("\n=== Testing Health Endpoint ===")
    try:
        resp = requests.get(f"{BASE_URL}/health", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("status") == "ok":
            log_test("GET /api/health", True, f"Status: {data.get('status')}")
        else:
            log_test("GET /api/health", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("GET /api/health", False, f"Exception: {str(e)}")

def test_auth_register():
    """Test user registration"""
    print("\n=== Testing Auth Registration ===")
    
    # Test successful registration
    try:
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        email = f"customer{timestamp}@test.com"
        payload = {
            "name": "Test Customer",
            "email": email,
            "password": "password123"
        }
        
        resp = requests.post(f"{BASE_URL}/auth/register", json=payload, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("user"):
            test_data["customer_email"] = email
            # Extract token from cookie
            if "vm_token" in resp.cookies:
                test_data["customer_token"] = resp.cookies["vm_token"]
            log_test("POST /api/auth/register (success)", True, f"User: {data['user'].get('email')}")
        else:
            log_test("POST /api/auth/register (success)", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("POST /api/auth/register (success)", False, f"Exception: {str(e)}")
    
    # Test duplicate email
    try:
        resp = requests.post(f"{BASE_URL}/auth/register", json=payload, timeout=10)
        data = resp.json()
        
        if resp.status_code == 409:
            log_test("POST /api/auth/register (duplicate email)", True, "Correctly rejected duplicate")
        else:
            log_test("POST /api/auth/register (duplicate email)", False, f"Expected 409, got {resp.status_code}")
    except Exception as e:
        log_test("POST /api/auth/register (duplicate email)", False, f"Exception: {str(e)}")

def test_auth_login():
    """Test user login"""
    print("\n=== Testing Auth Login ===")
    
    # Test successful login
    try:
        payload = {
            "email": test_data["customer_email"],
            "password": "password123"
        }
        
        resp = requests.post(f"{BASE_URL}/auth/login", json=payload, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("token"):
            if "vm_token" in resp.cookies:
                test_data["customer_token"] = resp.cookies["vm_token"]
            log_test("POST /api/auth/login (success)", True, f"Token received")
        else:
            log_test("POST /api/auth/login (success)", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("POST /api/auth/login (success)", False, f"Exception: {str(e)}")
    
    # Test wrong password
    try:
        payload = {
            "email": test_data["customer_email"],
            "password": "wrongpassword"
        }
        
        resp = requests.post(f"{BASE_URL}/auth/login", json=payload, timeout=10)
        
        if resp.status_code == 401:
            log_test("POST /api/auth/login (wrong password)", True, "Correctly rejected")
        else:
            log_test("POST /api/auth/login (wrong password)", False, f"Expected 401, got {resp.status_code}")
    except Exception as e:
        log_test("POST /api/auth/login (wrong password)", False, f"Exception: {str(e)}")

def test_auth_me():
    """Test /auth/me endpoint"""
    print("\n=== Testing Auth Me ===")
    
    # Test with valid token
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        resp = requests.get(f"{BASE_URL}/auth/me", cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("user"):
            log_test("GET /api/auth/me (with cookie)", True, f"User: {data['user'].get('email')}")
        else:
            log_test("GET /api/auth/me (with cookie)", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("GET /api/auth/me (with cookie)", False, f"Exception: {str(e)}")
    
    # Test without token
    try:
        resp = requests.get(f"{BASE_URL}/auth/me", timeout=10)
        
        if resp.status_code == 401:
            log_test("GET /api/auth/me (without cookie)", True, "Correctly rejected")
        else:
            log_test("GET /api/auth/me (without cookie)", False, f"Expected 401, got {resp.status_code}")
    except Exception as e:
        log_test("GET /api/auth/me (without cookie)", False, f"Exception: {str(e)}")

def test_auth_logout():
    """Test logout"""
    print("\n=== Testing Auth Logout ===")
    
    try:
        resp = requests.post(f"{BASE_URL}/auth/logout", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            log_test("POST /api/auth/logout", True, "Logged out successfully")
        else:
            log_test("POST /api/auth/logout", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("POST /api/auth/logout", False, f"Exception: {str(e)}")

def test_admin_login():
    """Test admin login"""
    print("\n=== Testing Admin Login ===")
    
    # Test successful admin login
    try:
        payload = {
            "email": "admin@voltmart.in",
            "password": "admin123"
        }
        
        resp = requests.post(f"{BASE_URL}/admin/login", json=payload, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("user", {}).get("role") == "admin":
            if "vm_token" in resp.cookies:
                test_data["admin_token"] = resp.cookies["vm_token"]
            log_test("POST /api/admin/login (success)", True, f"Admin logged in")
        else:
            log_test("POST /api/admin/login (success)", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("POST /api/admin/login (success)", False, f"Exception: {str(e)}")
    
    # Test wrong password
    try:
        payload = {
            "email": "admin@voltmart.in",
            "password": "wrongpassword"
        }
        
        resp = requests.post(f"{BASE_URL}/admin/login", json=payload, timeout=10)
        
        if resp.status_code == 401:
            log_test("POST /api/admin/login (wrong password)", True, "Correctly rejected")
        else:
            log_test("POST /api/admin/login (wrong password)", False, f"Expected 401, got {resp.status_code}")
    except Exception as e:
        log_test("POST /api/admin/login (wrong password)", False, f"Exception: {str(e)}")

def test_google_oauth():
    """Test Google OAuth endpoint"""
    print("\n=== Testing Google OAuth ===")
    
    try:
        payload = {"credential": "invalid_token"}
        resp = requests.post(f"{BASE_URL}/auth/google", json=payload, timeout=10)
        
        if resp.status_code in [400, 401]:
            log_test("POST /api/auth/google (invalid credential)", True, f"Correctly rejected with {resp.status_code}")
        else:
            log_test("POST /api/auth/google (invalid credential)", False, f"Expected 400/401, got {resp.status_code}")
    except Exception as e:
        log_test("POST /api/auth/google (invalid credential)", False, f"Exception: {str(e)}")

def test_products():
    """Test products endpoints"""
    print("\n=== Testing Products ===")
    
    # Test list all products
    try:
        resp = requests.get(f"{BASE_URL}/products", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and len(data.get("products", [])) >= 20:
            test_data["product_id"] = data["products"][0]["id"]
            log_test("GET /api/products", True, f"Found {len(data['products'])} products")
        else:
            log_test("GET /api/products", False, f"Status: {resp.status_code}, Products: {len(data.get('products', []))}")
    except Exception as e:
        log_test("GET /api/products", False, f"Exception: {str(e)}")
    
    # Test filter by category
    try:
        resp = requests.get(f"{BASE_URL}/products?category=laptops", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            log_test("GET /api/products?category=laptops", True, f"Found {len(data.get('products', []))} laptops")
        else:
            log_test("GET /api/products?category=laptops", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/products?category=laptops", False, f"Exception: {str(e)}")
    
    # Test search by name
    try:
        resp = requests.get(f"{BASE_URL}/products?q=iphone", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            log_test("GET /api/products?q=iphone", True, f"Found {len(data.get('products', []))} results")
        else:
            log_test("GET /api/products?q=iphone", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/products?q=iphone", False, f"Exception: {str(e)}")
    
    # Test sort by price
    try:
        resp = requests.get(f"{BASE_URL}/products?sort=price-low", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            products = data.get("products", [])
            if len(products) >= 2:
                sorted_correctly = products[0]["price"] <= products[1]["price"]
                log_test("GET /api/products?sort=price-low", sorted_correctly, f"Price sorting: {products[0]['price']} <= {products[1]['price']}")
            else:
                log_test("GET /api/products?sort=price-low", True, "Returned products")
        else:
            log_test("GET /api/products?sort=price-low", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/products?sort=price-low", False, f"Exception: {str(e)}")
    
    # Test get single product
    try:
        resp = requests.get(f"{BASE_URL}/products/p1", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("product"):
            log_test("GET /api/products/p1", True, f"Product: {data['product'].get('name')}")
        else:
            log_test("GET /api/products/p1", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/products/p1", False, f"Exception: {str(e)}")
    
    # Test non-existent product
    try:
        resp = requests.get(f"{BASE_URL}/products/nonexistent", timeout=10)
        
        if resp.status_code == 404:
            log_test("GET /api/products/nonexistent", True, "Correctly returned 404")
        else:
            log_test("GET /api/products/nonexistent", False, f"Expected 404, got {resp.status_code}")
    except Exception as e:
        log_test("GET /api/products/nonexistent", False, f"Exception: {str(e)}")

def test_categories():
    """Test categories endpoint"""
    print("\n=== Testing Categories ===")
    
    try:
        resp = requests.get(f"{BASE_URL}/categories", timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and len(data.get("categories", [])) == 8:
            log_test("GET /api/categories", True, f"Found {len(data['categories'])} categories")
        else:
            log_test("GET /api/categories", False, f"Status: {resp.status_code}, Categories: {len(data.get('categories', []))}")
    except Exception as e:
        log_test("GET /api/categories", False, f"Exception: {str(e)}")

def test_orders():
    """Test orders endpoints"""
    print("\n=== Testing Orders ===")
    
    # Test unauthenticated order creation
    try:
        payload = {
            "items": [{"productId": "p1", "quantity": 1}],
            "address": {"line1": "Test Address", "city": "Mumbai", "pincode": "400001"}
        }
        resp = requests.post(f"{BASE_URL}/orders", json=payload, timeout=10)
        
        if resp.status_code == 401:
            log_test("POST /api/orders (unauthenticated)", True, "Correctly rejected")
        else:
            log_test("POST /api/orders (unauthenticated)", False, f"Expected 401, got {resp.status_code}")
    except Exception as e:
        log_test("POST /api/orders (unauthenticated)", False, f"Exception: {str(e)}")
    
    # Test authenticated order creation
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        payload = {
            "items": [
                {"productId": "p1", "quantity": 1},
                {"productId": "p5", "quantity": 2}
            ],
            "address": {"line1": "123 Test Street", "city": "Mumbai", "state": "Maharashtra", "pincode": "400001"}
        }
        resp = requests.post(f"{BASE_URL}/orders", json=payload, cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("order"):
            order = data["order"]
            test_data["order_id"] = order.get("id")
            has_code = order.get("code", "").startswith("ORD-")
            has_amount = order.get("amount") > 0
            is_pending = order.get("payment") == "Pending"
            
            if has_code and has_amount and is_pending:
                log_test("POST /api/orders (authenticated)", True, f"Order: {order.get('code')}, Amount: {order.get('amount')}")
            else:
                log_test("POST /api/orders (authenticated)", False, f"Missing expected fields: code={has_code}, amount={has_amount}, pending={is_pending}")
        else:
            log_test("POST /api/orders (authenticated)", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("POST /api/orders (authenticated)", False, f"Exception: {str(e)}")
    
    # Test order with non-existent product
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        payload = {
            "items": [{"productId": "nonexistent", "quantity": 1}],
            "address": {"line1": "Test", "city": "Mumbai", "pincode": "400001"}
        }
        resp = requests.post(f"{BASE_URL}/orders", json=payload, cookies=cookies, timeout=10)
        
        if resp.status_code == 400:
            log_test("POST /api/orders (invalid product)", True, "Correctly rejected")
        else:
            log_test("POST /api/orders (invalid product)", False, f"Expected 400, got {resp.status_code}")
    except Exception as e:
        log_test("POST /api/orders (invalid product)", False, f"Exception: {str(e)}")
    
    # Test list my orders (authenticated)
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        resp = requests.get(f"{BASE_URL}/orders", cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and isinstance(data.get("orders"), list):
            log_test("GET /api/orders (authenticated)", True, f"Found {len(data['orders'])} orders")
        else:
            log_test("GET /api/orders (authenticated)", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/orders (authenticated)", False, f"Exception: {str(e)}")
    
    # Test list orders (unauthenticated)
    try:
        resp = requests.get(f"{BASE_URL}/orders", timeout=10)
        
        if resp.status_code == 401:
            log_test("GET /api/orders (unauthenticated)", True, "Correctly rejected")
        else:
            log_test("GET /api/orders (unauthenticated)", False, f"Expected 401, got {resp.status_code}")
    except Exception as e:
        log_test("GET /api/orders (unauthenticated)", False, f"Exception: {str(e)}")

def test_payments():
    """Test payment endpoints"""
    print("\n=== Testing Payments ===")
    
    # Test create payment order
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        payload = {"orderId": test_data["order_id"]}
        resp = requests.post(f"{BASE_URL}/payments/create-order", json=payload, cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            rzp_order_id = data.get("razorpayOrderId", "")
            amount = data.get("amount", 0)
            key_id = data.get("keyId", "")
            
            if rzp_order_id.startswith("order_") and amount > 0 and key_id:
                test_data["razorpay_order_id"] = rzp_order_id
                log_test("POST /api/payments/create-order", True, f"Razorpay Order: {rzp_order_id}, Amount: {amount}")
            else:
                log_test("POST /api/payments/create-order", False, f"Invalid response format: {data}")
        else:
            log_test("POST /api/payments/create-order", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("POST /api/payments/create-order", False, f"Exception: {str(e)}")
    
    # Test verify payment with fake signature
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        payload = {
            "orderId": test_data["order_id"],
            "razorpay_order_id": test_data["razorpay_order_id"],
            "razorpay_payment_id": "pay_fake123",
            "razorpay_signature": "fake_signature"
        }
        resp = requests.post(f"{BASE_URL}/payments/verify", json=payload, cookies=cookies, timeout=10)
        
        if resp.status_code == 400:
            log_test("POST /api/payments/verify (invalid signature)", True, "Correctly rejected")
        else:
            log_test("POST /api/payments/verify (invalid signature)", False, f"Expected 400, got {resp.status_code}")
    except Exception as e:
        log_test("POST /api/payments/verify (invalid signature)", False, f"Exception: {str(e)}")
    
    # Test verify payment with correct signature
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        razorpay_order_id = test_data["razorpay_order_id"]
        razorpay_payment_id = "pay_test123456"
        
        # Compute correct signature
        secret = "ZH51TpUTVqODC2YHq421ODGH"
        message = f"{razorpay_order_id}|{razorpay_payment_id}"
        signature = hmac.new(secret.encode(), message.encode(), hashlib.sha256).hexdigest()
        
        payload = {
            "orderId": test_data["order_id"],
            "razorpay_order_id": razorpay_order_id,
            "razorpay_payment_id": razorpay_payment_id,
            "razorpay_signature": signature
        }
        resp = requests.post(f"{BASE_URL}/payments/verify", json=payload, cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            log_test("POST /api/payments/verify (valid signature)", True, f"Payment verified")
        else:
            log_test("POST /api/payments/verify (valid signature)", False, f"Status: {resp.status_code}, Response: {data}")
    except Exception as e:
        log_test("POST /api/payments/verify (valid signature)", False, f"Exception: {str(e)}")

def test_admin_dashboard():
    """Test admin dashboard"""
    print("\n=== Testing Admin Dashboard ===")
    
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        resp = requests.get(f"{BASE_URL}/admin/dashboard", cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            stats = data.get("stats", {})
            has_stats = all(k in stats for k in ["revenue", "orders", "customers", "lowStock"])
            has_recent_orders = isinstance(data.get("recentOrders"), list)
            has_recent_customers = isinstance(data.get("recentCustomers"), list)
            has_low_stock = isinstance(data.get("lowStockProducts"), list)
            
            if has_stats and has_recent_orders and has_recent_customers and has_low_stock:
                log_test("GET /api/admin/dashboard", True, f"Stats: revenue={stats.get('revenue')}, orders={stats.get('orders')}")
            else:
                log_test("GET /api/admin/dashboard", False, f"Missing expected data: {data.keys()}")
        else:
            log_test("GET /api/admin/dashboard", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/admin/dashboard", False, f"Exception: {str(e)}")

def test_admin_orders():
    """Test admin orders endpoints"""
    print("\n=== Testing Admin Orders ===")
    
    # Test list all orders
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        resp = requests.get(f"{BASE_URL}/admin/orders", cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and isinstance(data.get("orders"), list):
            log_test("GET /api/admin/orders", True, f"Found {len(data['orders'])} orders")
        else:
            log_test("GET /api/admin/orders", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/admin/orders", False, f"Exception: {str(e)}")
    
    # Test update order status
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        payload = {"orderStatus": "Packed"}
        resp = requests.patch(f"{BASE_URL}/admin/orders/{test_data['order_id']}", json=payload, cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            log_test("PATCH /api/admin/orders/:id", True, f"Order status updated")
        else:
            log_test("PATCH /api/admin/orders/:id", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("PATCH /api/admin/orders/:id", False, f"Exception: {str(e)}")

def test_admin_customers():
    """Test admin customers endpoint"""
    print("\n=== Testing Admin Customers ===")
    
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        resp = requests.get(f"{BASE_URL}/admin/customers", cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and isinstance(data.get("customers"), list):
            log_test("GET /api/admin/customers", True, f"Found {len(data['customers'])} customers")
        else:
            log_test("GET /api/admin/customers", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/admin/customers", False, f"Exception: {str(e)}")

def test_admin_payments():
    """Test admin payments endpoint"""
    print("\n=== Testing Admin Payments ===")
    
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        resp = requests.get(f"{BASE_URL}/admin/payments", cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and isinstance(data.get("payments"), list):
            log_test("GET /api/admin/payments", True, f"Found {len(data['payments'])} payments")
        else:
            log_test("GET /api/admin/payments", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/admin/payments", False, f"Exception: {str(e)}")

def test_admin_inventory():
    """Test admin inventory endpoints"""
    print("\n=== Testing Admin Inventory ===")
    
    # Test list inventory
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        resp = requests.get(f"{BASE_URL}/admin/inventory", cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and isinstance(data.get("inventory"), list):
            log_test("GET /api/admin/inventory", True, f"Found {len(data['inventory'])} items")
        else:
            log_test("GET /api/admin/inventory", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("GET /api/admin/inventory", False, f"Exception: {str(e)}")
    
    # Test restock
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        payload = {"restock": 20}
        resp = requests.patch(f"{BASE_URL}/admin/inventory/p1", json=payload, cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            log_test("PATCH /api/admin/inventory/:id (restock)", True, f"Restocked 20 units")
        else:
            log_test("PATCH /api/admin/inventory/:id (restock)", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("PATCH /api/admin/inventory/:id (restock)", False, f"Exception: {str(e)}")
    
    # Test set quantity
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        payload = {"quantity": 100}
        resp = requests.patch(f"{BASE_URL}/admin/inventory/p1", json=payload, cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success"):
            log_test("PATCH /api/admin/inventory/:id (set quantity)", True, f"Set quantity to 100")
        else:
            log_test("PATCH /api/admin/inventory/:id (set quantity)", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("PATCH /api/admin/inventory/:id (set quantity)", False, f"Exception: {str(e)}")

def test_admin_products():
    """Test admin product CRUD"""
    print("\n=== Testing Admin Products CRUD ===")
    
    created_product_id = None
    
    # Test create product
    try:
        cookies = {"vm_token": test_data["admin_token"]}
        payload = {
            "name": "Test Gaming Laptop",
            "brand": "TestBrand",
            "category": "gaming",
            "price": 9999,
            "stock": 10,
            "description": "Test product",
            "image": "/images/test.jpg"
        }
        resp = requests.post(f"{BASE_URL}/admin/products", json=payload, cookies=cookies, timeout=10)
        data = resp.json()
        
        if resp.status_code == 200 and data.get("success") and data.get("product"):
            created_product_id = data["product"].get("id")
            log_test("POST /api/admin/products", True, f"Created product: {created_product_id}")
        else:
            log_test("POST /api/admin/products", False, f"Status: {resp.status_code}")
    except Exception as e:
        log_test("POST /api/admin/products", False, f"Exception: {str(e)}")
    
    # Test update product
    if created_product_id:
        try:
            cookies = {"vm_token": test_data["admin_token"]}
            payload = {"price": 8999}
            resp = requests.patch(f"{BASE_URL}/admin/products/{created_product_id}", json=payload, cookies=cookies, timeout=10)
            data = resp.json()
            
            if resp.status_code == 200 and data.get("success"):
                log_test("PATCH /api/admin/products/:id", True, f"Updated product price")
            else:
                log_test("PATCH /api/admin/products/:id", False, f"Status: {resp.status_code}")
        except Exception as e:
            log_test("PATCH /api/admin/products/:id", False, f"Exception: {str(e)}")
        
        # Test delete product
        try:
            cookies = {"vm_token": test_data["admin_token"]}
            resp = requests.delete(f"{BASE_URL}/admin/products/{created_product_id}", cookies=cookies, timeout=10)
            data = resp.json()
            
            if resp.status_code == 200 and data.get("success"):
                log_test("DELETE /api/admin/products/:id", True, f"Archived product")
            else:
                log_test("DELETE /api/admin/products/:id", False, f"Status: {resp.status_code}")
        except Exception as e:
            log_test("DELETE /api/admin/products/:id", False, f"Exception: {str(e)}")

def test_authorization():
    """Test authorization checks"""
    print("\n=== Testing Authorization ===")
    
    # Test non-admin accessing admin route
    try:
        cookies = {"vm_token": test_data["customer_token"]}
        resp = requests.get(f"{BASE_URL}/admin/dashboard", cookies=cookies, timeout=10)
        
        if resp.status_code == 403:
            log_test("Non-admin accessing /api/admin/* (403)", True, "Correctly forbidden")
        else:
            log_test("Non-admin accessing /api/admin/* (403)", False, f"Expected 403, got {resp.status_code}")
    except Exception as e:
        log_test("Non-admin accessing /api/admin/* (403)", False, f"Exception: {str(e)}")
    
    # Test no cookie accessing admin route
    try:
        resp = requests.get(f"{BASE_URL}/admin/dashboard", timeout=10)
        
        if resp.status_code == 401:
            log_test("No cookie accessing /api/admin/* (401)", True, "Correctly unauthorized")
        else:
            log_test("No cookie accessing /api/admin/* (401)", False, f"Expected 401, got {resp.status_code}")
    except Exception as e:
        log_test("No cookie accessing /api/admin/* (401)", False, f"Exception: {str(e)}")

def print_summary():
    """Print test summary"""
    print("\n" + "="*60)
    print("TEST SUMMARY")
    print("="*60)
    print(f"Total Passed: {test_results['passed']}")
    print(f"Total Failed: {test_results['failed']}")
    print(f"Success Rate: {test_results['passed']/(test_results['passed']+test_results['failed'])*100:.1f}%")
    
    if test_results['errors']:
        print("\n" + "="*60)
        print("FAILED TESTS:")
        print("="*60)
        for error in test_results['errors']:
            print(f"❌ {error}")
    
    print("\n" + "="*60)

if __name__ == "__main__":
    print("="*60)
    print("VoltMart Backend API Test Suite")
    print("="*60)
    print(f"Base URL: {BASE_URL}")
    print(f"Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("="*60)
    
    # Run all tests in order
    test_health()
    test_auth_register()
    test_auth_login()
    test_auth_me()
    test_auth_logout()
    test_admin_login()
    test_google_oauth()
    test_products()
    test_categories()
    test_orders()
    test_payments()
    test_admin_dashboard()
    test_admin_orders()
    test_admin_customers()
    test_admin_payments()
    test_admin_inventory()
    test_admin_products()
    test_authorization()
    
    # Print summary
    print_summary()
