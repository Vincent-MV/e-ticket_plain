/* ==========================================
   TICKET MODAL FUNCTIONS
   ========================================== */

function openModal() {
    document.getElementById('createTicketModal').classList.add('active');
}

function closeModal() {
    document.getElementById('createTicketModal').classList.remove('active');
    document.getElementById('createTicketForm').reset();
}

document.getElementById('createTicketModal').addEventListener('click', function(e) {
    if (e.target === this) { closeModal(); }
});

function submitTicket() {
    const form = document.getElementById('createTicketForm');
    const description = form.description.value;
    const category = form.category.value;
    const priority = form.priority.value;
    
    if (!description || !category || !priority) {
        alert('Please fill in all required fields.');
        return;
    }
    
    const ticketId = 'TKT-' + Math.floor(Math.random() * 9000 + 1000);
    const dateReported = new Date().toISOString().split('T')[0];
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
    
    const tbody = document.querySelector('tbody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><span class="ticket-id">#${ticketId}</span></td>
        <td>${description}</td>
        <td>${categoryNames[category]}</td>
        <td>${dateReported}</td>
        <td><span class="badge ${priorityBadge}">${priorityLabel}</span></td>
        <td><span class="badge badge-open">Open</span></td>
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
    updateStats();
    closeModal();
    alert('Ticket #' + ticketId + ' created successfully!');
}

/* ==========================================
   TABLE ACTION FUNCTIONS
   ========================================== */

function viewTicket(ticketId) {
    alert('Viewing ticket: ' + ticketId);
}

function editTicket(ticketId) {
    const newDescription = prompt('Edit description for ticket ' + ticketId + ':');
    if (newDescription !== null && newDescription !== '') {
        alert('Ticket ' + ticketId + ' updated!');
    }
}

function deleteTicket(button) {
    if (confirm('Are you sure you want to delete this ticket?')) {
        button.closest('tr').remove();
        updateStats();
        alert('Ticket deleted.');
    }
}

/* ==========================================
   STATS UPDATE
   ========================================== */

function updateStats() {
    const rows = document.querySelectorAll('tbody tr');
    let total = rows.length;
    let pending = 0;
    let resolved = 0;
    let highPriority = 0;
    
    rows.forEach(row => {
        const statusCell = row.querySelector('td:nth-child(6)');
        const priorityCell = row.querySelector('td:nth-child(5)');
        if (!statusCell || !priorityCell) return;
        
        const status = statusCell.textContent.trim();
        const priority = priorityCell.textContent.trim();
        
        if (status === 'Pending' || status === 'Open') pending++;
        if (status === 'Resolved' || status === 'Closed') resolved++;
        if (priority === 'High') highPriority++;
    });
    
    const statCards = document.querySelectorAll('.stat-card h3');
    if (statCards.length >= 4) {
        statCards[0].textContent = total;
        statCards[1].textContent = pending;
        statCards[2].textContent = resolved;
        statCards[3].textContent = highPriority;
    }
}

/* ==========================================
   SEARCH FUNCTION
   ========================================== */

function setupSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (!searchInput) return;
    
    searchInput.addEventListener('keyup', function(e) {
        const term = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const ticketId = row.querySelector('.ticket-id');
            const ticketText = ticketId ? ticketId.textContent.toLowerCase() : '';
            const desc = row.querySelector('td:nth-child(2)');
            const descText = desc ? desc.textContent.toLowerCase() : '';
            
            row.style.display = (ticketText.includes(term) || descText.includes(term)) ? '' : 'none';
        });
    });
}

/* ==========================================
   LOGIN FUNCTIONS
   ========================================== */

function togglePassword() {
    const input = document.getElementById('passwordInput');
    const icon = document.getElementById('eyeIcon');
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
    }
}

function handleLogin(event) {
    event.preventDefault();
    const form = document.getElementById('loginForm');
    const username = form.username.value;
    const userType = form.user_type.value;
    
    if (!username || !userType) {
        alert('Please fill in all required fields.');
        return;
    }
    
    alert('Login successful! Welcome, ' + username);
    window.location.href = 'dashboard.html';
}

/* ==========================================
   SIGN UP FUNCTIONS
   ========================================== */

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

/* ==========================================
   ADMIN FUNCTIONS
   ========================================== */

function updateStatus(selectElement, ticketId) {
    const row = selectElement.closest('tr');
    row.setAttribute('data-status', selectElement.value.toLowerCase());
    updateStats();
    updateTabCounts();
    alert('Ticket ' + ticketId + ' status: ' + selectElement.value);
}

function updatePriority(selectElement, ticketId) {
    const row = selectElement.closest('tr');
    row.setAttribute('data-priority', selectElement.value.toLowerCase());
    updateStats();
    alert('Ticket ' + ticketId + ' priority: ' + selectElement.value);
}

function openAssignModal(ticketId) {
    document.getElementById('assignTicketId').textContent = ticketId;
    document.getElementById('assignModal').classList.add('active');
}

function closeAssignModal() {
    document.getElementById('assignModal').classList.remove('active');
}

let currentAssignTicketId = '';

function assignTech(techId, techName) {
    const rows = document.querySelectorAll('#ticket-table-body tr');
    rows.forEach(row => {
        const ticketCell = row.querySelector('.ticket-id');
        if (ticketCell && ticketCell.textContent === currentAssignTicketId) {
            row.setAttribute('data-tech', techId);
            const techCell = row.querySelector('.tech-badge');
            if (techCell) {
                const initials = techName.split(' ').map(n => n[0]).join('');
                techCell.innerHTML = '<span class="tech-avatar">' + initials + '</span> ' + techName;
                techCell.style.color = 'var(--text-light)';
            }
        }
    });
    closeAssignModal();
    alert('Ticket ' + currentAssignTicketId + ' assigned to ' + techName);
    currentAssignTicketId = '';
}

function unassignTech() {
    const rows = document.querySelectorAll('#ticket-table-body tr');
    rows.forEach(row => {
        const ticketCell = row.querySelector('.ticket-id');
        if (ticketCell && ticketCell.textContent === currentAssignTicketId) {
            row.setAttribute('data-tech', 'unassigned');
            const techCell = row.querySelector('.tech-badge');
            if (techCell) {
                techCell.innerHTML = '<i class="fa-solid fa-user-plus"></i> Assign';
                techCell.style.color = 'var(--text-dim)';
            }
        }
    });
    closeAssignModal();
    alert('Ticket ' + currentAssignTicketId + ' unassigned');
    currentAssignTicketId = '';
}

function switchTab(status, tabElement) {
    document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
    tabElement.classList.add('active');
    
    const rows = document.querySelectorAll('#ticket-table-body tr');
    rows.forEach(row => {
        const rowStatus = row.getAttribute('data-status');
        row.style.display = (status === 'all' || rowStatus === status) ? '' : 'none';
    });
}

function filterTable() {
    const category = document.getElementById('filter-category').value;
    const priority = document.getElementById('filter-priority').value;
    const tech = document.getElementById('filter-tech').value;
    
    const rows = document.querySelectorAll('#ticket-table-body tr');
    rows.forEach(row => {
        const rowCategory = row.getAttribute('data-category');
        const rowPriority = row.getAttribute('data-priority');
        const rowTech = row.getAttribute('data-tech');
        
        let show = true;
        if (category && rowCategory !== category) show = false;
        if (priority && rowPriority !== priority.toLowerCase()) show = false;
        if (tech && rowTech !== tech) show = false;
        
        row.style.display = show ? '' : 'none';
    });
}

function searchTable(value) {
    const term = value.toLowerCase();
    const rows = document.querySelectorAll('#ticket-table-body tr');
    
    rows.forEach(row => {
        const ticketId = row.querySelector('.ticket-id').textContent.toLowerCase();
        const description = row.querySelector('td:nth-child(2)').textContent.toLowerCase();
        const category = row.querySelector('td:nth-child(3)').textContent.toLowerCase();
        
        row.style.display = (ticketId.includes(term) || description.includes(term) || category.includes(term)) ? '' : 'none';
    });
}

function updateTabCounts() {
    const rows = document.querySelectorAll('#ticket-table-body tr');
    let open = 0, pending = 0, resolved = 0, closed = 0;
    
    rows.forEach(row => {
        const status = row.getAttribute('data-status');
        if (status === 'open') open++;
        if (status === 'pending') pending++;
        if (status === 'resolved') resolved++;
        if (status === 'closed') closed++;
    });
    
    if (document.getElementById('count-open')) document.getElementById('count-open').textContent = open;
    if (document.getElementById('count-pending')) document.getElementById('count-pending').textContent = pending;
    if (document.getElementById('count-resolved')) document.getElementById('count-resolved').textContent = resolved;
    if (document.getElementById('count-closed')) document.getElementById('count-closed').textContent = closed;
}

function refreshTable() {
    const rows = document.querySelectorAll('#ticket-table-body tr');
    rows.forEach(row => row.style.display = '');
    updateStats();
    updateTabCounts();
    alert('Table refreshed!');
}

/* ==========================================
   INITIALIZATION
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
    setupSearch();
    
    const studentFields = document.getElementById('studentFields');
    if (studentFields) {
        studentFields.classList.remove('active');
        document.getElementById('facultyFields').classList.remove('active');
    }
    
    // Close modal when clicking outside
    const assignModal = document.getElementById('assignModal');
    if (assignModal) {
        assignModal.addEventListener('click', function(e) {
            if (e.target === this) closeAssignModal();
        });
    }
});