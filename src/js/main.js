let navList = document.querySelectorAll(".nav-link");

let mealsSec = document.getElementById("meals-wrapper");
let productsSec = document.getElementById("products-section");
let foodlogSec = document.getElementById("foodlog-section");

let sections = [mealsSec, productsSec, foodlogSec];

let headerTitle = document.querySelector("#header h1");
let headerSubtitle = document.querySelector("#header p");

for (let i = 0; i < navList.length; i++) {
  navList[i].addEventListener("click", function (e) {
    e.preventDefault();
    // tabName
    let tabName = this.innerText.toLowerCase().replace(" ", "");
    history.pushState({ tab: tabName }, "", `#${tabName}`);

    navList.forEach((link) => {
      link.classList.remove("bg-emerald-50", "text-emerald-700");
      link.classList.add("text-gray-600");
    });

    this.classList.add("bg-emerald-50", "text-emerald-700");
    document.getElementById("meal-details").classList.add("hidden");

    sections.forEach((sec) => sec.classList.add("hidden"));
    sections[i].classList.remove("hidden");

    if (i === 0) {
      headerTitle.innerText = "Meals & Recipes";
      headerSubtitle.innerText =
        "Discover delicious and nutritious recipes tailored for you";
    } else if (i === 1) {
      headerTitle.innerText = "Product Scanner";
      headerSubtitle.innerText =
        "Scan or search for products to see nutrition facts";
    } else if (i === 2) {
      headerTitle.innerText = "Food Log";
      headerSubtitle.innerText =
        "Track your daily meals and nutritional intake";
    }
  });
}

// ******************getAllCategories******************
let allCategoriesList = [];

async function getAllCategories() {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/categories`
    );
    let data = await response.json();

    allCategoriesList = data.results;

    renderCategories();
  } catch (error) {
    console.error(error);
  }
}

// ******************renderCategories******************
function renderCategories() {
  let container = document.getElementById("categories-grid");

  let cartoona = "";
  for (let i = 0; i < 12; i++) {
    const item = allCategoriesList[i];
    cartoona += `
      <div class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group">
        <div class="flex items-center gap-2.5">
          <div class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center overflow-hidden">
          </div>
          <div>
            <h3 class="text-sm font-bold text-gray-900">${item.name}</h3>
          </div>
        </div>
      </div>
    `;
  }
  container.innerHTML = cartoona;
}

getAllCategories();
// ==========================================================================

let btns = document.querySelectorAll("#search-filters-section button");

let btnRecip = document.querySelectorAll("#categories-grid .category-card");

for (let i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function (e) {
    btns.forEach((btn) => {
      btn.classList.remove("bg-emerald-600", "text-white");
      btn.classList.add("bg-gray-100", "text-gray-700");
    });

    this.classList.remove("bg-gray-100", "text-gray-700");
    this.classList.add("bg-emerald-600", "text-white");

    let areaName = e.target.innerText.trim();

    if (areaName === "All Recipes") {
      getAllRecipes();
    } else {
      getAllarea(areaName);
    }
  });
}

// ================Showing All Recipes================================

let categoriesContainer = document.getElementById("categories-grid");

if (categoriesContainer) {
  categoriesContainer.addEventListener("click", function (e) {
    let clickedCard = e.target.closest(".category-card");

    if (clickedCard) {
      let categoryName = clickedCard.querySelector("h3").innerText;
      getAllCategorys(categoryName);
    }
  });
}

// **************************getAllRecipes(All)**************************
let AllRecipes = [];
async function getAllRecipes() {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25`
  );
  let data = await response.json();
  AllRecipes = data.results;

  dspliyAllRecipes();
}
// =========================function getAllCategorys(category)======================
async function getAllCategorys(category) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?category=${category}&page=1&limit=25`
  );
  let data = await response.json();
  AllRecipes = data.results;

  dspliyAllRecipes();
}

async function getAllarea(area) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`
  );
  let data = await response.json();
  AllRecipes = data.results;

  dspliyAllRecipes();
}
getAllRecipes();
// ==========================function getAllarea(area)==============================
// **************************getAllRecipes(All)**************************
// ***********************Start searchRecipes***********************
async function searchRecipes(word) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/search?q=${word}&page=1&limit=25`
  );
  let data = await response.json();
  AllRecipes = data.results;

  dspliyAllRecipes();
}

let searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {
  searchRecipes(searchInput.value);
});
// ***********************End searchRecipes***********************
// ***********************Start dspliyAllRecipes***********************
let recipesGrid = document.getElementById("recipes-grid");
let recipesCount = document.getElementById("#recipes-count");
function dspliyAllRecipes() {
  let box = ``;
  for (let i = 0; i < AllRecipes.length; i++) {
    box += `
            <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${AllRecipes[i].id}">
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src=${AllRecipes[i].thumbnail}
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy" />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                    ${AllRecipes[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                    
                    ${AllRecipes[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                  
                  ${AllRecipes[i].name}
                  
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${AllRecipes[i].instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${AllRecipes[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${AllRecipes[i].area}
                  </span>
                </div>
              </div>
            </div>
    `;
  }
  recipesGrid.innerHTML = box;

  let allCards = document.querySelectorAll(".recipe-card");
  allCards.forEach((card) => {
    card.addEventListener("click", function () {
      let mealId = this.getAttribute("data-meal-id");
      getMealDetails(mealId);
    });
  });
}
// ***********************End dspliyAllRecipes***********************
// ***********************getMealDetails***********************
let MealDetails;
async function getMealDetails(id) {
  console.log(id);

  try {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/${id}`
    );

    let data = await response.json();

    MealDetails = data.result;

    displayMealDetails(MealDetails);
  } catch (error) {
    console.error("خطأ:", error);
  }
} // 52795
// ***********************End getMealDetails***********************
// ***********************Start displayMealDetails***********************

let mealDetails = document.getElementById("meal-details");

function displayMealDetails(Details) {
  let searchSection = document.getElementById("search-filters-section");
  let categoriesSection = document.getElementById("meal-categories-section");
  let allRecipesSection = document.getElementById("all-recipes-section");
  let mealDetailsSection = document.getElementById("meal-details");

  let headerTitle = document.querySelector("#header h1");
  let headerSubtitle = document.querySelector("#header p");

  let ingredientsHTML = "";

  for (let i = 0; i < Details.ingredients.length; i++) {
    let item = Details.ingredients[i];

    ingredientsHTML += `
      <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
        <input 
          type="checkbox" 
          class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" 
        />
        <span class="text-gray-700">
          <span class="font-medium text-gray-900">${item.measure}</span> 
          ${item.ingredient}
        </span>
      </div>`;
  }

  let instructionsHTML = "";
  for (let j = 0; j < Details.instructions.length; j++) {
    let step = Details.instructions[j];
    instructionsHTML += `
      <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
        <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
          ${j + 1}
        </div>
        <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
      </div>`;
  }

  // تحويل الرابط من watch?v= إلى embed/
  let videoId = Details.youtube.split("v=")[1];
  let embedUrl = `https://www.youtube.com/embed/${videoId}`;

  headerTitle.textContent = "Recipe Details";
  headerSubtitle.textContent =
    "View full recipe information and nutrition facts";

  searchSection.classList.add("hidden");
  categoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  mealDetailsSection.classList.remove("hidden");

  mealDetails.innerHTML = `
  <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${Details.thumbnail}"
                alt="Teriyaki Chicken Casserole"
                class="w-full h-full object-cover" />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${Details.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${Details.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >Casserole</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${Details.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="52772">
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i class="fa-solid fa-list-check text-emerald-600"></i>
              Ingredients
              <span class="text-sm font-normal text-gray-500 ml-auto">
                ${Details.ingredients.length} items
              </span>
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${ingredientsHTML}
            </div>
          </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                  ${instructionsHTML}
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                  <iframe
                    src="${embedUrl}"
                    
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">485</p>
                    <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">42g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">52g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">8g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">4g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">12g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  `;

  // --- (خامساً: برمجة زر الرجوع لإعادة كل شيء لأصله) ---
  document.getElementById("back-to-meals-btn").onclick = () => {
    headerTitle.textContent = "Meals & Recipes";
    headerSubtitle.textContent =
      "Discover delicious and nutritious recipes tailored for you";

    searchSection.classList.remove("hidden");
    categoriesSection.classList.remove("hidden");
    allRecipesSection.classList.remove("hidden");
    mealDetailsSection.classList.add("hidden");
  };
}
// ***********************End displayMealDetails***********************
// ***********************Start Product Scanner*******************************************
let productSearchInput = document.getElementById("product-search-input");
let searchProductBtn = document.getElementById("search-product-btn");

let barcodeInput = document.getElementById("barcode-input");
let lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");

searchProductBtn.addEventListener("click", function () {
  let wordSearch = productSearchInput.value;
  if (wordSearch.trim() !== "") {
    searchScanner(wordSearch);
  }
});

lookupBarcodeBtn.addEventListener("click", function () {
  let barcodeSearch = barcodeInput.value;
  if (barcodeSearch.trim() !== "") {
    searchScannerByBarcode(barcodeSearch);
  }
});

let AllProducts = [];

async function searchScanner(prod) {
  try {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${prod}&page=1&limit=24`
    );

    if (!response.ok) throw new Error("Network response was not ok");

    let data = await response.json();

    AllProducts = data.results || [];

    displayProductScanner(AllProducts);
  } catch (error) {
    console.error(error);
  }
}

async function searchScannerByBarcode(barcod) {
  try {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcod}`
    );
    let data = await response.json();

    if (data.result) {
      AllProducts = [data.result];
    } else {
      AllProducts = [];
    }

    displayProductScanner();
    displyModuleDetails(data.result);
  } catch (error) {
    console.error(error);
    let productsGrid = document.getElementById("products-grid");
    if (productsGrid) {
      productsGrid.innerHTML = `<p class="text-center text-red-500 col-span-full">Product not found.</p>`;
    }
  }
}

// ***********************Start Display Product Scanner***********************
let productsGridSearch = document.getElementById("products-grid");
let barcode = "";
function displayProductScanner() {
  let box = ``;
  for (let i = 0; i < AllProducts.length; i++) {
    barcode = AllProducts[i].barcode;
    box += `
    <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${AllProducts[i].barcode}"data-name="${AllProducts[i].name}">
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${AllProducts[i].image}"
                    alt="${AllProducts[i].name}"
                    loading="lazy" />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    Nutri-Score ${AllProducts[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2">
                    ${AllProducts[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                    ${AllProducts[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${AllProducts[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${AllProducts[i].nutrients.calories}</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${AllProducts[i].nutrients.protein}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${AllProducts[i].nutrients.carbs}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${AllProducts[i].nutrients.fat}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${AllProducts[i].nutrients.sugar}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
    `;
  }
  productsGridSearch.innerHTML = box;
}

// ***************************

productsGridSearch.addEventListener("click", function (e) {
  let card = e.target.closest(".product-card");

  if (card) {
    let productBarcode = card.getAttribute("data-barcode");

    openModuleDetails(productBarcode);
  }
});
async function openModuleDetails(productBarcode) {
  try {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${productBarcode}`
    );

    let data = await response.json();

    if (data.result) {
      displyModuleDetails(data.result);
    }
  } catch (error) {
    console.error(error);
  }
}
let modal = document.getElementById("product-detail-modal");
function displyModuleDetails(product) {
  let modelDetlles = `
  <div
              class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div class="p-6">
                <!-- Header -->
                <div class="flex items-start gap-6 mb-6">
                  <div
                    class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img
                      src="${product.image}"
                      alt="Weetabix"
                      class="w-full h-full object-contain" />
                  </div>
                  <div class="flex-1">
                    <p class="text-sm text-emerald-600 font-semibold mb-1">
                      ${product.brand}
                    </p>
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">
                      ${product.name}
                    </h2>
                    <p class="text-sm text-gray-500 mb-3">430 g</p>

                    <div class="flex items-center gap-3">
                      <div
                        class="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                        style="background-color: #03814120">
                        <span
                          class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                          style="background-color: #038141">
                          ${product.nutritionGrade}
                        </span>
                        <div>
                          <p class="text-xs font-bold" style="color: #038141">
                            Nutri-Score
                          </p>
                          <p class="text-[10px] text-gray-600">Excellent</p>
                        </div>
                      </div>

                      <div
                        class="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                        style="background-color: #ee810020">
                        <span
                          class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                          style="background-color: #ee8100">
                          ${product.novaGroup}
                        </span>
                        <div>
                          <p class="text-xs font-bold" style="color: #ee8100">
                            NOVA
                          </p>
                          <p class="text-[10px] text-gray-600">Processed</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    class="close-product-modal text-gray-400 hover:text-gray-600">
                    <i class="text-2xl" data-fa-i2svg=""
                      ><svg
                        class="svg-inline--fa fa-xmark"
                        data-prefix="fas"
                        data-icon="xmark"
                        role="img"
                        viewBox="0 0 384 512"
                        aria-hidden="true"
                        data-fa-i2svg="">
                        <path
                          fill="currentColor"
                          d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"></path></svg
                    ></i>
                  </button>
                </div>

                <!-- Nutrition Facts -->
                <div
                  class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200">
                  <h3
                    class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i class="text-emerald-600" data-fa-i2svg=""
                      ><svg
                        class="svg-inline--fa fa-chart-pie"
                        data-prefix="fas"
                        data-icon="chart-pie"
                        role="img"
                        viewBox="0 0 576 512"
                        aria-hidden="true"
                        data-fa-i2svg="">
                        <path
                          fill="currentColor"
                          d="M512.4 240l-176 0c-17.7 0-32-14.3-32-32l0-176c0-17.7 14.4-32.2 31.9-29.9 107 14.2 191.8 99 206 206 2.3 17.5-12.2 31.9-29.9 31.9zM222.6 37.2c18.1-3.8 33.8 11 33.8 29.5l0 197.3c0 5.6 2 11 5.5 15.3L394 438.7c11.7 14.1 9.2 35.4-6.9 44.1-34.1 18.6-73.2 29.2-114.7 29.2-132.5 0-240-107.5-240-240 0-115.5 81.5-211.9 190.2-234.8zM477.8 288l64 0c18.5 0 33.3 15.7 29.5 33.8-10.2 48.4-35 91.4-69.6 124.2-12.3 11.7-31.6 9.2-42.4-3.9L374.9 340.4c-17.3-20.9-2.4-52.4 24.6-52.4l78.2 0z"></path></svg
                    ></i>
                    Nutrition Facts
                    <span class="text-sm font-normal text-gray-500"
                      >(per 100g)</span
                    >
                  </h3>

                  <div
                    class="text-center mb-4 pb-4 border-b border-emerald-200">
                    <p class="text-4xl font-bold text-gray-900">${product.nutrients.calories}</p>
                    <p class="text-sm text-gray-500">Calories</p>
                  </div>

                  <div class="grid grid-cols-4 gap-4">
                    <div class="text-center">
                      <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          class="bg-emerald-500 h-2 rounded-full"
                          style="width: 23.6%"></div>
                      </div>
                      <p class="text-lg font-bold text-emerald-600">${product.nutrients.protein}g</p>
                      <p class="text-xs text-gray-500">Protein</p>
                    </div>
                    <div class="text-center">
                      <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          class="bg-blue-500 h-2 rounded-full"
                          style="width: 68.4%"></div>
                      </div>
                      <p class="text-lg font-bold text-blue-600">${product.nutrients.carbs}g</p>
                      <p class="text-xs text-gray-500">Carbs</p>
                    </div>
                    <div class="text-center">
                      <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          class="bg-purple-500 h-2 rounded-full"
                          style="width: 3.2461538461538457%"></div>
                      </div>
                      <p class="text-lg font-bold text-purple-600">${product.nutrients.fat}g</p>
                      <p class="text-xs text-gray-500">Fat</p>
                    </div>
                    <div class="text-center">
                      <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          class="bg-orange-500 h-2 rounded-full"
                          style="width: 8.42%"></div>
                      </div>
                      <p class="text-lg font-bold text-orange-600">${product.nutrients.sugar}g</p>
                      <p class="text-xs text-gray-500">Sugar</p>
                    </div>
                  </div>

                  <div
                    class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200">
                    <div class="text-center">
                      <p class="text-sm font-semibold text-gray-900">0.5g</p>
                      <p class="text-xs text-gray-500">Saturated Fat</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm font-semibold text-gray-900">${product.nutrients.fiber}g</p>
                      <p class="text-xs text-gray-500">Fiber</p>
                    </div>
                    <div class="text-center">
                      <p class="text-sm font-semibold text-gray-900">0.26g</p>
                      <p class="text-xs text-gray-500">Salt</p>
                    </div>
                  </div>
                </div>

                <!-- Additional Info -->

                <div class="bg-gray-50 rounded-xl p-5 mb-6">
                  <h3
                    class="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i class="text-gray-600" data-fa-i2svg=""
                      ><svg
                        class="svg-inline--fa fa-list"
                        data-prefix="fas"
                        data-icon="list"
                        role="img"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        data-fa-i2svg="">
                        <path
                          fill="currentColor"
                          d="M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"></path></svg
                    ></i>
                    Ingredients
                  </h3>
                  <p class="text-sm text-gray-600 leading-relaxed">
                    Wholegrain Wheat (95%), Malted Barley Extract, Sugar, Salt,
                    Niacin, Iron, Riboflavin (B2), Thiamin (B1), Folic Acid.
                  </p>
                </div>

                <div
                  class="bg-red-50 rounded-xl p-5 mb-6 border border-red-200">
                  <h3
                    class="font-bold text-red-700 mb-2 flex items-center gap-2">
                    <i data-fa-i2svg=""
                      ><svg
                        class="svg-inline--fa fa-triangle-exclamation"
                        data-prefix="fas"
                        data-icon="triangle-exclamation"
                        role="img"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        data-fa-i2svg="">
                        <path
                          fill="currentColor"
                          d="M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z"></path></svg
                    ></i>
                    Allergens
                  </h3>
                  <p class="text-sm text-red-600">en:gluten</p>
                </div>

                <!-- Actions -->
                <div class="flex gap-3">
                  <button
                    class="add-product-to-log flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all"
                    data-barcode="5010029000016">
                    <i class="mr-2" data-fa-i2svg=""
                      ><svg
                        class="svg-inline--fa fa-plus"
                        data-prefix="fas"
                        data-icon="plus"
                        role="img"
                        viewBox="0 0 448 512"
                        aria-hidden="true"
                        data-fa-i2svg="">
                        <path
                          fill="currentColor"
                          d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i
                    >Log This Food
                  </button>
                  <button
                    class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                    Close
                  </button>
                </div>
              </div>
            </div>
  `;

  let modal = document.getElementById("product-detail-modal");
  modal.innerHTML = modelDetlles;
  modal.classList.remove("hidden");
  modal.classList.add("flex");

  let closeModuleBtn = document.querySelectorAll(".close-product-modal");
  for (let i = 0; i < closeModuleBtn.length; i++) {
    closeModuleBtn[i].addEventListener("click", function () {
      modal.classList.add("hidden");
    });
  }
}
// ******************getAllCategories******************

let productCategories = document;

let btnsProduct = document.querySelectorAll("#product-categories button");
let categoryList = [];
for (let i = 0; i < btnsProduct.length; i++) {
  btnsProduct[i].addEventListener("click", function (e) {
    console.log(e.target.innerText);
    categoryList = e.target.innerText;
    getProductsByCategory(categoryList);
  });
}

async function getProductsByCategory(category) {
  try {
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/category/${category}`
    );

    let data = await response.json();

    AllProducts = data.results || [];

    displayProductScanner(categoryList);
  } catch (error) {
    console.error(error);

    let productsGrid = document.getElementById("products-grid");
    if (productsGrid) {
      productsGrid.innerHTML = `<p class="text-center text-red-500 col-span-full">Failed to load products. Please try again.</p>`;
    }
  }
}
