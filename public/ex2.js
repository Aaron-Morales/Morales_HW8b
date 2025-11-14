travelForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const countryNames = document.querySelectorAll('.countryName');
    const countryYears = document.querySelectorAll('.countryYear');

    const countries = [];
    countryNames.forEach((nameInput, index) => {
        countries.push({
            name: nameInput.value,
            year: Number(countryYears[index].value)
        });
    });

    const data = {
        traveler: `${name}`,
        countries: countries
    };

    const travelForm = document.getElementById('travelForm');
    const countriesContainer = document.getElementById('countriesContainer');
    const addCountryBtn = document.getElementById('addCountry');

    // ✅ Add new country input group dynamically
    addCountryBtn.addEventListener('click', () => {
        const countryGroup = document.createElement('div');
        countryGroup.classList.add('countryGroup');

        countryGroup.innerHTML = `
    <input type="text" class="countryName" placeholder="Country name" required>
    <input type="number" class="countryYear" placeholder="Year visited" required>
    <button type="button" class="removeCountry">❌</button>
  `;

        countriesContainer.appendChild(countryGroup);

        // Allow removal of this country group
        const removeBtn = countryGroup.querySelector('.removeCountry');
        removeBtn.addEventListener('click', () => {
            countryGroup.remove();
        });

        // Make sure the first "remove" button is visible only when there are >1 groups
        updateRemoveButtons();
    });

    // Show/hide remove buttons depending on how many groups exist
    function updateRemoveButtons() {
        const allRemoveBtns = document.querySelectorAll('.removeCountry');
        allRemoveBtns.forEach(btn => {
            btn.style.display = allRemoveBtns.length > 1 ? 'inline-block' : 'none';
        });
    }

    // ✅ Handle form submission
    travelForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const countryNames = document.querySelectorAll('.countryName');
        const countryYears = document.querySelectorAll('.countryYear');

        const countries = [];
        countryNames.forEach((nameInput, index) => {
            countries.push({
                name: nameInput.value,
                year: Number(countryYears[index].value)
            });
        });

        const data = { traveler: name, countries };

        try {
            const response = await fetch('https://thejsway-server.herokuapp.com/api/countries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const text = await response.text();
            try {
                const result = JSON.parse(text);
                console.log('Server response:', result);
            } catch {
                console.log('Server returned non-JSON response:', text);
            }

        } catch (error) {
            console.error('Error sending data:', error);
        }   

    });
});
