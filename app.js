const btn = document.getElementById('search-button');
const input = document.getElementById('search-input');
const mealContainer = document.getElementById('meal-container');

btn.addEventListener('click', Meals);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        Meals();
    }
});

async function Meals() {
    const country = input.value.trim();
    if (!country) {
        alert('Please enter a country name.');
        return;
    }

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`);
        const data = await response.json();

        mealContainer.innerHTML = '';

        if (data.meals && data.meals.length > 0)
            card(data.meals);
        else
            mealContainer.innerHTML = '<p class="text-center text-gray-600 text-lg">No meals found. Try another search term.</p>';
    } catch (error) {
        console.error('Error fetching meals:', error);
        mealContainer.innerHTML = '<p class="text-center text-red-500 text-lg">Error fetching meals. Please try again.</p>';
    }
}

function card(meals) {
    for(let i = 0; i < meals.length; i++) {
        const meal = meals[i];
        const mealCard = document.createElement('div');
        mealCard.className = 'bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl';
        mealCard.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-full h-52 object-cover">
            <h3 class="text-xl font-semibold text-red-600 p-4 text-center">${meal.strMeal}</h3>
        `;
        mealContainer.appendChild(mealCard);
    }
}