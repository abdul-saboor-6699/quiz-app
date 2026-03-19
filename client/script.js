const API_BASE = "http://localhost:5000/api";

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

async function fetchData(endpoint) {
    try {
        const res = await fetch(`${API_BASE}/${endpoint}`);
        return await res.json();
    } catch (err) {
        console.error("API fetch error:", err);
        return [];
    }
}

function populateDropdown(selectId, items) {
    const select = document.getElementById(selectId);
    select.innerHTML = "";
    items.forEach(item => {
        const option = document.createElement("option");
        option.value = item.name;
        option.textContent = item.name;
        select.appendChild(option);
    });
}