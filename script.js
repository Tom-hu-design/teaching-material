// Sample course materials data
const courseMaterials = [
    {
        id: 1,
        name: "Introduction to Computer Science",
        type: "pdf",
        icon: "fas fa-file-pdf",
        color: "#dc2626",
        size: "2.4 MB",
        lastModified: "2024-01-15"
    },
    {
        id: 2,
        name: "Data Structures Lecture",
        type: "video",
        icon: "fas fa-file-video",
        color: "#7c3aed",
        size: "145 MB",
        lastModified: "2024-01-12"
    },
    {
        id: 3,
        name: "Programming Assignment 1",
        type: "doc",
        icon: "fas fa-file-alt",
        color: "#2563eb",
        size: "1.2 MB",
        lastModified: "2024-01-10"
    },
    {
        id: 4,
        name: "Algorithm Presentation",
        type: "ppt",
        icon: "fas fa-file-powerpoint",
        color: "#ea580c",
        size: "8.7 MB",
        lastModified: "2024-01-08"
    },
    {
        id: 5,
        name: "Midterm Exam Study Guide",
        type: "pdf",
        icon: "fas fa-file-pdf",
        color: "#dc2626",
        size: "3.1 MB",
        lastModified: "2024-01-05"
    },
    {
        id: 6,
        name: "Lab Exercise Solutions",
        type: "doc",
        icon: "fas fa-file-alt",
        color: "#2563eb",
        size: "956 KB",
        lastModified: "2024-01-03"
    },
    {
        id: 7,
        name: "Database Design Concepts",
        type: "pdf",
        icon: "fas fa-file-pdf",
        color: "#dc2626",
        size: "4.2 MB",
        lastModified: "2024-01-01"
    },
    {
        id: 8,
        name: "Web Development Tutorial",
        type: "video",
        icon: "fas fa-file-video",
        color: "#7c3aed",
        size: "89 MB",
        lastModified: "2023-12-28"
    }
];

// Authentication state
let isAuthenticated = false;
let currentUser = null;

// DOM elements
const loginModal = document.getElementById('loginModal');
const materialsContainer = document.getElementById('materialsContainer');
const loginForm = document.getElementById('loginForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in (simulate session persistence)
    const savedUser = localStorage.getItem('edudrive_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isAuthenticated = true;
        loadCourseMaterials();
    }
    
    // Add smooth scrolling for navigation links
    addSmoothScrolling();
    
    // Add scroll effect to navbar
    addNavbarScrollEffect();
    
    // Add mobile menu functionality
    addMobileMenuFunctionality();
});

// Modal functions
function openLoginModal() {
    loginModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Focus on email input
    setTimeout(() => {
        document.getElementById('email').focus();
    }, 100);
}

function closeLoginModal() {
    loginModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    loginForm.reset();
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target === loginModal) {
        closeLoginModal();
    }
}

// Login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Show loading state
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="loading"></div> Signing In...';
    submitBtn.disabled = true;
    
    // Simulate authentication delay
    setTimeout(() => {
        // Demo credentials check
        if (email === 'teacher@demo.edu' && password === 'demo123') {
            // Successful login
            currentUser = {
                email: email,
                name: 'Dr. Sarah Johnson',
                role: 'Professor',
                department: 'Computer Science'
            };
            isAuthenticated = true;
            
            // Save to localStorage
            localStorage.setItem('edudrive_user', JSON.stringify(currentUser));
            
            // Update UI
            updateUIForLoggedInUser();
            loadCourseMaterials();
            closeLoginModal();
            
            // Show success message
            showNotification('Welcome back, Dr. Johnson!', 'success');
            
        } else {
            // Failed login
            showNotification('Invalid credentials. Please try again.', 'error');
        }
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    // Update navigation
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.innerHTML = '<i class="fas fa-user"></i> Dr. Johnson';
    loginBtn.onclick = showUserMenu;
    
    // Update page title
    document.title = 'EduDrive - Dr. Johnson\'s Dashboard';
}

// Load course materials
function loadCourseMaterials() {
    if (!isAuthenticated) return;
    
    const welcomeSection = `
        <div class="materials-header">
            <div class="user-info">
                <h2>Welcome back, Dr. Johnson!</h2>
                <p>Computer Science Department • ${courseMaterials.length} materials available</p>
            </div>
            <div class="materials-actions">
                <button class="btn btn-primary" onclick="showUploadModal()">
                    <i class="fas fa-plus"></i>
                    Upload New Material
                </button>
            </div>
        </div>
    `;
    
    const materialsGrid = `
        <div class="file-grid">
            ${courseMaterials.map(material => `
                <div class="material-item" onclick="openMaterial('${material.name}')">
                    <i class="${material.icon}" style="color: ${material.color}"></i>
                    <h4>${material.name}</h4>
                    <p>${material.size} • Modified ${material.lastModified}</p>
                </div>
            `).join('')}
        </div>
    `;
    
    materialsContainer.innerHTML = welcomeSection + materialsGrid;
}

// Open material (simulate file opening)
function openMaterial(materialName) {
    const material = courseMaterials.find(m => m.name === materialName);
    if (material) {
        showNotification(`Opening "${materialName}"...`, 'info');
        
        // Simulate opening delay
        setTimeout(() => {
            showNotification(`"${materialName}" opened successfully!`, 'success');
        }, 1000);
    }
}

// Show upload modal (placeholder)
function showUploadModal() {
    showNotification('Upload functionality would be implemented here!', 'info');
}

// Show user menu
function showUserMenu() {
    const menu = document.createElement('div');
    menu.className = 'user-menu';
    menu.innerHTML = `
        <div class="user-menu-content">
            <div class="user-profile">
                <i class="fas fa-user-circle"></i>
                <div>
                    <h4>Dr. Sarah Johnson</h4>
                    <p>teacher@demo.edu</p>
                </div>
            </div>
            <div class="user-menu-actions">
                <button onclick="showProfile()">
                    <i class="fas fa-user"></i>
                    Profile
                </button>
                <button onclick="showSettings()">
                    <i class="fas fa-cog"></i>
                    Settings
                </button>
                <button onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    Sign Out
                </button>
            </div>
        </div>
    `;
    
    // Remove existing menu
    const existingMenu = document.querySelector('.user-menu');
    if (existingMenu) {
        existingMenu.remove();
    }
    
    // Add menu to page
    document.body.appendChild(menu);
    
    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!menu.contains(e.target) && e.target !== document.querySelector('.login-btn')) {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 100);
}

// User menu actions
function showProfile() {
    showNotification('Profile page would open here!', 'info');
    document.querySelector('.user-menu')?.remove();
}

function showSettings() {
    showNotification('Settings page would open here!', 'info');
    document.querySelector('.user-menu')?.remove();
}

function logout() {
    // Clear authentication
    isAuthenticated = false;
    currentUser = null;
    localStorage.removeItem('edudrive_user');
    
    // Reset UI
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.innerHTML = 'Sign In';
    loginBtn.onclick = openLoginModal;
    
    // Show login prompt
    materialsContainer.innerHTML = `
        <div class="login-prompt">
            <i class="fas fa-lock"></i>
            <h3>Sign in to view your materials</h3>
            <p>Please log in to access your course materials and teaching resources.</p>
            <button class="btn btn-primary" onclick="openLoginModal()">Sign In</button>
        </div>
    `;
    
    // Show logout message
    showNotification('You have been signed out successfully!', 'success');
    
    document.querySelector('.user-menu')?.remove();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#2563eb',
        warning: '#f59e0b'
    };
    return colors[type] || '#2563eb';
}

// Smooth scrolling
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Navbar scroll effect
function addNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Mobile menu functionality
function addMobileMenuFunctionality() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

// Scroll to features section
function scrollToFeatures() {
    document.getElementById('features').scrollIntoView({
        behavior: 'smooth'
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key closes modals
    if (e.key === 'Escape') {
        closeLoginModal();
        document.querySelector('.user-menu')?.remove();
    }
    
    // Ctrl/Cmd + K opens search (placeholder)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        showNotification('Search functionality would open here!', 'info');
    }
});

// Add user menu styles
const userMenuStyles = `
    .user-menu {
        position: fixed;
        top: 80px;
        right: 20px;
        background: white;
        border-radius: 15px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        min-width: 250px;
        animation: userMenuSlideIn 0.3s ease;
    }
    
    @keyframes userMenuSlideIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .user-profile {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 20px;
        border-bottom: 1px solid #e2e8f0;
    }
    
    .user-profile i {
        font-size: 2rem;
        color: #2563eb;
    }
    
    .user-profile h4 {
        margin: 0;
        font-weight: 600;
        color: #1f2937;
    }
    
    .user-profile p {
        margin: 0;
        color: #64748b;
        font-size: 0.9rem;
    }
    
    .user-menu-actions {
        padding: 10px 0;
    }
    
    .user-menu-actions button {
        width: 100%;
        padding: 12px 20px;
        border: none;
        background: none;
        text-align: left;
        cursor: pointer;
        transition: background 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
        color: #374151;
    }
    
    .user-menu-actions button:hover {
        background: #f8fafc;
    }
    
    .user-menu-actions button i {
        width: 20px;
        color: #64748b;
    }
    
    .materials-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 2px solid #e2e8f0;
    }
    
    .user-info h2 {
        color: #1f2937;
        margin-bottom: 5px;
    }
    
    .user-info p {
        color: #64748b;
        margin: 0;
    }
    
    @media (max-width: 768px) {
        .materials-header {
            flex-direction: column;
            gap: 20px;
            align-items: flex-start;
        }
        
        .user-menu {
            right: 10px;
            left: 10px;
            min-width: auto;
        }
    }
`;

// Inject user menu styles
const styleSheet = document.createElement('style');
styleSheet.textContent = userMenuStyles;
document.head.appendChild(styleSheet);
