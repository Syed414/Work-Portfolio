// ==========================================
// Portfolio JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initCharts();
    initWorkItemsTable();
    initAnimations();
    initBackToTop();
});

// ==========================================
// Navigation
// ==========================================
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
}

// ==========================================
// Scroll Effects
// ==========================================
function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

// ==========================================
// Charts Initialization
// ==========================================
function initCharts() {
    // Register Chart.js plugins
    Chart.register(ChartDataLabels);

    // Get ADO data stats
    const data = window.portfolioData.adoData;
    const statusCounts = {
        Closed: data.filter(item => item.state === 'Closed').length,
        Active: data.filter(item => item.state === 'Active').length,
        New: data.filter(item => item.state === 'New').length,
        Resolved: data.filter(item => item.state === 'Resolved').length,
        Design: data.filter(item => item.state === 'Design').length
    };

    const typeCounts = {
        'User Story': data.filter(item => item.type === 'User Story').length,
        'Task': data.filter(item => item.type === 'Task').length,
        'Feature': data.filter(item => item.type === 'Feature').length,
        'Bug': data.filter(item => item.type === 'Bug').length,
        'Test Case': data.filter(item => item.type === 'Test Case').length
    };

    // Update stat cards
    document.getElementById('statTotal').textContent = data.length;
    document.getElementById('statClosed').textContent = statusCounts.Closed;
    document.getElementById('statActive').textContent = statusCounts.Active;
    document.getElementById('statNew').textContent = statusCounts.New;
    document.getElementById('statResolved').textContent = statusCounts.Resolved;

    // Update hero stats
    document.getElementById('totalTasks').textContent = data.length;
    document.getElementById('closedTasks').textContent = statusCounts.Closed;

    // Status Pie Chart
    const statusPieCtx = document.getElementById('statusPieChart').getContext('2d');
    new Chart(statusPieCtx, {
        type: 'pie',
        data: {
            labels: ['Closed', 'Active', 'New', 'Resolved', 'Design'],
            datasets: [{
                data: [statusCounts.Closed, statusCounts.Active, statusCounts.New, statusCounts.Resolved, statusCounts.Design],
                backgroundColor: [
                    '#28a745',
                    '#667eea',
                    '#ff6b35',
                    '#7b42bc',
                    '#c2185b'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        usePointStyle: true,
                        font: { size: 12, family: "'Inter', sans-serif" }
                    }
                },
                datalabels: {
                    color: '#fff',
                    font: { weight: 'bold', size: 14 },
                    formatter: (value, context) => {
                        return value > 0 ? value : '';
                    }
                }
            }
        }
    });

    // Type Bar Chart
    const typeBarCtx = document.getElementById('typeBarChart').getContext('2d');
    new Chart(typeBarCtx, {
        type: 'bar',
        data: {
            labels: ['User Story', 'Task', 'Feature', 'Bug', 'Test Case'],
            datasets: [{
                label: 'Count',
                data: [typeCounts['User Story'], typeCounts['Task'], typeCounts['Feature'], typeCounts['Bug'], typeCounts['Test Case']],
                backgroundColor: [
                    'rgba(25, 118, 210, 0.8)',
                    'rgba(245, 124, 0, 0.8)',
                    'rgba(56, 142, 60, 0.8)',
                    'rgba(211, 47, 47, 0.8)',
                    'rgba(123, 31, 162, 0.8)'
                ],
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false },
                datalabels: {
                    anchor: 'end',
                    align: 'top',
                    color: '#333',
                    font: { weight: 'bold', size: 12 }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' }
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        font: { size: 10 }
                    }
                }
            }
        }
    });

    // Completion Doughnut Chart
    const completedCount = statusCounts.Closed + statusCounts.Resolved;
    const pendingCount = data.length - completedCount;
    const completionPercent = Math.round((completedCount / data.length) * 100);

    document.querySelector('.completion-percent').textContent = completionPercent + '%';

    const completionCtx = document.getElementById('completionDoughnutChart').getContext('2d');
    new Chart(completionCtx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'Pending'],
            datasets: [{
                data: [completedCount, pendingCount],
                backgroundColor: ['#28a745', '#e9ecef'],
                borderWidth: 0,
                cutout: '70%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false },
                datalabels: { display: false }
            }
        }
    });

    // Skills Radar Chart
    const skillsRadarCtx = document.getElementById('skillsRadarChart').getContext('2d');
    new Chart(skillsRadarCtx, {
        type: 'radar',
        data: window.portfolioData.skillsData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        font: { size: 10 }
                    },
                    pointLabels: {
                        font: { size: 12, weight: '500', family: "'Inter', sans-serif" }
                    },
                    grid: { color: 'rgba(0, 0, 0, 0.1)' }
                }
            },
            plugins: {
                legend: { display: false },
                datalabels: { display: false }
            }
        }
    });

    // OKR Progress Chart
    const okrProgressCtx = document.getElementById('okrProgressChart').getContext('2d');
    new Chart(okrProgressCtx, {
        type: 'bar',
        data: {
            labels: ['Automation & Savings', 'Product/KTLO Innovation', 'Hackathon & R&D'],
            datasets: [{
                label: 'Progress %',
                data: [75, 100, 50],
                backgroundColor: [
                    'rgba(0, 102, 204, 0.8)',
                    'rgba(40, 167, 69, 0.8)',
                    'rgba(255, 107, 53, 0.8)'
                ],
                borderRadius: 8,
                borderSkipped: false,
                barThickness: 40
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false },
                datalabels: {
                    anchor: 'end',
                    align: 'right',
                    color: '#333',
                    font: { weight: 'bold', size: 14 },
                    formatter: value => value + '%'
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: {
                        callback: value => value + '%'
                    }
                },
                y: {
                    grid: { display: false },
                    ticks: {
                        font: { size: 11, weight: '500' }
                    }
                }
            }
        }
    });
}

// ==========================================
// Work Items Table
// ==========================================
function initWorkItemsTable() {
    const data = window.portfolioData.adoData;
    let filteredData = [...data];
    let currentPage = 1;
    const itemsPerPage = 10;

    const searchInput = document.getElementById('searchInput');
    const statusFilter = document.getElementById('statusFilter');
    const typeFilter = document.getElementById('typeFilter');
    const tableBody = document.getElementById('workItemsBody');
    const pagination = document.getElementById('pagination');

    function renderTable() {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageData = filteredData.slice(startIndex, endIndex);

        tableBody.innerHTML = pageData.map(item => `
            <tr>
                <td class="id-cell">${item.id}</td>
                <td><span class="type-badge ${getTypeBadgeClass(item.type)}">${item.type}</span></td>
                <td>${item.title}</td>
                <td><span class="status-badge ${getStatusBadgeClass(item.state)}">${item.state}</span></td>
                <td>${item.tags ? item.tags.split(';').map(tag => `<span class="tag">${tag.trim()}</span>`).join('') : '-'}</td>
            </tr>
        `).join('');

        renderPagination();
    }

    function getTypeBadgeClass(type) {
        const classes = {
            'User Story': 'user-story',
            'Task': 'task',
            'Feature': 'feature',
            'Bug': 'bug',
            'Test Case': 'test-case'
        };
        return classes[type] || '';
    }

    function getStatusBadgeClass(status) {
        const classes = {
            'Closed': 'closed',
            'Active': 'active',
            'New': 'new',
            'Resolved': 'resolved',
            'Design': 'design'
        };
        return classes[status] || '';
    }

    function renderPagination() {
        const totalPages = Math.ceil(filteredData.length / itemsPerPage);
        let paginationHTML = '';

        // Previous button
        paginationHTML += `<button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
            <i class="fas fa-chevron-left"></i>
        </button>`;

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
                paginationHTML += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
            } else if (i === currentPage - 2 || i === currentPage + 2) {
                paginationHTML += '<button disabled>...</button>';
            }
        }

        // Next button
        paginationHTML += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
            <i class="fas fa-chevron-right"></i>
        </button>`;

        pagination.innerHTML = paginationHTML;
    }

    window.changePage = function(page) {
        const totalPages = Math.ceil(filteredData.length / itemsPerPage);
        if (page >= 1 && page <= totalPages) {
            currentPage = page;
            renderTable();
        }
    };

    function filterData() {
        const searchTerm = searchInput.value.toLowerCase();
        const statusValue = statusFilter.value;
        const typeValue = typeFilter.value;

        filteredData = data.filter(item => {
            const matchesSearch = item.title.toLowerCase().includes(searchTerm) ||
                                  item.id.includes(searchTerm) ||
                                  item.tags.toLowerCase().includes(searchTerm);
            const matchesStatus = statusValue === 'all' || item.state === statusValue;
            const matchesType = typeValue === 'all' || item.type === typeValue;

            return matchesSearch && matchesStatus && matchesType;
        });

        currentPage = 1;
        renderTable();
    }

    // Event listeners
    searchInput.addEventListener('input', filterData);
    statusFilter.addEventListener('change', filterData);
    typeFilter.addEventListener('change', filterData);

    // Initial render
    renderTable();
}

// ==========================================
// Animations
// ==========================================
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Animate skill bars
                if (entry.target.classList.contains('skill-card')) {
                    const progressBar = entry.target.querySelector('.skill-progress');
                    if (progressBar) {
                        const width = progressBar.style.width;
                        progressBar.style.width = '0';
                        setTimeout(() => {
                            progressBar.style.width = width;
                        }, 100);
                    }
                }

                // Animate stat numbers
                if (entry.target.classList.contains('stat-card') || entry.target.classList.contains('stat-item')) {
                    const numElement = entry.target.querySelector('.stat-value, .stat-number');
                    if (numElement) {
                        animateNumber(numElement);
                    }
                }
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.about-card, .skill-card, .stat-card, .category-card, .okr-card, .cert-card, .contact-card, .chart-card').forEach(el => {
        observer.observe(el);
    });
}

function animateNumber(element) {
    const target = parseInt(element.textContent);
    if (isNaN(target)) return;

    const duration = 1500;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ==========================================
// Back to Top Button
// ==========================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// Utility Functions
// ==========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Console welcome message
console.log('%c Syed Yousuf Fardeen - Portfolio ', 'background: linear-gradient(135deg, #0066cc, #004d99); color: white; font-size: 20px; padding: 10px 20px; border-radius: 8px;');
console.log('%c Built with passion and dedication 🚀', 'color: #0066cc; font-size: 14px;');
