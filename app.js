// Modern PWA Application with Enhanced Features
class ShootTrackerPro {
    constructor() {
        this.prospects = JSON.parse(localStorage.getItem('prospects')) || [];
        this.currentProspectId = null;
        this.isOnline = navigator.onLine;
        this.currentPage = 'dashboard';
        this.animations = null;
        
        this.init();
    }

    async init() {
        // Initialize AOS animations
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-out-cubic',
                once: true,
                offset: 100
            });
        }

        // Show loading screen
        this.showLoadingScreen();
        
        // Initialize app components
        await this.initializeApp();
        
        // Hide loading screen
        setTimeout(() => {
            this.hideLoadingScreen();
        }, 2000);
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }

    async initializeApp() {
        // Set up event listeners
        this.setupEventListeners();
        
        // Initialize components
        this.updateDashboard();
        this.renderProspects();
        this.renderRecentProspects();
        this.checkOnlineStatus();
        
        // Add haptic feedback support
        this.setupHapticFeedback();
        
        // Initialize analytics
        this.initializeAnalytics();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const page = e.currentTarget.getAttribute('onclick').match(/'([^']+)'/)[1];
                this.navigateTo(page);
            });
        });

        // Form submission
        const prospectForm = document.getElementById('prospectForm');
        if (prospectForm) {
            prospectForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addProspect();
            });
        }

        // Online/offline handling
        window.addEventListener('online', () => this.handleOnline());
        window.addEventListener('offline', () => this.handleOffline());

        // Filter changes
        const statusFilter = document.getElementById('statusFilter');
        const priorityFilter = document.getElementById('priorityFilter');
        
        if (statusFilter) {
            statusFilter.addEventListener('change', () => this.filterProspects());
        }
        if (priorityFilter) {
            priorityFilter.addEventListener('change', () => this.filterProspects());
        }

        // Modal close on outside click
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('statusModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Prevent zoom on double tap
        this.preventDoubleTapZoom();
    }

    setupHapticFeedback() {
        if (navigator.vibrate) {
            // Add haptic feedback to buttons
            document.querySelectorAll('.btn, .quick-action, .nav-item').forEach(button => {
                button.addEventListener('click', () => {
                    navigator.vibrate(50);
                });
            });
        }
    }

    preventDoubleTapZoom() {
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
    }

    // Navigation
    navigateTo(page) {
        // Hide all pages with animation
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        
        // Show selected page with animation
        const targetPage = document.getElementById(page);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Find and activate the correct nav item
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            const onclick = item.getAttribute('onclick');
            if (onclick && onclick.includes(`'${page}'`)) {
                item.classList.add('active');
            }
        });
        
        this.currentPage = page;
        
        // Trigger AOS refresh for new content
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        
        // Haptic feedback
        this.hapticFeedback();
    }

    // Online/Offline handling
    checkOnlineStatus() {
        const indicator = document.getElementById('offlineIndicator');
        if (!navigator.onLine) {
            indicator.classList.add('show');
        } else {
            indicator.classList.remove('show');
        }
    }

    handleOnline() {
        this.isOnline = true;
        document.getElementById('offlineIndicator').classList.remove('show');
        this.syncData();
        this.showToast('Connection restored! Data synced.', 'success');
    }

    handleOffline() {
        this.isOnline = false;
        document.getElementById('offlineIndicator').classList.add('show');
        this.showToast('You\'re offline. Changes will sync when connection returns.', 'warning');
    }

    async syncData() {
        // In a real app, this would sync with a server
        console.log('Syncing data...');
        // Simulate sync delay
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Prospect Management
    addProspect() {
        const formData = {
            businessName: document.getElementById('businessName').value,
            contactName: document.getElementById('contactName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            businessType: document.getElementById('businessType').value,
            priority: document.getElementById('priority').value,
            notes: document.getElementById('notes').value
        };

        // Validation
        if (!formData.businessName || !formData.contactName || !formData.email) {
            this.showToast('Please fill in at least Business Name, Contact Name, and Email', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            this.showToast('Please enter a valid email address', 'error');
            return;
        }

        const prospect = {
            id: Date.now(),
            ...formData,
            status: 'new',
            lastContact: new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.prospects.push(prospect);
        this.saveProspects();
        this.updateDashboard();
        this.renderProspects();
        this.renderRecentProspects();
        this.clearForm();
        
        // Navigate back to dashboard
        this.navigateTo('dashboard');
        
        this.showToast('Prospect added successfully!', 'success');
        this.hapticFeedback(100);
    }

    clearForm() {
        const form = document.getElementById('prospectForm');
        if (form) {
            form.reset();
            document.getElementById('priority').value = 'medium';
        }
    }

    renderRecentProspects() {
        const container = document.getElementById('recentProspectsList');
        if (!container) return;
        
        if (this.prospects.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <div class="empty-text">No prospects yet</div>
                    <div class="empty-subtitle">Add your first prospect to get started!</div>
                </div>
            `;
            return;
        }

        const recentProspects = this.prospects.slice(-3).reverse();
        
        container.innerHTML = recentProspects.map(prospect => `
            <div class="prospect-item" data-aos="fade-up">
                <div class="prospect-info">
                    <h4>${this.escapeHtml(prospect.businessName)}</h4>
                    <p>${this.escapeHtml(prospect.contactName)} • ${prospect.businessType || 'Not specified'}</p>
                </div>
                <span class="prospect-status status-${prospect.status}">${prospect.status}</span>
            </div>
        `).join('');
    }

    renderProspects() {
        const tbody = document.getElementById('prospectTableBody');
        if (!tbody) return;
        
        if (this.prospects.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-table">
                        <div class="empty-state">
                            <div class="empty-icon">📝</div>
                            <div class="empty-text">No prospects added yet</div>
                            <div class="empty-subtitle">Add your first prospect to get started!</div>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        const filteredProspects = this.getFilteredProspects();
        
        tbody.innerHTML = filteredProspects.map(prospect => `
            <tr data-aos="fade-up">
                <td>
                    <strong>${this.escapeHtml(prospect.businessName)}</strong><br>
                    <small>${this.escapeHtml(prospect.email)}</small>
                </td>
                <td>
                    ${this.escapeHtml(prospect.contactName)}<br>
                    <small>${prospect.phone || 'No phone'}</small>
                </td>
                <td>${prospect.businessType || 'Not specified'}</td>
                <td><span class="priority priority-${prospect.priority}">${prospect.priority}</span></td>
                <td><span class="status status-${prospect.status}">${prospect.status}</span></td>
                <td>
                    <button class="action-btn" onclick="app.openStatusModal(${prospect.id})">Update</button>
                    <button class="action-btn" onclick="app.deleteProspect(${prospect.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    getFilteredProspects() {
        const statusFilter = document.getElementById('statusFilter')?.value;
        const priorityFilter = document.getElementById('priorityFilter')?.value;
        
        return this.prospects.filter(prospect => {
            const statusMatch = !statusFilter || prospect.status === statusFilter;
            const priorityMatch = !priorityFilter || prospect.priority === priorityFilter;
            return statusMatch && priorityMatch;
        });
    }

    filterProspects() {
        this.renderProspects();
    }

    updateDashboard() {
        const stats = this.calculateStats();
        
        // Update stat numbers with animation
        this.animateNumber('totalProspects', stats.totalProspects);
        this.animateNumber('shootsScheduled', stats.shootsScheduled);
        this.animateNumber('shootsCompleted', stats.shootsCompleted);
        this.animateNumber('retainerConversions', stats.retainerConversions);
        this.animateNumber('conversionRate', stats.conversionRate, '%');
        this.animateNumber('monthlyRevenue', stats.monthlyRevenue, '$');
        
        // Update trends
        this.updateTrends(stats);
    }

    calculateStats() {
        const totalProspects = this.prospects.length;
        const shootsScheduled = this.prospects.filter(p => p.status === 'scheduled').length;
        const shootsCompleted = this.prospects.filter(p => p.status === 'completed').length;
        const retainerConversions = this.prospects.filter(p => p.status === 'converted').length;
        const conversionRate = totalProspects > 0 ? Math.round((retainerConversions / totalProspects) * 100) : 0;
        const monthlyRevenue = retainerConversions * 1500; // Assuming $1500 average retainer

        return {
            totalProspects,
            shootsScheduled,
            shootsCompleted,
            retainerConversions,
            conversionRate,
            monthlyRevenue
        };
    }

    animateNumber(elementId, targetValue, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        const startValue = parseInt(element.textContent.replace(/[^\d]/g, '')) || 0;
        const duration = 1000;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (targetValue - startValue) * easeOutCubic);
            
            element.textContent = this.formatNumber(currentValue) + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    updateTrends(stats) {
        // Calculate trends (simplified - in real app would compare with previous periods)
        const trends = {
            prospectsTrend: '+12%',
            scheduledTrend: '+8%',
            completedTrend: '+15%',
            conversionsTrend: '+25%',
            rateTrend: '+5%',
            revenueTrend: '+30%'
        };
        
        Object.entries(trends).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }

    saveProspects() {
        localStorage.setItem('prospects', JSON.stringify(this.prospects));
        if (this.isOnline) {
            this.syncData();
        }
    }

    deleteProspect(id) {
        if (confirm('Are you sure you want to delete this prospect?')) {
            this.prospects = this.prospects.filter(p => p.id !== id);
            this.saveProspects();
            this.updateDashboard();
            this.renderProspects();
            this.renderRecentProspects();
            
            this.showToast('Prospect deleted successfully', 'success');
            this.hapticFeedback(50);
        }
    }

    // Modal functions
    openStatusModal(id) {
        this.currentProspectId = id;
        const modal = document.getElementById('statusModal');
        if (modal) {
            modal.style.display = 'block';
            document.getElementById('lastContactDate').value = new Date().toISOString().split('T')[0];
        }
    }

    closeModal() {
        const modal = document.getElementById('statusModal');
        if (modal) {
            modal.style.display = 'none';
        }
        this.currentProspectId = null;
    }

    updateStatus() {
        const newStatus = document.getElementById('newStatus').value;
        const lastContact = document.getElementById('lastContactDate').value;
        
        const prospect = this.prospects.find(p => p.id === this.currentProspectId);
        if (prospect) {
            prospect.status = newStatus;
            prospect.lastContact = lastContact;
            prospect.updatedAt = new Date().toISOString();
            this.saveProspects();
            this.updateDashboard();
            this.renderProspects();
            this.renderRecentProspects();
            this.closeModal();
            
            this.showToast('Status updated successfully!', 'success');
            this.hapticFeedback(100);
        }
    }

    // Email template functions
    copyTemplate(type) {
        const template = this.getTemplate(type);
        
        navigator.clipboard.writeText(template).then(() => {
            this.showToast('Template copied to clipboard!', 'success');
            this.hapticFeedback(100);
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = template;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showToast('Template copied to clipboard!', 'success');
        });
    }

    getTemplate(type) {
        const templates = {
            realEstate: `Subject: FREE Drone Video for [Property] - Showcase Your Listing Like Never Before

Hi [Name],

I noticed your listing at [Address] and thought you'd love to see it from a stunning aerial perspective. I'm offering complimentary drone footage to select real estate agents in [City] to help showcase properties in a way that sets them apart.

This free video would include:
• Cinematic aerial shots of the property
• Smooth transitions highlighting key features
• Professional editing ready for social media
• 30-60 second teaser perfect for listings

Would you be interested in a free shoot this week? I have availability on [Date] and [Date].

Best regards,
[Your Name]`,

            restaurant: `Subject: Transform Your Venue Marketing with FREE Cinematic Footage

Hi [Name],

Your venue has incredible visual potential, and I'd love to help you showcase it. I'm offering complimentary promotional videos to select [City] businesses to build my portfolio.

This free video would include:
• Cinematic shots of your venue/restaurant
• Food/atmosphere highlights
• Professional editing for social media
• 30-second teaser perfect for marketing

Would you be interested in a free shoot this week? I have availability on [Date] and [Date].

Best regards,
[Your Name]`,

            general: `Subject: FREE Professional Video for [Business] - 30-Second Social Media Teaser

Hi [Name],

I'm offering complimentary promotional videos to select [City] businesses to build my portfolio. Your [Business Type] would look amazing on video!

This free video would include:
• Professional cinematography
• Highlighting your unique features
• Social media ready format
• 30-second teaser perfect for marketing

Would you be interested in a free shoot this week? I have availability on [Date] and [Date].

Best regards,
[Your Name]`
        };

        return templates[type] || '';
    }

    previewTemplate(type) {
        const template = this.getTemplate(type);
        const modal = document.getElementById('templateModal');
        const content = document.getElementById('templatePreviewContent');
        
        if (modal && content) {
            content.innerHTML = `
                <div class="template-preview-full">
                    <pre style="white-space: pre-wrap; font-family: inherit; line-height: 1.6; color: var(--text);">${this.escapeHtml(template)}</pre>
                </div>
            `;
            modal.style.display = 'block';
        }
    }

    closeTemplateModal() {
        const modal = document.getElementById('templateModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    copyCurrentTemplate() {
        const content = document.getElementById('templatePreviewContent');
        if (content) {
            const text = content.textContent || content.innerText;
            navigator.clipboard.writeText(text).then(() => {
                this.showToast('Template copied to clipboard!', 'success');
                this.closeTemplateModal();
            });
        }
    }

    // Analytics
    initializeAnalytics() {
        // Initialize analytics charts
        this.createFunnelChart();
        this.createTrendChart();
    }

    createFunnelChart() {
        const container = document.getElementById('funnelChart');
        if (!container) return;
        
        const stats = this.calculateStats();
        const funnelData = [
            { label: 'Total Prospects', value: stats.totalProspects, color: '#00d4ff' },
            { label: 'Contacted', value: stats.shootsScheduled, color: '#ff6b35' },
            { label: 'Scheduled', value: stats.shootsScheduled, color: '#f59e0b' },
            { label: 'Completed', value: stats.shootsCompleted, color: '#10b981' },
            { label: 'Converted', value: stats.retainerConversions, color: '#6366f1' }
        ];
        
        container.innerHTML = `
            <div class="funnel-visualization">
                ${funnelData.map((item, index) => `
                    <div class="funnel-step" style="background: ${item.color}20; border-left: 4px solid ${item.color};">
                        <div class="funnel-label">${item.label}</div>
                        <div class="funnel-value">${item.value}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    createTrendChart() {
        const container = document.getElementById('trendChart');
        if (!container) return;
        
        container.innerHTML = `
            <div class="trend-visualization">
                <div class="trend-placeholder">
                    📈 Analytics visualization would be implemented here
                    <br><small>In a full implementation, this would show charts using Chart.js or similar</small>
                </div>
            </div>
        `;
    }

    // Utility functions
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    hapticFeedback(duration = 50) {
        if (navigator.vibrate) {
            navigator.vibrate(duration);
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
}

// Global functions for backward compatibility
function navigateTo(page) {
    app.navigateTo(page);
}

function addProspect() {
    app.addProspect();
}

function clearForm() {
    app.clearForm();
}

function deleteProspect(id) {
    app.deleteProspect(id);
}

function openStatusModal(id) {
    app.openStatusModal(id);
}

function closeModal() {
    app.closeModal();
}

function updateStatus() {
    app.updateStatus();
}

function copyTemplate(type) {
    app.copyTemplate(type);
}

function previewTemplate(type) {
    app.previewTemplate(type);
}

function closeTemplateModal() {
    app.closeTemplateModal();
}

function copyCurrentTemplate() {
    app.copyCurrentTemplate();
}

// Initialize the app
let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new ShootTrackerPro();
});

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
