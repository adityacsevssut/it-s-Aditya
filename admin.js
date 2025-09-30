document.addEventListener('DOMContentLoaded', () => {
    const userDataBody = document.getElementById('user-data-body');
    const allUserData = JSON.parse(localStorage.getItem('personalInfoUsers')) || [];

    if (userDataBody && allUserData.length > 0) {
        // Clear any existing content
        userDataBody.innerHTML = '';

        // Populate the table with data from localStorage
        allUserData.forEach(user => {
            const row = document.createElement('tr');
            // Use a class or inline style for the bottom border for consistency
            row.style.borderBottom = '1px solid var(--card-bg)';

            // Sanitize user input slightly by replacing HTML tags
            const sanitize = (str) => str ? String(str).replace(/</g, "&lt;").replace(/>/g, "&gt;") : 'N/A';

            row.innerHTML = `
                <td style="padding: 0.75rem;">${sanitize(user.firstName)}</td>
                <td style="padding: 0.75rem;">${sanitize(user.lastName)}</td>
                <td style="padding: 0.75rem;">${sanitize(user.email)}</td>
                <td style="padding: 0.75rem;">${sanitize(user.number)}</td>
                <td style="padding: 0.75rem;">${sanitize(user.profession)}</td>
            `;

            userDataBody.appendChild(row);
        });
    } else if (userDataBody) {
        // Display a message if no data is found
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 5;
        cell.textContent = 'No user data has been submitted yet.';
        cell.style.textAlign = 'center';
        cell.style.padding = '1rem';
        row.appendChild(cell);
        userDataBody.appendChild(row);
    }
});