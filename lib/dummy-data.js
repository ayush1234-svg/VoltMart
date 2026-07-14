// Static dummy data for Electronics Shop Management System

export const categories = [
  { id: 'c1', name: 'Smartphones', slug: 'smartphones', icon: 'Smartphone', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop', count: 42 },
  { id: 'c2', name: 'Laptops', slug: 'laptops', icon: 'Laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop', count: 28 },
  { id: 'c3', name: 'Headphones', slug: 'headphones', icon: 'Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop', count: 35 },
  { id: 'c4', name: 'Smart Watches', slug: 'smartwatches', icon: 'Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop', count: 18 },
  { id: 'c5', name: 'Cameras', slug: 'cameras', icon: 'Camera', image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&auto=format&fit=crop', count: 22 },
  { id: 'c6', name: 'Televisions', slug: 'televisions', icon: 'Tv', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&auto=format&fit=crop', count: 15 },
  { id: 'c7', name: 'Gaming', slug: 'gaming', icon: 'Gamepad2', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop', count: 31 },
  { id: 'c8', name: 'Accessories', slug: 'accessories', icon: 'Cable', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&auto=format&fit=crop', count: 56 },
];

export const brands = [
  { id: 'b1', name: 'Apple', logo: 'https://cdn.simpleicons.org/apple/000000' },
  { id: 'b2', name: 'Samsung', logo: 'https://cdn.simpleicons.org/samsung/1428A0' },
  { id: 'b3', name: 'Sony', logo: 'https://cdn.simpleicons.org/sony/000000' },
  { id: 'b4', name: 'Dell', logo: 'https://cdn.simpleicons.org/dell/007DB8' },
  { id: 'b5', name: 'HP', logo: 'https://cdn.simpleicons.org/hp/0096D6' },
  { id: 'b6', name: 'Lenovo', logo: 'https://cdn.simpleicons.org/lenovo/E2231A' },
  { id: 'b7', name: 'Asus', logo: 'https://cdn.simpleicons.org/asus/000000' },
  { id: 'b8', name: 'LG', logo: 'https://cdn.simpleicons.org/lg/A50034' },
];

export const products = [
  { id: 'p1', name: 'iPhone 15 Pro Max', brand: 'Apple', category: 'smartphones', price: 134900, oldPrice: 149900, rating: 4.8, reviews: 1245, stock: 45, image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1592286927505-1def25115558?w=800','https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800','https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800'], description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and pro camera system.', specs: { Display: '6.7" Super Retina XDR', Chip: 'A17 Pro', Storage: '256GB', Camera: '48MP Pro', Battery: '4422 mAh' }, tags: ['bestseller', 'new'] },
  { id: 'p2', name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', category: 'smartphones', price: 129999, oldPrice: 139999, rating: 4.7, reviews: 892, stock: 32, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800','https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800'], description: 'Galaxy AI redefines your smartphone experience with titanium build and 200MP camera.', specs: { Display: '6.8" Dynamic AMOLED', Chip: 'Snapdragon 8 Gen 3', Storage: '512GB', Camera: '200MP', Battery: '5000 mAh' }, tags: ['bestseller'] },
  { id: 'p3', name: 'MacBook Pro 16" M3 Max', brand: 'Apple', category: 'laptops', price: 249900, oldPrice: 269900, rating: 4.9, reviews: 567, stock: 12, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800','https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800'], description: 'Supercharged for pros with M3 Max chip. Built for AI workflows.', specs: { Display: '16.2" Liquid Retina XDR', Chip: 'M3 Max', Storage: '1TB SSD', RAM: '32GB Unified', Battery: '22 hrs' }, tags: ['premium'] },
  { id: 'p4', name: 'Dell XPS 15', brand: 'Dell', category: 'laptops', price: 189999, oldPrice: 209999, rating: 4.6, reviews: 421, stock: 18, image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800'], description: 'Ultra-premium InfinityEdge display laptop with Intel Core Ultra 9.', specs: { Display: '15.6" 4K OLED', Chip: 'Intel Core Ultra 9', Storage: '1TB SSD', RAM: '32GB DDR5', GPU: 'RTX 4070' }, tags: [] },
  { id: 'p5', name: 'Sony WH-1000XM5', brand: 'Sony', category: 'headphones', price: 29990, oldPrice: 34990, rating: 4.8, reviews: 2103, stock: 78, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800','https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800'], description: 'Industry-leading noise cancellation with premium sound quality.', specs: { Type: 'Over-ear', Battery: '30 hours', Connectivity: 'Bluetooth 5.2', Weight: '250g', ANC: 'Yes' }, tags: ['bestseller'] },
  { id: 'p6', name: 'AirPods Pro (2nd Gen)', brand: 'Apple', category: 'headphones', price: 24900, oldPrice: 26900, rating: 4.7, reviews: 3421, stock: 156, image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800'], description: 'Adaptive audio, personalized spatial audio, and USB-C charging.', specs: { Type: 'In-ear', Battery: '6 hrs (30 with case)', Chip: 'H2', ANC: 'Yes', WaterResist: 'IP54' }, tags: ['new'] },
  { id: 'p7', name: 'Apple Watch Series 9', brand: 'Apple', category: 'smartwatches', price: 41900, oldPrice: 45900, rating: 4.7, reviews: 987, stock: 42, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800'], description: 'Brighter display, faster chip, and double tap gesture.', specs: { Display: 'Always-On Retina', Chip: 'S9 SiP', Battery: '18 hrs', Case: '45mm Aluminum', WaterResist: '50m' }, tags: [] },
  { id: 'p8', name: 'Samsung Galaxy Watch 6', brand: 'Samsung', category: 'smartwatches', price: 27999, oldPrice: 31999, rating: 4.5, reviews: 543, stock: 65, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800'], description: 'Advanced sleep tracking and body composition analysis.', specs: { Display: '1.5" Super AMOLED', Chip: 'Exynos W930', Battery: '40 hrs', Case: '44mm', Water: '5ATM' }, tags: [] },
  { id: 'p9', name: 'Sony Alpha A7 IV', brand: 'Sony', category: 'cameras', price: 214990, oldPrice: 234990, rating: 4.9, reviews: 213, stock: 8, image: 'https://images.unsplash.com/photo-1606980650833-e57bfa298bc9?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1606980650833-e57bfa298bc9?w=800'], description: 'Full-frame hybrid camera with 33MP sensor and 4K 60p video.', specs: { Sensor: '33MP Full-frame', Video: '4K 60p', ISO: '100-51200', Mount: 'Sony E', Weight: '659g' }, tags: ['premium'] },
  { id: 'p10', name: 'Canon EOS R6 Mark II', brand: 'Sony', category: 'cameras', price: 219999, oldPrice: 244999, rating: 4.8, reviews: 156, stock: 5, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800'], description: 'High-speed continuous shooting at 40 fps with excellent AF.', specs: { Sensor: '24.2MP CMOS', Video: '4K 60p', Burst: '40 fps', Mount: 'RF', ISO: '100-102400' }, tags: [] },
  { id: 'p11', name: 'LG C3 65" OLED evo', brand: 'LG', category: 'televisions', price: 189990, oldPrice: 229990, rating: 4.8, reviews: 342, stock: 14, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800'], description: 'Self-lit OLED pixels with AI-powered picture and sound.', specs: { Size: '65 inch', Resolution: '4K OLED', HDR: 'Dolby Vision IQ', HDMI: 'HDMI 2.1 x4', Refresh: '120Hz' }, tags: ['bestseller'] },
  { id: 'p12', name: 'Samsung Neo QLED 55"', brand: 'Samsung', category: 'televisions', price: 149999, oldPrice: 179999, rating: 4.6, reviews: 234, stock: 22, image: 'https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=800'], description: 'Quantum Mini LEDs deliver deep blacks and stunning brightness.', specs: { Size: '55 inch', Resolution: '4K Neo QLED', HDR: 'HDR10+', Refresh: '120Hz', Sound: 'Object Tracking' }, tags: [] },
  { id: 'p13', name: 'PlayStation 5 Slim', brand: 'Sony', category: 'gaming', price: 44990, oldPrice: 49990, rating: 4.9, reviews: 4521, stock: 34, image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], description: 'Lightning-fast loading with SSD, ray tracing, and 4K gaming.', specs: { CPU: 'AMD Zen 2 8-Core', GPU: 'RDNA 2 10.28 TFLOPS', Storage: '1TB SSD', Resolution: '4K@120fps', Ray: 'Hardware RT' }, tags: ['bestseller','new'] },
  { id: 'p14', name: 'Xbox Series X', brand: 'Sony', category: 'gaming', price: 49990, oldPrice: 52990, rating: 4.8, reviews: 2312, stock: 18, image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800'], description: 'The fastest, most powerful Xbox ever with 12 TFLOPS.', specs: { CPU: 'AMD Zen 2 8-Core', GPU: '12 TFLOPS RDNA 2', Storage: '1TB NVMe', Resolution: '4K@120fps', Backward: 'Yes' }, tags: [] },
  { id: 'p15', name: 'Asus ROG Strix G16', brand: 'Asus', category: 'laptops', price: 154990, oldPrice: 179990, rating: 4.6, reviews: 178, stock: 9, image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800'], description: 'Gaming powerhouse with Intel Core i9 and RTX 4070.', specs: { Display: '16" QHD 240Hz', CPU: 'Intel Core i9-14900HX', GPU: 'RTX 4070', RAM: '16GB DDR5', Storage: '1TB SSD' }, tags: [] },
  { id: 'p16', name: 'HP Spectre x360 14', brand: 'HP', category: 'laptops', price: 149999, oldPrice: 164999, rating: 4.5, reviews: 234, stock: 15, image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800'], description: 'Convertible 2-in-1 with OLED touch and Intel Core Ultra 7.', specs: { Display: '14" 2.8K OLED Touch', CPU: 'Intel Core Ultra 7', RAM: '16GB', Storage: '1TB SSD', Battery: '17 hrs' }, tags: [] },
  { id: 'p17', name: 'Bose QuietComfort Ultra', brand: 'Sony', category: 'headphones', price: 34900, oldPrice: 39900, rating: 4.7, reviews: 654, stock: 41, image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800'], description: 'Immersive audio with world-class noise cancellation.', specs: { Type: 'Over-ear', Battery: '24 hrs', ANC: 'Yes', Codec: 'aptX Adaptive', Spatial: 'Yes' }, tags: [] },
  { id: 'p18', name: 'Anker MagSafe PowerBank', brand: 'Apple', category: 'accessories', price: 4999, oldPrice: 5999, rating: 4.6, reviews: 1234, stock: 234, image: 'https://images.unsplash.com/photo-1609592807907-0a94ef8f1a1e?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1609592807907-0a94ef8f1a1e?w=800'], description: '10000mAh MagSafe compatible wireless power bank.', specs: { Capacity: '10000mAh', Output: '15W wireless', USBC: '20W PD', Weight: '215g', Compat: 'MagSafe' }, tags: [] },
  { id: 'p19', name: 'Logitech MX Master 3S', brand: 'HP', category: 'accessories', price: 8995, oldPrice: 10995, rating: 4.8, reviews: 2456, stock: 89, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800'], description: 'Iconic mouse remastered with quiet clicks and 8K DPI.', specs: { DPI: '8000', Buttons: '7', Battery: '70 days', Connectivity: 'Bluetooth/USB-C', Weight: '141g' }, tags: [] },
  { id: 'p20', name: 'iPad Pro 12.9" M4', brand: 'Apple', category: 'accessories', price: 112900, oldPrice: 129900, rating: 4.9, reviews: 342, stock: 22, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800'], description: 'Ultra Retina XDR display with M4 chip for pro workflows.', specs: { Display: '12.9" Ultra Retina XDR', Chip: 'M4', Storage: '256GB', Camera: '12MP', Pencil: 'Pro Support' }, tags: ['new'] },
  { id: 'p21', name: 'Nintendo Switch OLED', brand: 'Sony', category: 'gaming', price: 32999, oldPrice: 36999, rating: 4.8, reviews: 3211, stock: 56, image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800'], description: 'Vibrant 7-inch OLED screen with enhanced audio.', specs: { Display: '7" OLED', Storage: '64GB', Battery: '9 hrs', Modes: 'TV/Handheld/Table', Audio: 'Enhanced' }, tags: [] },
  { id: 'p22', name: 'GoPro Hero 12 Black', brand: 'Sony', category: 'cameras', price: 42990, oldPrice: 47990, rating: 4.7, reviews: 543, stock: 33, image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&auto=format&fit=crop', gallery: ['https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800'], description: '5.3K video with HDR and improved battery life.', specs: { Video: '5.3K 60fps', Photo: '27MP', Battery: 'Enduro', Waterproof: '10m', Stabilization: 'HyperSmooth 6.0' }, tags: [] },
];

export const offers = [
  { id: 'o1', title: 'Mega Electronics Sale', subtitle: 'Up to 60% OFF on top brands', code: 'MEGA60', color: 'from-blue-600 to-indigo-700' },
  { id: 'o2', title: 'Prime Day Deals', subtitle: 'Extra 20% off with HDFC cards', code: 'HDFC20', color: 'from-orange-500 to-pink-600' },
  { id: 'o3', title: 'Student Special', subtitle: '15% off on laptops', code: 'STUDY15', color: 'from-emerald-500 to-teal-600' },
];

export const testimonials = [
  { id: 't1', name: 'Rohit Sharma', role: 'Verified Buyer', avatar: 'https://i.pravatar.cc/150?img=12', rating: 5, comment: 'Fast delivery, genuine products, and excellent customer service. VoltMart is my go-to for electronics!' },
  { id: 't2', name: 'Priya Verma', role: 'Verified Buyer', avatar: 'https://i.pravatar.cc/150?img=45', rating: 5, comment: 'Bought a MacBook and got it in 2 days with proper packaging. The prices are unbeatable.' },
  { id: 't3', name: 'Arjun Menon', role: 'Verified Buyer', avatar: 'https://i.pravatar.cc/150?img=32', rating: 4, comment: 'Great collection of headphones. The return policy is genuinely customer-friendly.' },
];

export const customers = [
  { id: 'u1', name: 'Rohit Sharma', email: 'rohit@example.com', phone: '+91 98765 43210', orders: 12, spending: 245600, status: 'Active', joined: '2023-02-14', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 'u2', name: 'Priya Verma', email: 'priya@example.com', phone: '+91 98765 43211', orders: 8, spending: 189400, status: 'Active', joined: '2023-05-22', avatar: 'https://i.pravatar.cc/150?img=45' },
  { id: 'u3', name: 'Arjun Menon', email: 'arjun@example.com', phone: '+91 98765 43212', orders: 5, spending: 78200, status: 'Active', joined: '2023-11-08', avatar: 'https://i.pravatar.cc/150?img=32' },
  { id: 'u4', name: 'Sneha Patel', email: 'sneha@example.com', phone: '+91 98765 43213', orders: 15, spending: 312450, status: 'VIP', joined: '2022-09-03', avatar: 'https://i.pravatar.cc/150?img=25' },
  { id: 'u5', name: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 98765 43214', orders: 3, spending: 42100, status: 'Active', joined: '2024-01-19', avatar: 'https://i.pravatar.cc/150?img=68' },
  { id: 'u6', name: 'Kavya Reddy', email: 'kavya@example.com', phone: '+91 98765 43215', orders: 0, spending: 0, status: 'Inactive', joined: '2024-04-11', avatar: 'https://i.pravatar.cc/150?img=47' },
  { id: 'u7', name: 'Aditya Roy', email: 'aditya@example.com', phone: '+91 98765 43216', orders: 7, spending: 145200, status: 'Active', joined: '2023-07-30', avatar: 'https://i.pravatar.cc/150?img=53' },
  { id: 'u8', name: 'Meera Iyer', email: 'meera@example.com', phone: '+91 98765 43217', orders: 22, spending: 456780, status: 'VIP', joined: '2022-03-15', avatar: 'https://i.pravatar.cc/150?img=20' },
];

export const orders = [
  { id: 'ORD-10245', customerId: 'u1', customerName: 'Rohit Sharma', date: '2025-06-08', items: 2, amount: 159800, payment: 'Paid', delivery: 'Delivered', method: 'Razorpay', products: ['iPhone 15 Pro Max', 'AirPods Pro (2nd Gen)'] },
  { id: 'ORD-10244', customerId: 'u4', customerName: 'Sneha Patel', date: '2025-06-07', items: 1, amount: 249900, payment: 'Paid', delivery: 'Out for Delivery', method: 'UPI', products: ['MacBook Pro 16" M3 Max'] },
  { id: 'ORD-10243', customerId: 'u8', customerName: 'Meera Iyer', date: '2025-06-07', items: 3, amount: 87880, payment: 'Paid', delivery: 'Packed', method: 'Card', products: ['Sony WH-1000XM5', 'Apple Watch Series 9', 'Anker MagSafe PowerBank'] },
  { id: 'ORD-10242', customerId: 'u2', customerName: 'Priya Verma', date: '2025-06-06', items: 1, amount: 44990, payment: 'Paid', delivery: 'Confirmed', method: 'Razorpay', products: ['PlayStation 5 Slim'] },
  { id: 'ORD-10241', customerId: 'u3', customerName: 'Arjun Menon', date: '2025-06-06', items: 2, amount: 33995, payment: 'Pending', delivery: 'Pending', method: 'COD', products: ['AirPods Pro (2nd Gen)', 'Logitech MX Master 3S'] },
  { id: 'ORD-10240', customerId: 'u5', customerName: 'Vikram Singh', date: '2025-06-05', items: 1, amount: 42990, payment: 'Paid', delivery: 'Delivered', method: 'Card', products: ['GoPro Hero 12 Black'] },
  { id: 'ORD-10239', customerId: 'u7', customerName: 'Aditya Roy', date: '2025-06-05', items: 1, amount: 189990, payment: 'Paid', delivery: 'Delivered', method: 'UPI', products: ['LG C3 65" OLED evo'] },
  { id: 'ORD-10238', customerId: 'u1', customerName: 'Rohit Sharma', date: '2025-06-04', items: 1, amount: 29990, payment: 'Refunded', delivery: 'Cancelled', method: 'Razorpay', products: ['Sony WH-1000XM5'] },
];

export const inventoryData = products.map((p) => ({
  id: p.id,
  product: p.name,
  category: p.category,
  quantity: p.stock,
  status: p.stock === 0 ? 'Out of Stock' : p.stock < 15 ? 'Low Stock' : 'In Stock',
  updated: '2025-06-0' + ((parseInt(p.id.slice(1)) % 8) + 1),
}));

export const payments = orders.map((o, i) => ({
  id: 'TXN' + (78214560 + i),
  orderId: o.id,
  customer: o.customerName,
  amount: o.amount,
  method: o.method,
  status: o.payment,
  date: o.date,
}));

export const dashboardStats = {
  revenue: 8945600,
  revenueChange: 12.5,
  orders: 342,
  ordersChange: 8.2,
  customers: 1284,
  customersChange: 15.6,
  lowStock: 7,
  lowStockChange: -3.1,
};

export const revenueChart = [
  { month: 'Jan', value: 480000 },
  { month: 'Feb', value: 620000 },
  { month: 'Mar', value: 550000 },
  { month: 'Apr', value: 780000 },
  { month: 'May', value: 920000 },
  { month: 'Jun', value: 894560 },
];

export const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
