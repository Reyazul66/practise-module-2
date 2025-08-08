
const searchMeal = () => {
    const input = document.getElementById("search-input").value.trim();
    const container = document.getElementById("meal-container");
    const message = document.getElementById("message");

    container.innerHTML = "";
    message.innerText = "";

    if (input === "") {
        message.innerText = "Please enter a meal name to search.";
        return;
    }

    
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`)
        .then(res => {
            if (!res.ok) {
                throw new Error('Network response was not ok');
            }
            return res.json();
        })
        .then(data => {
            if (data.meals) {
                displayMeals(data.meals);
            } else {
                message.innerText = "Sorry, no meals found. Please try another name.";
            }
        })
        .catch(error => {
            console.error('Fetch error:', error);
            message.innerText = "Something went wrong. Please try again later.";
        });
};

const displayMeals = (meals) => {
    const container = document.getElementById("meal-container");

    meals.forEach(meal => {
        const div = document.createElement("div");
        div.classList.add("meal-card");
        div.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
            <h4>${meal.strMeal}</h4>
        `;
        div.onclick = () => loadMealDetails(meal.idMeal);
        container.appendChild(div);
    });
};


const loadMealDetails = (mealId) => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
        .then(res => res.json())
        .then(data => {
            if (data.meals && data.meals.length > 0) {
                showModal(data.meals[0]);
            }
        })
        .catch(error => {
            console.error('Fetch error:', error);
            document.getElementById("message").innerText = "Could not load meal details.";
        });
};


const showModal = (meal) => {
    const modal = document.getElementById("modal");
    const mealDetailsContainer = document.getElementById("meal-details");

    mealDetailsContainer.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width:100%; border-radius:10px;" />
        <p><strong>Category:</strong> ${meal.strCategory || 'N/A'}</p>
        <p><strong>Area:</strong> ${meal.strArea || 'N/A'}</p>
        <p><strong>Instructions:</strong> ${meal.strInstructions || 'No instructions available.'}</p>
        ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" style="display:block; margin-top:10px;">Watch on YouTube</a>` : ''}
    `;
    modal.style.display = "block";
};

const closeModal = () => {
    const modal = document.getElementById("modal");
    modal.style.display = "none";
};

window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
};