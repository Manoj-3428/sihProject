// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

// Initialize Dashboard
function initializeDashboard() {
    setupTabNavigation();
    setupNotifications();
    setupMapInteractions();
    setupTableInteractions();
    setupTaskManagement();
    setupAnalytics();
    setupAnimations();
    setupResponsiveBehavior();
    
    // Reinitialize drag and drop after a short delay to ensure DOM is ready
    setTimeout(() => {
        setupDragAndDrop();
    }, 100);
}

// Tab Navigation
function setupTabNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');

    const tabData = {
        overview: {
            title: 'Dashboard Overview',
            subtitle: 'Welcome back! Here\'s what\'s happening today.'
        },
        map: {
            title: 'Live Issue Map',
            subtitle: 'Real-time visualization of reported issues across the city.'
        },
        issues: {
            title: 'Issue Management',
            subtitle: 'Manage and track all reported civic issues.'
        },
        tasks: {
            title: 'Task Management',
            subtitle: 'Assign and monitor task progress across departments.'
        },
        analytics: {
            title: 'Analytics Dashboard',
            subtitle: 'Data-driven insights and performance metrics.'
        },

    };

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all nav items and tab contents
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked nav item and corresponding tab
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Update page title and subtitle
            if (tabData[targetTab]) {
                pageTitle.textContent = tabData[targetTab].title;
                pageSubtitle.textContent = tabData[targetTab].subtitle;
            }
            
            // Add entrance animation
            const activeTab = document.getElementById(targetTab);
            activeTab.style.animation = 'none';
            setTimeout(() => {
                activeTab.style.animation = 'fadeIn 0.5s ease';
            }, 10);
        });
    });
}



// Notifications
function setupNotifications() {
    const notificationBell = document.querySelector('.notifications');
    const notificationBadge = document.querySelector('.notification-badge');

    notificationBell.addEventListener('click', function() {
        showToast('Notifications clicked!', 'info');
        
        // Simulate reading notifications
        setTimeout(() => {
            notificationBadge.textContent = '0';
            notificationBadge.style.display = 'none';
        }, 1000);
    });
}

// Global map variable
let map;
let markers = [];

// Initialize Google Maps
function initMap() {
    // Default center (you can change this to your city's coordinates)
    const defaultCenter = { lat: 17.3850, lng: 78.4867 }; // Hyderabad, India
    
    // Create map
    map = new google.maps.Map(document.getElementById('google-map'), {
        zoom: 13,
        center: defaultCenter,
        styles: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ]
    });

    // Add sample issue markers
    addIssueMarkers();
    
    // Setup map interactions
    setupMapInteractions();
}

// Add issue markers to the map
function addIssueMarkers() {
    const issues = [
        {
            position: { lat: 17.3850, lng: 78.4867 },
            type: 'pothole',
            title: 'Large pothole on Main Street',
            description: 'Causing traffic issues',
            priority: 'high',
            urgent: false
        },
        {
            position: { lat: 17.3950, lng: 78.4767 },
            type: 'streetlight',
            title: 'Broken street light',
            description: 'Light not working for 3 days',
            priority: 'medium',
            urgent: false
        },
        {
            position: { lat: 17.3750, lng: 78.4967 },
            type: 'water',
            title: 'Water pipeline burst',
            description: 'Emergency repair needed',
            priority: 'urgent',
            urgent: true
        },
        {
            position: { lat: 17.4050, lng: 78.4667 },
            type: 'sanitation',
            title: 'Overflowing trash bins',
            description: 'Public park area',
            priority: 'low',
            urgent: false
        },
        {
            position: { lat: 17.3650, lng: 78.5067 },
            type: 'pothole',
            title: 'Multiple potholes',
            description: 'Residential area',
            priority: 'high',
            urgent: true
        }
    ];

    issues.forEach(issue => {
        const marker = new google.maps.Marker({
            position: issue.position,
            map: map,
            title: issue.title,
            icon: getMarkerIcon(issue.type, issue.urgent),
            animation: issue.urgent ? google.maps.Animation.BOUNCE : null
        });

        // Create info window
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px; max-width: 200px;">
                    <h3 style="margin: 0 0 5px 0; color: #1e293b; font-size: 14px;">${issue.title}</h3>
                    <p style="margin: 0 0 5px 0; color: #64748b; font-size: 12px;">${issue.description}</p>
                    <span style="padding: 2px 8px; border-radius: 12px; font-size: 10px; font-weight: 500; color: white; background: ${getPriorityColor(issue.priority)};">${issue.priority.toUpperCase()}</span>
                </div>
            `
        });

        // Add click listener
        marker.addListener('click', () => {
            infoWindow.open(map, marker);
            showToast(`Clicked on ${issue.type} issue${issue.urgent ? ' (URGENT)' : ''}`, 'info');
        });

        markers.push(marker);
    });
}

// Get marker icon based on issue type and urgency
function getMarkerIcon(type, urgent) {
    const colors = {
        pothole: urgent ? '#F44336' : '#FF9800',
        road: urgent ? '#F44336' : '#FF9800',
        streetlight: urgent ? '#F44336' : '#FBC02D',
        electricity: urgent ? '#F44336' : '#FBC02D',
        water: urgent ? '#F44336' : '#2196F3',
        sanitation: urgent ? '#F44336' : '#795548',
        others: urgent ? '#F44336' : '#9E9E9E'
    };

    const icons = {
        pothole: '⚠️',
        road: '🛣️',
        streetlight: '💡',
        electricity: '⚡',
        water: '💧',
        sanitation: '🗑️',
        others: '📋'
    };

    return {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" fill="${colors[type]}" stroke="white" stroke-width="2"/>
                <text x="20" y="25" text-anchor="middle" font-size="16" fill="white">${icons[type]}</text>
            </svg>
        `)}`,
        scaledSize: new google.maps.Size(40, 40),
        anchor: new google.maps.Point(20, 20)
    };
}

// Get priority color
function getPriorityColor(priority) {
    const colors = {
        low: '#4CAF50',
        medium: '#FF9800',
        high: '#F44336',
        urgent: '#F44336'
    };
    return colors[priority] || '#9E9E9E';
}

// Map Interactions
function setupMapInteractions() {
    const filterSelect = document.querySelector('.filter-select');
    const refreshBtn = document.querySelector('.refresh-btn');

    // Filter functionality
    filterSelect.addEventListener('change', function() {
        const selectedFilter = this.value.toLowerCase();
        
        markers.forEach(marker => {
            const markerType = marker.getTitle().toLowerCase();
            if (selectedFilter === 'all issues' || markerType.includes(selectedFilter)) {
                marker.setMap(map);
            } else {
                marker.setMap(null);
            }
        });
        
        showToast(`Filtered to show: ${this.value}`, 'success');
    });

    // Refresh button
    refreshBtn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        icon.classList.add('fa-spin');
        
        // Clear existing markers
        markers.forEach(marker => marker.setMap(null));
        markers = [];
        
        // Re-add markers
        setTimeout(() => {
            addIssueMarkers();
            icon.classList.remove('fa-spin');
            showToast('Map refreshed successfully!', 'success');
        }, 1000);
    });
}

// Table Interactions
function setupTableInteractions() {
    const statusFilter = document.querySelector('.status-filter');
    const priorityFilter = document.querySelector('.priority-filter');

    // Filter functionality
    [statusFilter, priorityFilter].forEach(filter => {
        filter.addEventListener('change', function() {
            const selectedStatus = statusFilter.value;
            const selectedPriority = priorityFilter.value;
            
            const tableRows = document.querySelectorAll('.issues-table tbody tr');
            tableRows.forEach(row => {
                const status = row.querySelector('.status').textContent;
                const priority = row.querySelector('.priority').textContent;
                
                const statusMatch = selectedStatus === 'All Status' || status === selectedStatus;
                const priorityMatch = selectedPriority === 'All Priority' || priority === selectedPriority;
                
                if (statusMatch && priorityMatch) {
                    row.style.display = '';
                    row.style.animation = 'fadeIn 0.3s ease';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
}

// Enhanced Task Management with Drag and Drop
function setupTaskManagement() {
    // Initialize task counts
    updateTaskCounts();

    // Set up drag and drop for all task cards
    setupDragAndDrop();
}

// Setup drag and drop functionality
function setupDragAndDrop() {
    const taskCards = document.querySelectorAll('.task-card');
    const taskLists = document.querySelectorAll('.task-list');

    // Make sure all task cards are draggable
    taskCards.forEach(card => {
        card.draggable = true;
        
        // Drag start
        card.addEventListener('dragstart', function(e) {
            console.log('Drag started for task:', this.dataset.taskId);
            this.classList.add('dragging');
            e.dataTransfer.setData('text/plain', this.dataset.taskId);
            e.dataTransfer.effectAllowed = 'move';
        });

        // Drag end
        card.addEventListener('dragend', function() {
            console.log('Drag ended for task:', this.dataset.taskId);
            this.classList.remove('dragging');
            // Remove drag-over from all lists
            document.querySelectorAll('.task-list').forEach(list => {
                list.classList.remove('drag-over');
            });
        });

        // Click interactions (prevent when dragging)
        card.addEventListener('click', function(e) {
            if (this.classList.contains('dragging')) {
                e.preventDefault();
                return;
            }
            
            const taskColumn = this.closest('.task-column');
            const columnTitle = taskColumn.querySelector('h4').textContent;
            
            if (columnTitle.includes('To Do')) {
                showWorkerAssignmentModal(this);
            } else {
                const taskTitle = this.querySelector('h5').textContent;
                showToast(`Selected task: ${taskTitle}`, 'info');
            }
        });
    });

    // Set up drop zones for entire task lists
    taskLists.forEach(list => {
        // Make the entire list area a drop zone
        list.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.stopPropagation();
            e.dataTransfer.dropEffect = 'move';
            this.classList.add('drag-over');
        });

        list.addEventListener('dragenter', function(e) {
            e.preventDefault();
            e.stopPropagation();
            this.classList.add('drag-over');
        });

        list.addEventListener('dragleave', function(e) {
            e.preventDefault();
            e.stopPropagation();
            // Only remove drag-over if we're actually leaving the drop zone
            if (!this.contains(e.relatedTarget)) {
                this.classList.remove('drag-over');
            }
        });

        list.addEventListener('drop', function(e) {
            e.preventDefault();
            e.stopPropagation();
            this.classList.remove('drag-over');
            
            const taskId = e.dataTransfer.getData('text/plain');
            const draggedCard = document.querySelector(`[data-task-id="${taskId}"]`);
            const newStatus = this.dataset.status;
            
            console.log('Drop event:', { taskId, newStatus, draggedCard });
            
            if (draggedCard && draggedCard.closest('.task-list') !== this) {
                // Move the card to new column
                this.appendChild(draggedCard);
                
                // Update task counts
                updateTaskCounts();
                
                // Show success message
                const statusText = newStatus === 'todo' ? 'To Do' : 
                                 newStatus === 'in-progress' ? 'In Progress' : 'Completed';
                showToast(`Task moved to ${statusText}`, 'success');
                
                // Add animation
                draggedCard.style.animation = 'slideInRight 0.5s ease';
                setTimeout(() => {
                    draggedCard.style.animation = '';
                }, 500);
            }
        });
    });

    // Also make task columns drop zones as backup
    const taskColumns = document.querySelectorAll('.task-column');
    taskColumns.forEach(column => {
        column.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.stopPropagation();
            e.dataTransfer.dropEffect = 'move';
        });

        column.addEventListener('drop', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const taskId = e.dataTransfer.getData('text/plain');
            const draggedCard = document.querySelector(`[data-task-id="${taskId}"]`);
            const taskList = this.querySelector('.task-list');
            
            if (draggedCard && taskList && draggedCard.closest('.task-list') !== taskList) {
                // Move the card to this column's task list
                taskList.appendChild(draggedCard);
                
                // Update task counts
                updateTaskCounts();
                
                // Show success message
                const newStatus = taskList.dataset.status;
                const statusText = newStatus === 'todo' ? 'To Do' : 
                                 newStatus === 'in-progress' ? 'In Progress' : 'Completed';
                showToast(`Task moved to ${statusText}`, 'success');
                
                // Add animation
                draggedCard.style.animation = 'slideInRight 0.5s ease';
                setTimeout(() => {
                    draggedCard.style.animation = '';
                }, 500);
            }
        });
    });
}

// Worker Assignment Modal
function showWorkerAssignmentModal(taskCard) {
    const taskTitle = taskCard.querySelector('h5').textContent;
    
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'worker-assignment-modal';
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideInUp 0.3s ease;
    `;

    // Sample workers data
    const workers = [
        { id: 1, name: 'Govind Kumar', role: 'Road Crew', avatar: '👷', available: true },
        { id: 2, name: 'Srinu Reddy', role: 'Electrical Team', avatar: '⚡', available: true },
        { id: 3, name: 'Raju Naidu', role: 'Water Dept', avatar: '💧', available: false },
        { id: 4, name: 'Lakshmi Devi', role: 'Sanitation Crew', avatar: '🧹', available: true },
        { id: 5, name: 'Venkatesh Rao', role: 'Road Crew', avatar: '👷', available: true },
        { id: 6, name: 'Anjali Sharma', role: 'Electrical Team', avatar: '⚡', available: true }
    ];

    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h3 style="margin: 0; color: #1e293b; font-size: 1.3rem;">Assign Task</h3>
            <button class="close-modal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b;">&times;</button>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <p style="margin: 0; color: #64748b; font-size: 0.9rem;">Task:</p>
            <p style="margin: 0.25rem 0 1rem 0; color: #1e293b; font-weight: 600;">${taskTitle}</p>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <p style="margin: 0 0 1rem 0; color: #64748b; font-size: 0.9rem;">Select a worker to assign this task:</p>
            <div class="workers-list" style="max-height: 300px; overflow-y: auto;">
                ${workers.map(worker => `
                    <div class="worker-item" data-worker-id="${worker.id}" style="
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        padding: 1rem;
                        border: 2px solid ${worker.available ? '#e2e8f0' : '#f1f5f9'};
                        border-radius: 10px;
                        margin-bottom: 0.5rem;
                        cursor: ${worker.available ? 'pointer' : 'not-allowed'};
                        background: ${worker.available ? 'white' : '#f8fafc'};
                        opacity: ${worker.available ? '1' : '0.6'};
                        transition: all 0.3s ease;
                    ">
                        <div style="font-size: 2rem;">${worker.avatar}</div>
                        <div style="flex: 1;">
                            <p style="margin: 0; font-weight: 600; color: #1e293b;">${worker.name}</p>
                            <p style="margin: 0; font-size: 0.8rem; color: #64748b;">${worker.role}</p>
                        </div>
                        <div style="
                            width: 12px;
                            height: 12px;
                            border-radius: 50%;
                            background: ${worker.available ? '#10b981' : '#ef4444'};
                        "></div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="display: flex; gap: 1rem; justify-content: flex-end;">
            <button class="cancel-assignment" style="
                padding: 0.75rem 1.5rem;
                border: 1px solid #e2e8f0;
                background: white;
                color: #64748b;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
            ">Cancel</button>
        </div>
    `;

    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);

    // Add event listeners
    const closeBtn = modalOverlay.querySelector('.close-modal');
    const cancelBtn = modalOverlay.querySelector('.cancel-assignment');
    const workerItems = modalOverlay.querySelectorAll('.worker-item');

    // Close modal functions
    const closeModal = () => {
        modalOverlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modalOverlay);
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Worker selection
    workerItems.forEach(item => {
        item.addEventListener('click', function() {
            const workerId = this.getAttribute('data-worker-id');
            const worker = workers.find(w => w.id == workerId);
            
            if (!worker.available) {
                showToast('This worker is currently unavailable', 'warning');
                return;
            }

            // Add selection animation
            this.style.borderColor = '#667eea';
            this.style.background = '#eff6ff';
            this.style.transform = 'scale(1.02)';

            // Simulate assignment process
            setTimeout(() => {
                assignTaskToWorker(taskCard, worker);
                closeModal();
            }, 500);
        });

        // Hover effects for available workers
        if (workers.find(w => w.id == item.getAttribute('data-worker-id')).available) {
            item.addEventListener('mouseenter', function() {
                this.style.borderColor = '#667eea';
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            });

            item.addEventListener('mouseleave', function() {
                this.style.borderColor = '#e2e8f0';
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
        }
    });
}

// Update task counts dynamically
function updateTaskCounts() {
    const todoColumn = document.querySelector('.task-column:nth-child(1)');
    const inProgressColumn = document.querySelector('.task-column:nth-child(2)');
    const completedColumn = document.querySelector('.task-column:nth-child(3)');
    
    const todoTasks = todoColumn.querySelectorAll('.task-card').length;
    const inProgressTasks = inProgressColumn.querySelectorAll('.task-card').length;
    const completedTasks = completedColumn.querySelectorAll('.task-card').length;
    
    todoColumn.querySelector('.task-count').textContent = todoTasks;
    inProgressColumn.querySelector('.task-count').textContent = inProgressTasks;
    completedColumn.querySelector('.task-count').textContent = completedTasks;
}

// Assign task to worker and move to in progress
function assignTaskToWorker(taskCard, worker) {
    // Update task card to show assigned worker
    const taskFooter = taskCard.querySelector('.task-footer');
    const originalAssignee = taskFooter.querySelector('.task-assignee');
    
    if (originalAssignee) {
        originalAssignee.textContent = `Assigned to: ${worker.name} (${worker.role})`;
        originalAssignee.style.color = '#667eea';
        originalAssignee.style.fontWeight = '600';
    }

    // Add assignment animation
    taskCard.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        taskCard.style.animation = '';
    }, 500);

    // Move task to "In Progress" column
    const todoColumn = taskCard.closest('.task-column');
    const inProgressColumn = document.querySelector('.task-column:nth-child(2)');
    const inProgressList = inProgressColumn.querySelector('.task-list');

    // Remove from todo
    taskCard.remove();
    
    // Add to in progress
    inProgressList.appendChild(taskCard);
    
    // Update all task counts dynamically
    updateTaskCounts();

    // Add success animation
    taskCard.style.animation = 'slideInRight 0.5s ease';
    setTimeout(() => {
        taskCard.style.animation = '';
    }, 500);

    // Show success message
    showToast(`Task assigned to ${worker.name} and moved to In Progress`, 'success');
}



// Analytics
function setupAnalytics() {
    const dateRangeSelect = document.querySelector('#dateRangeSelect');
    const refreshBtn = document.querySelector('.refresh-analytics');
    const chartActionBtns = document.querySelectorAll('.chart-action-btn');
    const pieSegments = document.querySelectorAll('.pie-segment');
    const legendItems = document.querySelectorAll('.legend-item');
    const bars = document.querySelectorAll('.bar');

    // Date range change
    dateRangeSelect.addEventListener('change', function() {
        showToast(`Analytics updated for: ${this.value}`, 'info');
        
        // Simulate chart updates with loading animation
        const chartContainers = document.querySelectorAll('.chart-container');
        chartContainers.forEach(container => {
            container.style.opacity = '0.7';
            container.style.transform = 'scale(0.98)';
        });
        
        setTimeout(() => {
            chartContainers.forEach(container => {
                container.style.opacity = '1';
                container.style.transform = 'scale(1)';
                container.style.transition = 'all 0.3s ease';
            });
        }, 500);
    });

    // Refresh analytics
    refreshBtn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        icon.classList.add('fa-spin');
        
        showToast('Refreshing analytics data...', 'info');
        
        setTimeout(() => {
            icon.classList.remove('fa-spin');
            showToast('Analytics refreshed successfully!', 'success');
        }, 1500);
    });

    // Chart action buttons
    chartActionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const action = this.getAttribute('data-action');
            const chartTitle = this.closest('.chart-container').querySelector('h4').textContent;
            
            if (action === 'export') {
                showToast(`Exporting ${chartTitle} data...`, 'info');
            } else if (action === 'fullscreen') {
                showToast(`Opening ${chartTitle} in fullscreen...`, 'info');
            }
        });
    });

    // Pie chart segment interactions
    pieSegments.forEach(segment => {
        segment.addEventListener('click', function() {
            const issueType = this.getAttribute('data-type');
            const percentage = this.getAttribute('data-percentage');
            
            // Show detailed complaints modal
            showComplaintsModal(issueType, percentage);
        });
    });

    // Legend item interactions
    legendItems.forEach(item => {
        item.addEventListener('click', function() {
            const issueType = this.getAttribute('data-type');
            const percentage = this.querySelector('span').textContent.match(/\((\d+)%\)/)[1];
            
            // Highlight corresponding pie segment
            const segment = document.querySelector(`[data-type="${issueType}"]`);
            if (segment) {
                segment.style.transform = 'scale(1.1)';
                segment.style.filter = 'brightness(1.2)';
                
                setTimeout(() => {
                    segment.style.transform = '';
                    segment.style.filter = '';
                }, 1000);
            }
            
            showToast(`Showing details for ${issueType} (${percentage}%)`, 'info');
        });
    });

    // Bar chart interactions
    bars.forEach(bar => {
        bar.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            const label = this.closest('.bar-group').querySelector('.bar-label').textContent;
            
            showToast(`${label} department performance: ${value}%`, 'info');
        });
    });

    // Advanced Analytics Interactions
    setupAdvancedAnalytics();
}

// Advanced Analytics Setup
function setupAdvancedAnalytics() {
    // Response time metrics interactions
    const responseMetrics = document.querySelectorAll('.response-metric');
    responseMetrics.forEach(metric => {
        metric.addEventListener('click', function() {
            const value = this.querySelector('.metric-value').textContent;
            const label = this.querySelector('.metric-label').textContent;
            showToast(`${label}: ${value}`, 'info');
        });
    });

    // Department performance interactions
    const deptMetrics = document.querySelectorAll('.dept-metric');
    deptMetrics.forEach(dept => {
        dept.addEventListener('click', function() {
            const deptName = this.querySelector('.dept-name').textContent;
            const score = this.querySelector('.dept-score').textContent;
            const issues = this.querySelector('.dept-issues').textContent;
            const time = this.querySelector('.dept-time').textContent;
            
            showDepartmentDetailsModal(deptName, score, issues, time);
        });
    });

    // Heatmap interactions
    const heatmapCells = document.querySelectorAll('.heatmap-cell');
    console.log('Found heatmap cells:', heatmapCells.length);
    
    heatmapCells.forEach((cell, index) => {
        console.log(`Setting up heatmap cell ${index}:`, cell.dataset.location, cell.dataset.issues);
        cell.addEventListener('click', function() {
            const issues = this.dataset.issues;
            const location = this.dataset.location;
            console.log('Heatmap cell clicked:', location, issues);
            showLocationDetailsModal(location, issues);
        });
    });
}

// Department Details Modal
function showDepartmentDetailsModal(deptName, score, issues, time) {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideInUp 0.3s ease;
    `;

    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h3 style="margin: 0; color: #1e293b; font-size: 1.3rem;">${deptName} Performance</h3>
            <button class="close-modal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b;">&times;</button>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
            <div style="text-align: center; padding: 1rem; background: #f8fafc; border-radius: 10px;">
                <div style="font-size: 2rem; font-weight: 700; color: #2C6E49;">${score}</div>
                <div style="font-size: 0.9rem; color: #64748b;">Performance Score</div>
            </div>
            <div style="text-align: center; padding: 1rem; background: #f8fafc; border-radius: 10px;">
                <div style="font-size: 2rem; font-weight: 700; color: #2C6E49;">${issues}</div>
                <div style="font-size: 0.9rem; color: #64748b;">Total Issues</div>
            </div>
        </div>
        
        <div style="text-align: center; padding: 1rem; background: #f8fafc; border-radius: 10px; margin-bottom: 1.5rem;">
            <div style="font-size: 1.5rem; font-weight: 700; color: #2C6E49;">${time}</div>
            <div style="font-size: 0.9rem; color: #64748b;">Average Response Time</div>
        </div>
        
        <div style="display: flex; gap: 1rem; justify-content: flex-end;">
            <button class="close-modal" style="
                padding: 0.75rem 1.5rem;
                background: #2C6E49;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
            ">Close</button>
        </div>
    `;

    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);

    // Close modal functionality
    const closeModal = () => {
        modalOverlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modalOverlay);
        }, 300);
    };

    modalOverlay.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

// Location Details Modal
function showLocationDetailsModal(location, issues) {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 2rem;
        max-width: 400px;
        width: 90%;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideInUp 0.3s ease;
    `;

    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h3 style="margin: 0; color: #1e293b; font-size: 1.3rem;">${location} Area</h3>
            <button class="close-modal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b;">&times;</button>
        </div>
        
        <div style="text-align: center; padding: 2rem; background: #f8fafc; border-radius: 10px; margin-bottom: 1.5rem;">
            <div style="font-size: 3rem; font-weight: 700; color: #2C6E49; margin-bottom: 0.5rem;">${issues}</div>
            <div style="font-size: 1rem; color: #64748b;">Active Issues</div>
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <h4 style="margin: 0 0 1rem 0; color: #1e293b;">Recent Issues:</h4>
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                <div style="padding: 0.5rem; background: #f8fafc; border-radius: 6px; font-size: 0.9rem;">
                    Road maintenance - High priority
                </div>
                <div style="padding: 0.5rem; background: #f8fafc; border-radius: 6px; font-size: 0.9rem;">
                    Street light repair - Medium priority
                </div>
                <div style="padding: 0.5rem; background: #f8fafc; border-radius: 6px; font-size: 0.9rem;">
                    Water supply issue - Urgent
                </div>
            </div>
        </div>
        
        <div style="display: flex; gap: 1rem; justify-content: flex-end;">
            <button class="close-modal" style="
                padding: 0.75rem 1.5rem;
                background: #2C6E49;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
            ">Close</button>
        </div>
    `;

    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);

    // Close modal functionality
    const closeModal = () => {
        modalOverlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modalOverlay);
        }, 300);
    };

    modalOverlay.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

// Show complaints modal for pie chart segments
function showComplaintsModal(issueType, percentage) {
    // Sample complaints data
    const complaintsData = {
        potholes: [
            { id: 1, location: 'Main Street, Downtown', description: 'Large pothole causing traffic issues', status: 'In Progress', priority: 'High', date: '2025-01-09' },
            { id: 2, location: 'Oak Avenue, West Side', description: 'Multiple small potholes in residential area', status: 'Pending', priority: 'Medium', date: '2025-01-08' },
            { id: 3, location: 'Park Road, Central Park', description: 'Deep pothole near pedestrian crossing', status: 'Resolved', priority: 'High', date: '2025-01-07' },
            { id: 4, location: 'River Drive, East End', description: 'Pothole causing water accumulation', status: 'In Progress', priority: 'Medium', date: '2025-01-06' },
            { id: 5, location: 'Hill Street, North District', description: 'Large pothole on steep incline', status: 'Pending', priority: 'High', date: '2025-01-05' }
        ],
        streetlights: [
            { id: 6, location: 'Lamp Post #123, Downtown', description: 'Street light not working for 3 days', status: 'Resolved', priority: 'Medium', date: '2025-01-09' },
            { id: 7, location: 'Corner of 5th & Main', description: 'Flickering street light causing safety concerns', status: 'In Progress', priority: 'High', date: '2025-01-08' },
            { id: 8, location: 'Park Entrance, Central Park', description: 'Multiple lights out in park area', status: 'Pending', priority: 'Medium', date: '2025-01-07' }
        ],
        water: [
            { id: 9, location: 'Water Main, Downtown', description: 'Water supply interruption reported', status: 'Resolved', priority: 'High', date: '2025-01-09' },
            { id: 10, location: 'Residential Area, West Side', description: 'Low water pressure in apartment complex', status: 'In Progress', priority: 'Medium', date: '2025-01-08' }
        ],
        sanitation: [
            { id: 11, location: 'Garbage Collection Route A', description: 'Missed garbage collection', status: 'Resolved', priority: 'Medium', date: '2025-01-09' },
            { id: 12, location: 'Public Park, Central', description: 'Overflowing trash bins', status: 'In Progress', priority: 'Low', date: '2025-01-08' }
        ],
        traffic: [
            { id: 13, location: 'Traffic Signal, Main Intersection', description: 'Malfunctioning traffic light', status: 'Resolved', priority: 'High', date: '2025-01-09' }
        ]
    };

    const complaints = complaintsData[issueType] || [];
    const issueTypeNames = {
        potholes: 'Potholes',
        streetlights: 'Street Lights',
        water: 'Water Supply',
        sanitation: 'Sanitation',
        traffic: 'Traffic'
    };

    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'complaints-modal';
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        padding: 2rem;
        max-width: 800px;
        width: 90%;
        max-height: 80vh;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideInUp 0.3s ease;
        overflow: hidden;
        display: flex;
        flex-direction: column;
    `;

    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <div>
                <h3 style="margin: 0; color: #1e293b; font-size: 1.4rem;">${issueTypeNames[issueType]} Complaints</h3>
                <p style="margin: 0.25rem 0 0 0; color: #64748b; font-size: 0.9rem;">${percentage}% of total issues • ${complaints.length} complaints</p>
            </div>
            <button class="close-modal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b;">&times;</button>
        </div>
        
        <div class="complaints-list" style="flex: 1; overflow-y: auto; margin-bottom: 1rem;">
            ${complaints.length > 0 ? complaints.map(complaint => `
                <div class="complaint-item" style="
                    padding: 1rem;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    margin-bottom: 0.75rem;
                    background: #f8fafc;
                    transition: all 0.3s ease;
                ">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                        <h4 style="margin: 0; color: #1e293b; font-size: 1rem;">Complaint #${complaint.id}</h4>
                        <span class="status-badge ${complaint.status.toLowerCase().replace(' ', '-')}" style="
                            padding: 0.25rem 0.75rem;
                            border-radius: 20px;
                            font-size: 0.75rem;
                            font-weight: 600;
                            text-transform: uppercase;
                            ${complaint.status === 'Resolved' ? 'background: #dcfce7; color: #166534;' : 
                              complaint.status === 'In Progress' ? 'background: #fef3c7; color: #92400e;' : 
                              'background: #fee2e2; color: #991b1b;'}
                        ">${complaint.status}</span>
                    </div>
                    <p style="margin: 0 0 0.5rem 0; color: #64748b; font-size: 0.9rem;"><strong>Location:</strong> ${complaint.location}</p>
                    <p style="margin: 0 0 0.5rem 0; color: #1e293b; font-size: 0.9rem;">${complaint.description}</p>
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; color: #64748b;">
                        <span><strong>Priority:</strong> ${complaint.priority}</span>
                        <span><strong>Date:</strong> ${complaint.date}</span>
                    </div>
                </div>
            `).join('') : `
                <div style="text-align: center; padding: 2rem; color: #64748b;">
                    <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                    <p>No complaints found for this category.</p>
                </div>
            `}
        </div>
        
        <div style="display: flex; gap: 1rem; justify-content: flex-end; border-top: 1px solid #e2e8f0; padding-top: 1rem;">
            <button class="export-complaints" style="
                padding: 0.75rem 1.5rem;
                border: 1px solid #e2e8f0;
                background: white;
                color: #64748b;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
            ">Export Data</button>
            <button class="close-modal" style="
                padding: 0.75rem 1.5rem;
                background: #667eea;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
            ">Close</button>
        </div>
    `;

    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);

    // Add event listeners
    const closeBtns = modalOverlay.querySelectorAll('.close-modal');
    const exportBtn = modalOverlay.querySelector('.export-complaints');
    const complaintItems = modalOverlay.querySelectorAll('.complaint-item');

    // Close modal functions
    const closeModal = () => {
        modalOverlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modalOverlay);
        }, 300);
    };

    closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Export functionality
    exportBtn.addEventListener('click', function() {
        showToast(`Exporting ${issueTypeNames[issueType]} complaints data...`, 'info');
        setTimeout(() => {
            showToast('Data exported successfully!', 'success');
        }, 1000);
    });

    // Complaint item interactions
    complaintItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(1.02)';
            this.style.borderColor = '#667eea';
            setTimeout(() => {
                this.style.transform = '';
                this.style.borderColor = '#e2e8f0';
            }, 200);
        });
    });
}

// Animations
function setupAnimations() {
    // Animate stats on load
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        animateNumber(stat, 0, parseInt(finalValue.replace(/,/g, '')), 2000);
    });

    // Animate activity items
    const activityItems = document.querySelectorAll('.activity-item');
    activityItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'slideInLeft 0.5s ease';
        }, index * 100);
    });


}

// Responsive Behavior
function setupResponsiveBehavior() {
    // Handle window resize
    window.addEventListener('resize', function() {
        const width = window.innerWidth;
        const sidebar = document.querySelector('.sidebar');
        const mainContent = document.querySelector('.main-content');

        if (width <= 1024) {
            sidebar.classList.add('collapsed');
            mainContent.style.marginLeft = '80px';
        } else {
            sidebar.classList.remove('collapsed');
            mainContent.style.marginLeft = '280px';
        }
    });

    // Mobile menu toggle (if needed)
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.style.display = 'none';
    
    document.querySelector('.header').appendChild(mobileMenuToggle);

    // Show/hide mobile menu toggle based on screen size
    function checkMobile() {
        if (window.innerWidth <= 768) {
            mobileMenuToggle.style.display = 'block';
        } else {
            mobileMenuToggle.style.display = 'none';
        }
    }

    window.addEventListener('resize', checkMobile);
    checkMobile();
}

// Utility Functions
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const startValue = start;
    const change = end - start;

    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(startValue + (change * progress));
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }

    requestAnimationFrame(updateNumber);
}



// Additional CSS animations
const additionalStyles = `
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }

    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }

    .mobile-menu-toggle {
        display: none;
        background: #2C6E49;
        color: white;
        border: none;
        padding: 0.5rem;
        border-radius: 8px;
        cursor: pointer;
        font-size: 1.2rem;
    }

    .sidebar.collapsed .logo span,
    .sidebar.collapsed .nav-item span,
    .sidebar.collapsed .admin-details {
        display: none;
    }

    .worker-item:hover {
        border-color: #2C6E49 !important;
        transform: translateY(-2px) !important;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1) !important;
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Export functions for potential external use
window.DashboardUtils = {
    showToast,
    animateNumber
};
