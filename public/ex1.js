// Select the form and table
const form = document.querySelector('form');
const table = document.getElementById('formDataTable');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form from submitting

    // Clear previous table rows except header
    table.innerHTML = `
        <tr>
            <th>Field</th>
            <th>Value</th>
        </tr>
    `;

    const formData = new FormData(form);

    // Loop through each key/value pair in the form
    for (let [key, value] of formData.entries()) {
        const row = table.insertRow();
        row.insertCell(0).textContent = key;

        // Handle checkboxes that might be unchecked
        if (form.elements[key].type === 'checkbox') {
            row.insertCell(1).textContent = form.elements[key].checked ? 'Yes' : 'No';
        } else {
            row.insertCell(1).textContent = value;
        }
    }
});
