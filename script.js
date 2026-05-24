// ==========================================
// TICKET MODAL FUNCTIONS
// ==========================================

// Function to open modal
function openModal() {
    document.getElementById('createTicketModal').classList.add('active');
}

// Function to close modal
function closeModal() {
    document.getElementById('createTicketModal').classList.remove('active');
    document.getElementById('createTicketForm').reset();
}

// Close modal when clicking outside
document.getElementById('createTicketModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Function to submit ticket
// Function to submit ticket
function submitTicket() {
    const form = document.getElementById('createTicketForm');
    
    // Get form values
    const description = form.description.value;
    const category = form.category.value;
    const priority = form.priority.value;
    const room = form.room.value;
    const buildingId = form.building_id.value;
    const campusId = form.campus_id.value;
    const deviceType = form.device_type.value;
    const deviceOwn = form.device_own.value;
    const brand = form.brand.value;
    const model = form.model.value;
    
    // Validate required fields
    if (!description || !category || !priority || !deviceType) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Generate Auto-filled values (simulating backend)
    const ticketId = 'TKT-' + generateId();
    const deviceId = 'DEV-' + generateId();
    const customerId = 'CUS-001';
    const dateReported = new Date().toISOString().split('T')[0];
    const ticketStatus = 'Open';
    
    // Map values
    const priorityBadge = 'badge-' + priority;
    const priorityLabel = priority.charAt(0).toUpperCase() + priority.slice(1);
    
    const categoryNames = {
        'technical': 'Technical Issue',
        'academic': 'Academic',
        'administrative': 'Administrative',
        'library': 'Library',
        'facilities': 'Facilities',
        'device': 'Device Related',
        'other': 'Other'
    };
    
    // Create new table row (matching column order)
    const tbody = document.querySelector('tbody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><span class="ticket-id">#${ticketId}</span></td>
        <td>${description}</td>
        <td>${categoryNames[category]}</td>
        <td>${dateReported}</td>
        <td><span class="badge ${priorityBadge}">${priorityLabel}</span></td>
        <td><span class="badge badge-open">${ticketStatus}</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn-action btn-view" title="View" onclick="viewTicket('${ticketId}')">
                    <i class="fa-solid fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" title="Edit" onclick="editTicket('${ticketId}')">
                    <i class="fa-solid fa-pencil"></i>
                </button>
                <button class="btn-action btn-delete" title="Delete" onclick="deleteTicket(this)">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    
    tbody.appendChild(newRow);
    
    // Update stats
    updateStats();
    
    // Close modal and show success
    closeModal();
    alert('Ticket ' + ticketId + ' has been created successfully!');
}
// Generate random ID
function generateId() {
    return Math.floor(Math.random() * 9000) + 1000;
}

// ==========================================
// TABLE ACTION FUNCTIONS
// ==========================================

// View ticket function
function viewTicket(ticketId) {
    alert('Viewing ticket: ' + ticketId);
}

// Edit ticket function
function editTicket(ticketId) {
    const newDescription = prompt('Edit description for ticket ' + ticketId + ':');
    if (newDescription !== null && newDescription !== '') {
        alert('Ticket ' + ticketId + ' has been updated!');
    }
}

// Delete ticket function
function deleteTicket(button) {
    if (confirm('Are you sure you want to delete this ticket?')) {
        const row = button.closest('tr');
        row.remove();
        updateStats();
        alert('Ticket has been deleted.');
    }
}

// ==========================================
// STATS UPDATE FUNCTION
// ==========================================
function updateStats() {
    const rows = document.querySelectorAll('tbody tr');
    let total = rows.length;
    let pending = 0;
    let resolved = 0;
    let highPriority = 0;
    
    rows.forEach(row => {
        // Column 6 is Status
        const statusCell = row.querySelector('td:nth-child(6)');
        // Column 5 is Priority
        const priorityCell = row.querySelector('td:nth-child(5)');
        
        if (!statusCell || !priorityCell) return;
        
        const status = statusCell.textContent.trim();
        const priority = priorityCell.textContent.trim();
        
        if (status === 'Pending' || status === 'Open') {
            pending++;
        }
        if (status === 'Resolved' || status === 'Closed') {
            resolved++;
        }
        if (priority === 'High') {
            highPriority++;
        }
    });
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card h3');
    if (statCards.length >= 4) {
        statCards[0].textContent = total;
        statCards[1].textContent = pending;
        statCards[2].textContent = resolved;
        statCards[3].textContent = highPriority;
    }
}

// ==========================================
// SEARCH FUNCTION
// ==========================================
function setupSearch() {
    const searchInput = document.querySelector('.search-box input');
    const tableRows = document.querySelectorAll('tbody tr');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('keyup', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        tableRows.forEach(row => {
            // Column 1 - Ticket ID
            const ticketIdCell = row.querySelector('td:nth-child(1) .ticket-id');
            const ticketIdText = ticketIdCell ? ticketIdCell.textContent.toLowerCase() : '';
            
            // Column 2 - Description
            const descriptionCell = row.querySelector('td:nth-child(2)');
            const descriptionText = descriptionCell ? descriptionCell.textContent.toLowerCase() : '';
            
            // Column 3 - Category
            const categoryCell = row.querySelector('td:nth-child(3)');
            const categoryText = categoryCell ? categoryCell.textContent.toLowerCase() : '';
            
            if (ticketIdText.includes(searchTerm) || 
                descriptionText.includes(searchTerm) || 
                categoryText.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}
// ==========================================
// SIGN UP PAGE FUNCTIONS
// ==========================================

function toggleFields(type) {
    const studentFields = document.getElementById('studentFields');
    const facultyFields = document.getElementById('facultyFields');
    
    if (!studentFields || !facultyFields) return;
    
    const studentInputs = studentFields.querySelectorAll('input, select');
    const facultyInputs = facultyFields.querySelectorAll('input, select');
    
    if (type === 'student') {
        studentFields.classList.add('active');
        facultyFields.classList.remove('active');
        
        studentInputs.forEach(input => input.setAttribute('required', 'true'));
        facultyInputs.forEach(input => input.removeAttribute('required'));
    } else if (type === 'faculty') {
        facultyFields.classList.add('active');
        studentFields.classList.remove('active');
        
        facultyInputs.forEach(input => input.setAttribute('required', 'true'));
        studentInputs.forEach(input => input.removeAttribute('required'));
    }
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize search if on dashboard
    setupSearch();
    
    // Initialize sign up conditional fields if on signup page
    const studentFields = document.getElementById('studentFields');
    if (studentFields) {
        studentFields.classList.remove('active');
        document.getElementById('facultyFields').classList.remove('active');
    }
});