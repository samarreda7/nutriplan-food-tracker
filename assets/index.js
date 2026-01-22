const sidebar = document.getElementById("sidebar");
function handleSidebarResize() {
  if (window.innerWidth <= 1200) {
    sidebar.classList.remove("open");
    sidebar.classList.add("close");
  } else {
    sidebar.classList.remove("close");
    sidebar.classList.add("open");
  }
}

handleSidebarResize();
window.addEventListener("resize", handleSidebarResize);

const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
sidebarCloseBtn.addEventListener("click", function () {
  if (window.innerWidth <= 1200) {
    if (sidebar.classList.contains("open")) {
      sidebar.classList.remove("open");
      sidebar.classList.add("close");
    }
  }
});

document.addEventListener("click", (e) => {
  if (window.innerWidth < 1200) {
    if (
      sidebar.classList.contains("open") &&
      !sidebar.contains(e.target) &&
      !openSidebar.contains(e.target)
    ) {
      sidebar.classList.remove("open");
      sidebar.classList.add("close");
    }
  }
});

const openSidebar = document.getElementById("open-sidebar");
openSidebar.addEventListener("click", function () {
  if (window.innerWidth <= 1200) {
    if (sidebar.classList.contains("close")) {
      sidebar.classList.remove("close");
      sidebar.classList.add("open");
    }
  }
});

const headerTitle = document.getElementById("headerTitle");
const headerNote = document.getElementById("headerNote");

const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const sectionName = link.getAttribute("data-section");

    document.querySelectorAll(".section").forEach((section) => {
      section.classList.add("d-none");
      ClearNutrition();
    });

    const mealsDetails = document.getElementById("mealsDetails");
    if (mealsDetails && !mealsDetails.classList.contains("d-none")) {
      mealsDetails.classList.add("d-none");
    }

    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
      targetSection.classList.remove("d-none");
    }
    if (sectionName == "Meals&Recipes") {
      headerTitle.textContent = "Meals & Recipes";
      headerNote.textContent =
        "Discover delicious and nutritious recipes tailored for you";
    } else if (sectionName == "ProductScanner") {
      headerTitle.textContent = "Product Scanner";
      headerNote.textContent = "Search packaged foods by name or barcode";
    } else if (sectionName == "FoodLog") {
      headerTitle.textContent = "Food Log";
      headerNote.textContent = "Track your daily nutrition and food intake";
    }
    navLinks.forEach((l) => {
      l.classList.remove("active");
    });
    link.classList.add("active");
  });
});

let searchNote = ``;

let btnListSearch = document.querySelectorAll(".area-filter-btn");

btnListSearch.forEach((btn) => {
  btn.addEventListener("click", () => {
    let querySearch = btn.getAttribute("query-name");
    let url;
    searchNote = querySearch;
    url = `https://nutriplan-api.vercel.app/api/meals/filter?area=${querySearch}&limit=25`;
    if (querySearch == "Cuisine") {
      url = "https://nutriplan-api.vercel.app/api/meals/search?q=chicken";
      searchNote = ``;
    }

    fetchMeals(url);
    btnListSearch.forEach((b) => {
      b.classList.remove("active");
    });
    btn.classList.add("active");
  });
});

let categoryFilterBtn = document.querySelectorAll(".category-filter-btn");

categoryFilterBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let querySearch = btn.getAttribute("category-name");
    searchNote = querySearch;
    let url;
    url = `https://nutriplan-api.vercel.app/api/meals/filter?category=${querySearch}&limit=20`;
    fetchMeals(url);
  });
});

function fetchMeals(url) {
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      mealData = data.results || [];
      console.log(mealData);
      fillMealGrid(mealData);
    })
    .catch((err) => {
      console.error(err);
      fillMealGrid([]);
    });
}

fetchMeals("https://nutriplan-api.vercel.app/api/meals/search?q=chicken");

function fillMealGrid(mealDataList) {
  let container = ``;
  if (mealDataList && mealDataList.length > 0) {
    mealDataList.forEach((meal) => {
      container += ` <div class="col-12 col-sm-6 col-lg-3 px-2">
                <div class="card border-0 shadow-sm rounded-4 h-100" data-meal-id="${meal.id}">
                    <!-- Image Section -->
                    <div class="position-relative card-img-container overflow-hidden rounded-top-4">
                        <img src="${meal.thumbnail}"
                            class="card-img-top" alt="Flan dessert">

                        <div class="tags-overlay d-flex gap-2">
                            <span
                                class="badge bg-white text-success d-flex align-items-center gap-1 px-3 py-2 fw-semibold">
                                <svg class="tag-icon" fill="currentColor" viewBox="0 0 20 20">
                                    <circle cx="10" cy="10" r="8" />
                                </svg>
                               ${meal.category}
                            </span>
                            <span
                                class="badge bg-white text-primary d-flex align-items-center gap-1 px-3 py-2 fw-semibold">
                                <svg class="tag-icon" fill="none" stroke="currentColor" stroke-width="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10" />
                                    <path
                                        d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                </svg>
                                ${meal.area}
                            </span>
                        </div>
                    </div>

                    <!-- Card Body -->
                    <div class="p-2">
                        <h2 class="card-title h4 fw-semibold text-dark mb-3">${meal.name}</h2>
                        <p class="card-text text-secondary small lh-base mb-3">
                            ${meal.instructions}
                        </p>

                        <!-- Footer Tags -->
                        <div class="d-flex gap-3 py-2 bg-white card-footer">
                            <div class="d-flex align-items-center gap-2 text-success">
                                <i class="bi bi-cup-hot"></i>
                                <span class="small"> ${meal.category}</span>
                            </div>
                            <div class="w-100 d-flex align-items-center justify-content-between gap-2 text-primary">
                                <i class="bi bi-globe"></i>
                                <span class="small"> ${meal.area}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    `;
    });
  } else {
    container = `
      <p class="mx-auto py-5 text-dark h-100 d-flex justify-content-center align-items-center ">No recipes found. Try a different search term. </p>
      `;
  }
  const showingText = document.getElementById("showingText");
  if (mealDataList.length > 0) {
    showingText.textContent = `showing ${mealDataList.length} recipes ${searchNote}`;
  } else {
    showingText.textContent = `Showing 0 recipes for "${searchNote}" `;
  }
  const gridMales = document.getElementById("gridMales");
  gridMales.innerHTML = container;
}

function showLoading() {
  const gridMales = document.getElementById("gridMales");
  gridMales.innerHTML = `
    <div class="col-12 text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3 text-secondary">Loading recipes...</p>
    </div>
  `;

  const showingText = document.getElementById("showingText");
  showingText.textContent = "Loading...";
}

const searchInput = document.querySelector(".searchInput");

searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.trim();

  searchTimeout = setTimeout(() => {
    if (searchTerm.length > 0) {
      performSearch(searchTerm);
    } else {
      fetchMeals("https://nutriplan-api.vercel.app/api/meals/search?limit=25");
      searchNote = ``;
    }
  }, 300);

  if (searchTerm.length > 0) {
    performSearch(searchTerm);
  } else {
    fetchMeals("https://nutriplan-api.vercel.app/api/meals/search?limit=25");
    searchNote = ``;
  }
});

function performSearch(searchTerm) {
  const searchPromises = [
    fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${encodeURIComponent(
        searchTerm,
      )}`,
    )
      .then((res) => res.json())
      .then((data) => data.results || [])
      .catch(() => []),
    fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?area=${encodeURIComponent(
        searchTerm,
      )}`,
    )
      .then((res) => res.json())
      .then((data) => data.results || [])
      .catch(() => []),
    fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?ingredient=${encodeURIComponent(
        searchTerm,
      )}`,
    )
      .then((res) => res.json())
      .then((data) => data.results || [])
      .catch(() => []),
  ];
  Promise.all(searchPromises)
    .then((results) => {
      const allMeals = results.flat();

      const uniqueMeals = allMeals.filter(
        (meal, index, self) =>
          index === self.findIndex((m) => m.id === meal.id),
      );
      searchNote = `${searchTerm}`;
      fillMealGrid(uniqueMeals);
    })
    .catch((err) => {
      console.error("Search error:", err);
      fillMealGrid([]);
    });
}

const gridMales = document.getElementById("gridMales");
gridMales.addEventListener("click", function (e) {
  const card = e.target.closest(".card");

  const mealId = card.getAttribute("data-meal-id");
  console.log("Clicked meal ID:", mealId);
  fetchMealDetails(mealId);
  document.querySelectorAll("section").forEach((section) => {
    section.classList.add("d-none");
  });

  const mealsDetails = document.getElementById("mealsDetails");
  if (mealsDetails && mealsDetails.classList.contains("d-none")) {
    mealsDetails.classList.remove("d-none");
  }
});

function fetchMealDetails(mealId) {
  const url = `https://nutriplan-api.vercel.app/api/meals/${mealId}`;

  fetch(url)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch meal details");
      }
      return res.json();
    })
    .then((data) => {
      console.log("Meal Details:", data);
      showDetailsmeal(data);
    })
    .catch((err) => {
      console.error("Error fetching meal details:", err);
    });
}
const USDA_API_KEY = "kUc08ueQqYPzvqGNIioyh4bGXvGDSRy4he74aAnf";
const NUTRITION_API_URL =
  "https://nutriplan-api.vercel.app/api/nutrition/analyze";

async function analyzeRecipeNutrition(recipeData) {
  const nutritionRequest = convertToNutritionRequest(recipeData);
  console.log(JSON.stringify(nutritionRequest));
  try {
    const response = await fetch(NUTRITION_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": USDA_API_KEY,
        accept: "application/json",
      },
      body: JSON.stringify(nutritionRequest),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `API Error: ${errorData.error.message || "Unknown error"}`,
      );
    }

    const nutritionData = await response.json();
    return nutritionData;
  } catch (error) {
    console.error("Error analyzing recipe nutrition:", error);
    throw error;
  }
}

function convertToNutritionRequest(recipeData) {
  const recipe = recipeData.result;

  const ingredients = recipe.ingredients
    .map((item) => {
      let measure = item.measure.trim();
      const ingredient = item.ingredient.trim();

      if (measure.toLowerCase().includes("to taste") || measure === "") {
        return null;
      }

      measure = measure
        .replace(
          /thinly sliced|finely chopped|chopped|diced|minced|dried/gi,
          "",
        )
        .replace(/\s+/g, " ")
        .trim();

      measure = measure
        .replace(/¼|1⁄4/g, "1/4")
        .replace(/½|1⁄2/g, "1/2")
        .replace(/¾|3⁄4/g, "3/4")
        .replace(/⁄/g, "/");

      measure = measure
        .replace(/\btsp\b/gi, "teaspoon")
        .replace(/\btbsp\b/gi, "tablespoon")
        .replace(/\btbs\b/gi, "tablespoon");

      measure = measure.replace(/(\d+\.?\d*)\s*kg/gi, (match, num) => {
        return `${parseFloat(num) * 1000}g`;
      });

      if (
        measure.match(/^\d+$/) &&
        !ingredient.toLowerCase().includes("clove")
      ) {
        measure = `${measure} whole`;
      }

      return `${measure} ${ingredient}`.trim();
    })
    .filter((item) => item !== null);

  return {
    recipeName: recipe.name,
    ingredients: ingredients,
  };
}

async function showDetailsmeal(mealData) {
  const recipeCategory = document.getElementById("recipeCategory");
  const recipearea = document.getElementById("recipearea");
  const recipeName = document.getElementById("recipeName");

  const recipeImage = document.getElementById("recipeImage");
  const ingredientsCount = document.getElementById("ingredientsCount");
  const ingredientsList = document.getElementById("ingredientsList");
  const instructionsList = document.getElementById("instructionsList");
  const recipeVideo = document.getElementById("recipeVideo");

  headerTitle.textContent = "Recipe Details";
  headerNote.textContent = `View full recipe information and nutrition facts`;

  recipeCategory.textContent = mealData.result.category;
  recipearea.textContent = mealData.result.area;
  recipeName.textContent = mealData.result.name;

  console.log("meal details" + mealData);
  recipeImage.src = mealData.result.thumbnail;
  recipeImage.alt = mealData.result.name;

  ingredientsCount.textContent = `${mealData.result.ingredients.length} items`;
  ingredientsList.innerHTML = "";
  mealData.result.ingredients.forEach((ingredient) => {
    ingredientsList.innerHTML += `
      <div class="col-md-6">
        <div class="ingredient-item d-flex align-items-center gap-3 p-3 bg-light rounded-3">
          <input type="checkbox" class="form-check-input mt-0">
          <span class="text-secondary">
            <span class="fw-semibold text-dark">${ingredient.measure}</span> ${ingredient.ingredient}
          </span>
        </div>
      </div>
    `;
  });
  instructionsList.innerHTML = "";
  mealData.result.instructions.forEach((instruction, index) => {
    instructionsList.innerHTML += `
      <div class="instruction-step d-flex gap-3 p-3 rounded-3">
        <div class="step-number">${index + 1}</div>
        <p class="text-  mb-0 pt-1">${instruction}</p>
      </div>
    `;
  });

  const videoId = mealData.result.youtube.split("v=")[1];
  recipeVideo.src = `https://www.youtube.com/embed/${videoId}`;

  let currentNutritionData = null;

  try {
    let NutritionData = await analyzeRecipeNutrition(mealData);
    console.log("meal Nutrition", NutritionData);

    if (NutritionData && NutritionData.success) {
      currentNutritionData = NutritionData;

      const nutrition = NutritionData.data.perServing;

      const perservingcalories = document.getElementById("perservingcalories");
      perservingcalories.textContent = Math.round(
        NutritionData.data.totals.calories,
      );

      const caloriesElement = document.getElementById("mealcalories");
      caloriesElement.textContent = Math.round(nutrition.calories);

      const proteinElement = document.getElementById("mealprotein");
      proteinElement.textContent = nutrition.protein.toFixed(1);
      document.querySelector(".progress-bar-protein").style.width =
        `${nutrition.protein}%`;

      const carbsElement = document.getElementById("mealcarbs");
      carbsElement.textContent = nutrition.carbs.toFixed(1);
      document.querySelector(".progress-bar-carbs").style.width =
        `${nutrition.carbs}%`;

      const fatElement = document.getElementById("mealfat");
      fatElement.textContent = nutrition.fat.toFixed(1);
      document.querySelector(".progress-bar-fat").style.width =
        `${nutrition.fat}%`;

      const fiberElement = document.getElementById("mealfiber");
      fiberElement.textContent = nutrition.fiber.toFixed(1);
      document.querySelector(".progress-bar-fiber").style.width =
        `${nutrition.fiber}%`;

      const mealSuger = document.getElementById("mealSuger");
      mealSuger.textContent = NutritionData.data.totals.sugar.toFixed(1);
      document.querySelector(".progress-bar-Suger").style.width =
        `${NutritionData.data.totals.sugar}%`;
      const mealSaturatedfat = document.getElementById("mealSaturatedfat");
      mealSaturatedfat.textContent =
        NutritionData.data.totals.saturatedFat.toFixed(1);
      document.querySelector(".progress-bar-Saturated-fat").style.width =
        `${NutritionData.data.totals.saturatedFat}%`;

      const Cholesterol = document.getElementById("Cholesterol");
      Cholesterol.textContent = NutritionData.data.perServing.cholesterol;

      const Sodium = document.getElementById("Sodium");
      Sodium.textContent = NutritionData.data.perServing.sodium;

      const servingnum = document.getElementById("servingnum");
      servingnum.textContent = NutritionData.data.servings;

      const caloriesserve = document.getElementById("caloriesserve");
      caloriesserve.textContent = NutritionData.data.perServing.calories;
      document
        .getElementById("loadingaddToLogBtnMeal")
        .classList.replace("d-block", "d-none");
      document
        .getElementById("addToLogBtnMeal")
        .classList.replace("d-none", "d-block");
    }
  } catch (error) {
    console.error("Error getting nutrition data:", error);
  }

  const addToLogBtnMeal = document.getElementById("addToLogBtnMeal");
  if (addToLogBtnMeal) {
    addToLogBtnMeal.onclick = async function () {
      if (currentNutritionData && currentNutritionData.success) {
        const { value: servings } = await Swal.fire({
          title: "Log This Meal",
          html: `
          <div style="text-align: left;">
            <img src="${mealData.result.thumbnail}" 
                 style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover; float: left; margin-right: 15px;">
            <div>
              <h6 style="margin: 0; font-weight: 600;">${mealData.result.name}</h6>
              <p style="margin: 5px 0; color: #666; font-size: 14px;">
                ${currentNutritionData.data.perServing.calories} cal/serving
              </p>
            </div>
          </div>
          <div style="clear: both; margin-top: 20px;">
            <label style="display: block; text-align: left; margin-bottom: 8px; font-weight: 500;">
              Number of Servings
            </label>
            <input type="number" id="servings-input" class="swal2-input" 
                   value="1" min="0.5" step="0.5" 
                   style="width: 100%; margin: 0; padding: 10px;">
          </div>
          <div style="margin-top: 15px; padding: 15px; background: #f0fdf4; border-radius: 8px;">
            <p style="margin: 0; font-size: 13px; color: #666;">Estimated nutrition per serving:</p>
            <div style="display: flex; justify-content: space-around; margin-top: 10px;">
              <div style="text-align: center;">
                <div style="font-size: 20px; font-weight: bold; color: #10b981;">
                  ${Math.round(currentNutritionData.data.perServing.calories)}
                </div>
                <div style="font-size: 12px; color: #666;">Calories</div>
              </div>
              <div style="text-align: center;">
                <div style="font-size: 20px; font-weight: bold; color: #3b82f6;">
                  ${currentNutritionData.data.perServing.protein.toFixed(0)}g
                </div>
                <div style="font-size: 12px; color: #666;">Protein</div>
              </div>
              <div style="text-align: center;">
                <div style="font-size: 20px; font-weight: bold; color: #f59e0b;">
                  ${currentNutritionData.data.perServing.carbs.toFixed(0)}g
                </div>
                <div style="font-size: 12px; color: #666;">Carbs</div>
              </div>
              <div style="text-align: center;">
                <div style="font-size: 20px; font-weight: bold; color: #a855f7;">
                  ${currentNutritionData.data.perServing.fat.toFixed(0)}g
                </div>
                <div style="font-size: 12px; color: #666;">Fat</div>
              </div>
            </div>
          </div>
        `,
          showCancelButton: true,
          confirmButtonText:
            '<i class="fa-solid fa-clipboard-list"></i> Log Meal',
          cancelButtonText: "Cancel",
          confirmButtonColor: "rgb(59, 130, 246)",
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-outline-secondary",
          },
          preConfirm: () => {
            const servingsInput = document.getElementById("servings-input");
            const value = parseFloat(servingsInput.value);
            if (!value || value <= 0) {
              Swal.showValidationMessage(
                "Please enter a valid number of servings",
              );
              return false;
            }
            return value;
          },
        });

        if (servings) {
          const adjustedNutritionData = {
            ...currentNutritionData,
            data: {
              ...currentNutritionData.data,
              servings: servings,
              totals: {
                calories:
                  currentNutritionData.data.perServing.calories * servings,
                protein:
                  currentNutritionData.data.perServing.protein * servings,
                carbs: currentNutritionData.data.perServing.carbs * servings,
                fat: currentNutritionData.data.perServing.fat * servings,
                fiber: currentNutritionData.data.perServing.fiber * servings,
                sugar: currentNutritionData.data.perServing.sugar * servings,
                saturatedFat:
                  currentNutritionData.data.perServing.saturatedFat * servings,
                sodium: currentNutritionData.data.perServing.sodium * servings,
                cholesterol:
                  currentNutritionData.data.perServing.cholesterol * servings,
              },
            },
          };

          addMealToLog(mealData, adjustedNutritionData);
          Swal.fire({
            position: "bottom-Center",
            icon: "success",
            title: `${servings} serving${servings !== 1 ? "s" : ""} logged successfully`,
            showConfirmButton: false,
            timer: 1500,
          });

          const originalText = addToLogBtnMeal.innerHTML;
          addToLogBtnMeal.innerHTML =
            '<i class="fa-solid fa-check"></i> Logged!';
          addToLogBtnMeal.classList.remove("btn-primary");
          addToLogBtnMeal.classList.add("btn-success");
          addToLogBtnMeal.disabled = true;

          setTimeout(() => {
            addToLogBtnMeal.innerHTML = originalText;
            addToLogBtnMeal.classList.remove("btn-success");
            addToLogBtnMeal.classList.add("btn-primary");
            addToLogBtnMeal.disabled = false;
          }, 2000);
        }
      }
    };
  }
}

function ClearNutrition() {
  const caloriesElement = document.getElementById("mealcalories");
  caloriesElement.textContent = ``;

  const proteinElement = document.getElementById("mealprotein");
  proteinElement.textContent = ``;
  document.querySelector(".progress-bar-protein").style.width = `0%`;

  const carbsElement = document.getElementById("mealcarbs");
  carbsElement.textContent = ``;
  document.querySelector(".progress-bar-carbs").style.width = `0%`;

  const fatElement = document.getElementById("mealfat");
  fatElement.textContent = ``;
  document.querySelector(".progress-bar-fat").style.width = `0%`;

  const fiberElement = document.getElementById("mealfiber");
  fiberElement.textContent = ``;
  document.querySelector(".progress-bar-fiber").style.width = `0%`;

  const mealSuger = document.getElementById("mealSuger");
  mealSuger.textContent = ``;
  document.querySelector(".progress-bar-Suger").style.width = `0%`;
  const mealSaturatedfat = document.getElementById("mealSaturatedfat");
  mealSaturatedfat.textContent = ``;
  document.querySelector(".progress-bar-Saturated-fat").style.width = `0%`;

  const Cholesterol = document.getElementById("Cholesterol");
  Cholesterol.textContent = ``;

  const Sodium = document.getElementById("Sodium");
  Sodium.textContent = ``;

  const servingnum = document.getElementById("servingnum");
  servingnum.textContent = ``;

  const caloriesserve = document.getElementById("caloriesserve");
  caloriesserve.textContent = ``;
  document
    .getElementById("loadingaddToLogBtnMeal")
    .classList.replace("d-none", "d-block");
  document
    .getElementById("addToLogBtnMeal")
    .classList.replace("d-block", "d-none");
}

function addMealToLog(mealData, nutritionData) {
  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};

  const today = new Date().toISOString().split("T")[0];

  if (!foodLogData[today]) {
    foodLogData[today] = {
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      meals: [],
    };
  }

  const meal = {
    type: "recipe",
    name: mealData.result.name,
    category: mealData.result.category,
    area: mealData.result.area,
    thumbnail: mealData.result.thumbnail,
    servings: nutritionData.data.servings,
    nutrition: {
      calories: Math.round(nutritionData.data.totals.calories),
      fat: parseFloat(nutritionData.data.totals.fat.toFixed(2)),
      saturatedFat: parseFloat(
        nutritionData.data.totals.saturatedFat.toFixed(2),
      ),
      carbs: parseFloat(nutritionData.data.totals.carbs.toFixed(2)),
      sugar: parseFloat(nutritionData.data.totals.sugar.toFixed(2)),
      fiber: parseFloat(nutritionData.data.totals.fiber.toFixed(2)),
      protein: parseFloat(nutritionData.data.totals.protein.toFixed(2)),
      sodium: parseFloat(nutritionData.data.totals.sodium.toFixed(3)),
      cholesterol: parseFloat(
        (nutritionData.data.totals.cholesterol || 0).toFixed(2),
      ),
    },
    loggedAt: new Date().toISOString(),
  };

  foodLogData[today].meals.push(meal);

  foodLogData[today].totalCalories += meal.nutrition.calories;
  foodLogData[today].totalProtein += meal.nutrition.protein;
  foodLogData[today].totalCarbs += meal.nutrition.carbs;
  foodLogData[today].totalFat += meal.nutrition.fat;

  foodLogData[today].totalCalories = Math.round(
    foodLogData[today].totalCalories,
  );
  foodLogData[today].totalProtein = parseFloat(
    foodLogData[today].totalProtein.toFixed(2),
  );
  foodLogData[today].totalCarbs = parseFloat(
    foodLogData[today].totalCarbs.toFixed(2),
  );
  foodLogData[today].totalFat = parseFloat(
    foodLogData[today].totalFat.toFixed(2),
  );

  localStorage.setItem("foodLogData", JSON.stringify(foodLogData));

  updateCalendarDay(today);
  displayLoggedItems(today);
  updateNutritionTrackers(today);

  console.log("Meal logged:", foodLogData);

  return foodLogData[today];
}

let BackToRecipes = document.getElementById("BackToRecipes");
BackToRecipes.addEventListener("click", function () {
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.add("d-none");
  });

  const mealsDetails = document.getElementById("mealsDetails");
  if (mealsDetails && !mealsDetails.classList.contains("d-none")) {
    mealsDetails.classList.add("d-none");
    ClearNutrition();
  }
  let MealsRecipe = document.getElementById("Meals&Recipes");
  MealsRecipe.classList.remove("d-none");
  headerTitle.textContent = "Meals & Recipes";
  headerNote.textContent = `Discover delicious and nutritious recipes tailored for you`;
});

const productsGrid = document.getElementById("products-grid");
let ProductScannerNote = document.getElementById("ProductScannerNote");
let categorySearchName = ``;
function fillproductScanner(ProductList) {
  console.log(ProductList);
  let container = ``;
  if (ProductList.length > 0) {
    ProductScannerNote.textContent = `Found ${ProductList.length} products in  ${categorySearchName}`;
    ProductList.forEach((product) => {
      let fatNum = Math.round(product.nutrients.fat * 100) / 100;
      let carbNum = Math.round(product.nutrients.carbs * 100) / 100;
      let proteinNum = Math.round(product.nutrients.protein * 100) / 100;
      let sugerNum = Math.round(product.nutrients.sugar * 100) / 100;
      let nutritionGrade = product.nutritionGrade.toUpperCase();
      let novaGroup = product.novaGroup;
      let displaynove = ``;
      if (!product.novaGroup) {
        novaGroup = ``;
        displaynove = "d-none";
      } else {
        displaynove = "d-block";
      }
      container += `
                 <div class="col">
                    <div class="product-card card h-100 shadow-sm" data-barcode="7613034626844" product-barcode="${product.barcode}">
                        <div
                            class="product-image-wrapper position-relative bg-light d-flex align-items-center justify-content-center overflow-hidden">
                            <img class="product-image w-100 h-100"
                                src="${product.image}"
                                alt="Nutella" loading="lazy"/>

                            <!-- Nutri-Score Badge -->
                            <div class="nutri-score-badge position-absolute top-0 start-0 m-2 badge text-uppercase">
                                Nutri-Score ${nutritionGrade} 
                            </div>

                            <!-- NOVA Badge -->
                            <div class="nova-badge ${displaynove} position-absolute top-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center"
                                title="NOVA 4">
                                ${novaGroup}
                            </div>
                        </div>

                        <div class="card-body">
                            <p class="brand-name text-truncate mb-1 small fw-semibold">
                                ${product.brand}
                            </p>
                            <h3 class="product-name card-title fw-bold mb-2">
                                ${product.name}
                            </h3>

                            <div class="product-meta d-flex align-items-center gap-3 mb-3 small text-muted">
                                <span><i class="fa-solid fa-weight-scale me-1"></i>1 kg</span>
                                <span><i class="fa-solid fa-fire me-1"></i>${product.nutrients.calories} kcal/100g</span>
                            </div>

                            <!-- Mini Nutrition Grid -->
                            <div class="row row-cols-4 g-1 text-center nutrition-grid">
                                <div class="col">
                                    <div class="nutrition-item rounded p-2 nutrition-protein">
                                        <p class="nutrition-value small fw-bold mb-0 fit-content">${proteinNum} g</p>
                                        <p class="nutrition-label">Protein</p>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="nutrition-item rounded p-2 nutrition-carbs">
                                        <p class="nutrition-value small fw-bold mb-0 fit-content">${carbNum}g</p>
                                        <p class="nutrition-label">Carbs</p>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="nutrition-item rounded p-2 nutrition-fat">
                                        <p class="nutrition-value small fw-bold mb-0 fit-content">${fatNum}g</p>
                                        <p class="nutrition-label">Fat</p>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="nutrition-item rounded p-2 nutrition-sugar">
                                        <p class="nutrition-value small fw-bold mb-0 fit-content">${sugerNum}g</p>
                                        <p class="nutrition-label">Sugar</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
`;
    });
  } else {
    container = `<p class="me-auto w-100 py-5 text-dark h-100 d-flex justify-content-center align-items-center">No recipes found. Try a different search term. </p>
     `;
    ProductScannerNote.textContent = `Found ${ProductList.length} products in  ${categorySearchName}`;
  }
  productsGrid.innerHTML = container;
}

function fetchProductName(querysearch) {
  let url = `https://nutriplan-api.vercel.app/api/products/search?q=${querysearch}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      productData = data.results || [];
      console.log(productData);
      fillproductScanner(productData);
    })
    .catch((err) => {
      console.error(err);
      fillproductScanner([]);
    });
}
const searchButton = document.getElementById("searchButton");
let searchProductInput = document.getElementById("searchProductInput");
searchButton.addEventListener("click", function () {
  let searchWord = searchProductInput.value;
  categorySearchName = searchWord;
  fetchProductName(searchWord);
});

async function fetchProductbarcode(querysearch, lIfookupButton = false) {
  querysearch = querysearch.trim();
  let url = `https://nutriplan-api.vercel.app/api/products/barcode/${querysearch}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    productData = data.result ? [data.result] : [];
    if (
      productData.length > 0 &&
      (!productData[0].allergens || !productData[0].ingredients)
    ) {
      const offRes = await fetch(
        `https://world.openfoodfacts.org/api/v0/product/${querysearch}.json`,
      );
      const offData = await offRes.json();

      if (offData.status === 1) {
        productData[0].allergens =
          productData[0].allergens || offData.product.allergens || "";
        productData[0].allergens_tags = offData.product.allergens_tags || [];

        productData[0].ingredients =
          productData[0].ingredients || offData.product.ingredients_text || "";
        productData[0].ingredients_list = offData.product.ingredients || [];
      }
    }
    showPrductDetails(productData);
    if (lIfookupButton) {
      fillproductScanner(productData);
    }
  } catch (err) {
    console.error(err);
    showPrductDetails([]);
  }
}

const LookupButton = document.getElementById("LookupButton");
let LookupProductInput = document.getElementById("LookupProductInput");
LookupButton.addEventListener("click", function () {
  let searchWord = LookupProductInput.value;
  fetchProductbarcode(searchWord, true);
});

const productDetails = document.getElementById("productDetails");

productsGrid.addEventListener("click", function (e) {
  const card = e.target.closest(".product-card");
  const prductBarcode = card.getAttribute("product-barcode");
  fetchProductbarcode(prductBarcode);
  if (productDetails.classList.contains("d-none")) {
    productDetails.classList.replace("d-none", "d-flex");
  }
});

function showPrductDetails(productData) {
  if (!productData || productData.length === 0) {
    console.error("No product data available");
    return;
  }
  const product = productData[0];
  console.log("allergens : " + product.allergens);
  console.log("ingredients_list : ", product.ingredients_list);
  const productImg = document.getElementById("prdDetailImg");
  if (productImg) {
    productImg.src = product.image;
    productImg.alt = product.name;
  }

  const productName = document.getElementById("prductName");
  productName.textContent = `${product.name}, ${product.brand}`;

  const productBrand = document.getElementById("prductbrand");
  productBrand.textContent = product.name;

  const nutritionGrade = document.getElementById("prdnutritionGrade");
  nutritionGrade.textContent = product.nutritionGrade.toUpperCase();
  if (product.nutritionGrade == "unknown") {
    nutritionGrade.innerHTML = `<i class="fa-solid fa-circle-question"></i>`;
  }

  const novaGroup = document.getElementById("prdnovaGroup");
  novaGroup.textContent = product.novaGroup;
  if (!product.novaGroup) {
    document
      .getElementById("displayprdnovaGroup")
      .classList.replace("d-flex", "d-none");
  } else {
    document
      .getElementById("displayprdnovaGroup")
      .classList.replace("d-none", "d-flex");
  }

  const nutrients = product.nutrients;
  const calories = document.getElementById("prdcalories");
  calories.textContent = Math.round(nutrients.calories);

  const protein = document.getElementById("prdprotein");
  protein.textContent = nutrients.protein.toFixed(1) + "g";

  const carbs = document.getElementById("prdcarbs");
  carbs.textContent = nutrients.carbs.toFixed(1) + "g";

  const fat = document.getElementById("prdfat");
  fat.textContent = nutrients.fat.toFixed(1) + "g";

  const sugar = document.getElementById("prdsuger");
  sugar.textContent = nutrients.sugar.toFixed(1) + "g";

  const fiber = document.getElementById("prdfiber");
  fiber.textContent = nutrients.fiber.toFixed(1) + "g";

  const sodium = document.getElementById("prdsodium");
  sodium.textContent = nutrients.sodium.toFixed(2) + "g";

  const dailyValues = {
    protein: 50,
    carbs: 275,
    fat: 78,
    sugar: 50,
  };

  const proteinBar = document.querySelector(".bar-protein");
  const proteinPercent = Math.min(
    (nutrients.protein / dailyValues.protein) * 100,
    100,
  );
  proteinBar.style.width = `${proteinPercent}%`;

  const carbsBar = document.querySelector(".bar-carbs");
  const carbsPercent = Math.min(
    (nutrients.carbs / dailyValues.carbs) * 100,
    100,
  );
  carbsBar.style.width = `${carbsPercent}%`;

  const fatBar = document.querySelector(".bar-fat");
  const fatPercent = Math.min((nutrients.fat / dailyValues.fat) * 100, 100);
  fatBar.style.width = `${fatPercent}%`;

  const sugarBar = document.querySelector(".bar-sugar");
  const sugarPercent = Math.min(
    (nutrients.sugar / dailyValues.sugar) * 100,
    100,
  );
  sugarBar.style.width = `${sugarPercent}%`;

  const productDetailsIngredients = document.getElementById(
    "productDetailsIngredients",
  );
  const ingredientsTextElement = document.getElementById(
    "prdouctingredient-text",
  );
  let ingredientsDisplay = "";

  if (
    product.ingredients &&
    typeof product.ingredients === "string" &&
    product.ingredients.trim()
  ) {
    ingredientsDisplay = product.ingredients;
  } else if (
    product.ingredients_list &&
    Array.isArray(product.ingredients_list) &&
    product.ingredients_list.length > 0
  ) {
    ingredientsDisplay = product.ingredients_list
      .map((ing) => {
        if (typeof ing === "string") return ing;
        if (ing.text) return ing.text;
        if (ing.id) return ing.id.replace(/^en:/, "").replace(/-/g, " ");
        return "";
      })
      .filter(Boolean)
      .join(", ");
  }

  if (ingredientsDisplay) {
    productDetailsIngredients.classList.remove("d-none");
    ingredientsTextElement.textContent = ingredientsDisplay;
  } else {
    productDetailsIngredients.classList.add("d-none");
  }

  if (product.allergens && product.allergens.trim() !== "") {
    document.getElementById("Allergens").classList.replace("d-none", "d-flex");
  }

  document.getElementById("Allergens-text").textContent = product.allergens;
  const productDetails = document.getElementById("productDetails");
  productDetails.classList.remove("d-none");
  productDetails.classList.add("d-flex");
}

let CloseBtn = document.querySelectorAll(".btn-close-productDetails");
CloseBtn.forEach((btn) => {
  btn.addEventListener("click", closePrductDetails);
});
function closePrductDetails() {
  if (productDetails.classList.contains("d-flex")) {
    productDetails.classList.replace("d-flex", "d-none");
  }
  document.getElementById("Allergens").classList.replace("d-flex", "d-none");
  document.getElementById("prdouctingredient-text").textContent = ``;
}

let CategoryListBtn = document.querySelectorAll(".CategoryListBtn");

CategoryListBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let querySearch = btn.getAttribute("filter-name");
    categorySearchName = querySearch;
    fetchProductName(querySearch);
  });
});

const BrowseRecipes = document.getElementById("BrowseRecipes");
BrowseRecipes.addEventListener("click", function () {
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.add("d-none");
  });
  document.getElementById("Meals&Recipes").classList.remove("d-none");
  navLinks.forEach((l) => {
    l.classList.remove("active");
  });
  document.querySelector(".MealsRecipes").classList.add("active");
});

const ScanProduct = document.getElementById("ScanProduct");
ScanProduct.addEventListener("click", function () {
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.add("d-none");
  });
  document.getElementById("ProductScanner").classList.remove("d-none");
  navLinks.forEach((l) => {
    l.classList.remove("active");
  });
  document.querySelector(".ProductScanner").classList.add("active");
});
function addProductToLog(product, servingSize = "100g") {
  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};

  const today = new Date().toISOString().split("T")[0];

  if (!foodLogData[today]) {
    foodLogData[today] = {
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      meals: [],
    };
  }

  const meal = {
    type: "product",
    name: product.name,
    brand: product.brand || "",
    barcode: product.barcode || "",
    serving: servingSize,
    nutrition: {
      calories: Math.round(product.nutrients.calories),
      fat: parseFloat(product.nutrients.fat.toFixed(2)),
      saturatedFat: parseFloat(
        (product.nutrients.saturatedFat || 0).toFixed(2),
      ),
      carbs: parseFloat(product.nutrients.carbs.toFixed(2)),
      sugar: parseFloat(product.nutrients.sugar.toFixed(2)),
      fiber: parseFloat(product.nutrients.fiber.toFixed(2)),
      protein: parseFloat(product.nutrients.protein.toFixed(2)),
      salt: parseFloat((product.nutrients.sodium * 2.5).toFixed(3)),
      sodium: parseFloat(product.nutrients.sodium.toFixed(3)),
    },
    loggedAt: new Date().toISOString(),
  };

  foodLogData[today].meals.push(meal);

  foodLogData[today].totalCalories += meal.nutrition.calories;
  foodLogData[today].totalProtein += meal.nutrition.protein;
  foodLogData[today].totalCarbs += meal.nutrition.carbs;
  foodLogData[today].totalFat += meal.nutrition.fat;

  foodLogData[today].totalCalories = Math.round(
    foodLogData[today].totalCalories,
  );
  foodLogData[today].totalProtein = parseFloat(
    foodLogData[today].totalProtein.toFixed(2),
  );
  foodLogData[today].totalCarbs = parseFloat(
    foodLogData[today].totalCarbs.toFixed(2),
  );
  foodLogData[today].totalFat = parseFloat(
    foodLogData[today].totalFat.toFixed(2),
  );

  localStorage.setItem("foodLogData", JSON.stringify(foodLogData));

  updateCalendarDay(today);
  displayLoggedItems(today);
  updateNutritionTrackers(today);

  console.log("Food logged:", foodLogData);

  return foodLogData[today];
}

function generateWeeklyOverview() {
  const container = document.getElementById("weekoverview");
  const today = new Date();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};

  container.innerHTML = "";

  const currentDayOfWeek = today.getDay();
  const startOfWeek = new Date(today);
  const daysToSubtract = (currentDayOfWeek + 5) % 7;
  startOfWeek.setDate(today.getDate() - daysToSubtract);

  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startOfWeek);
    currentDate.setDate(startOfWeek.getDate() + i);

    const dayName = dayNames[currentDate.getDay()];
    const dayNumber = currentDate.getDate();
    const dateString = currentDate.toISOString().split("T")[0];
    const isToday = currentDate.toDateString() === today.toDateString();

    const dayData = foodLogData[dateString];
    const calories = dayData ? dayData.totalCalories : 0;
    const itemCount = dayData ? dayData.meals.length : 0;
    document.getElementById("foodlog-date").textContent =
      `${dayName} ${dayNumber} ${currentDate.getFullYear()}`;

    const col = document.createElement("div");
    col.className = "col";

    col.innerHTML = `
            <div class="weekly-day${isToday ? " active" : ""}" id="${dateString}">
                <div class="weekly-day-name">${dayName}</div>
                <div class="weekly-day-number">${dayNumber}</div>
                <div class="weekly-day-calories">${calories}</div>
                <div class="weekly-day-kcal">kcal</div>
                ${itemCount > 0 ? `<div class="weekly-day-items">${itemCount} items</div>` : ""}
            </div>
        `;

    container.appendChild(col);
  }
}
generateWeeklyOverview();

function updateCalendarDay(date) {
  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};
  const dayElement = document.getElementById(date);

  if (!dayElement) return;

  const dayData = foodLogData[date];

  const caloriesDiv = dayElement.querySelector(".weekly-day-calories");
  if (caloriesDiv) {
    caloriesDiv.textContent = dayData ? dayData.totalCalories : 0;
  }

  let itemsDiv = dayElement.querySelector(".weekly-day-items");

  if (dayData && dayData.meals.length > 0) {
    if (!itemsDiv) {
      itemsDiv = document.createElement("div");
      itemsDiv.className = "weekly-day-items";
      dayElement.appendChild(itemsDiv);
    }
    itemsDiv.textContent = `${dayData.meals.length} items`;
  } else if (itemsDiv) {
    itemsDiv.remove();
  }

  updateWeeklyStats();
}

function updateWeeklyStats() {
  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};

  const today = new Date();
  const currentDayOfWeek = today.getDay();
  const startOfWeek = new Date(today);
  const daysToSubtract = (currentDayOfWeek + 5) % 7;
  startOfWeek.setDate(today.getDate() - daysToSubtract);

  let totalCalories = 0;
  let totalItems = 0;
  let daysWithData = 0;

  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startOfWeek);
    currentDate.setDate(startOfWeek.getDate() + i);
    const dateString = currentDate.toISOString().split("T")[0];

    const dayData = foodLogData[dateString];

    if (dayData && dayData.meals.length > 0) {
      totalCalories += dayData.totalCalories;
      totalItems += dayData.meals.length;
      daysWithData++;
    }
  }

  const weeklyAverage =
    daysWithData > 0 ? Math.round(totalCalories / daysWithData) : 0;

  const weeklyAverageElement = document.getElementById("WeeklyAverage");
  if (weeklyAverageElement) {
    weeklyAverageElement.textContent = weeklyAverage;
  }

  const totalItemsElement = document.getElementById("TotalItems");
  if (totalItemsElement) {
    totalItemsElement.textContent = totalItems;
  }
  document.getElementById("totalItemsView").textContent = totalItems;
}

let today = new Date().toISOString().split("T")[0];

updateCalendarDay(today);
displayLoggedItems(today);
updateNutritionTrackers(today);

function updateNutritionTrackers(date) {
  const selectedDate = date || new Date().toISOString().split("T")[0];

  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};
  const dayData = foodLogData[selectedDate];

  const goals = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65,
  };

  const current = {
    calories: dayData ? dayData.totalCalories : 0,
    protein: dayData ? dayData.totalProtein : 0,
    carbs: dayData ? dayData.totalCarbs : 0,
    fat: dayData ? dayData.totalFat : 0,
  };

  const percentages = {
    calories: Math.min(
      Math.round((current.calories / goals.calories) * 100),
      100,
    ),
    protein: Math.min(Math.round((current.protein / goals.protein) * 100), 100),
    carbs: Math.min(Math.round((current.carbs / goals.carbs) * 100), 100),
    fat: Math.min(Math.round((current.fat / goals.fat) * 100), 100),
  };

  const caloriesPercent = document.getElementById("caloriesPercent");
  const caloriesBar = document.getElementById("caloriesBar");
  const caloriesValue = document.getElementById("caloriesValue");

  if (caloriesPercent) caloriesPercent.textContent = `${percentages.calories}%`;
  if (caloriesBar) caloriesBar.style.width = `${percentages.calories}%`;
  if (caloriesValue) caloriesValue.textContent = `${current.calories} kcal`;

  const proteinPercent = document.getElementById("proteinPercent");
  const proteinBar = document.getElementById("proteinBar");
  const proteinValue = document.getElementById("proteinValue");

  if (proteinPercent) proteinPercent.textContent = `${percentages.protein}%`;
  if (proteinBar) proteinBar.style.width = `${percentages.protein}%`;
  if (proteinValue)
    proteinValue.textContent = `${current.protein.toFixed(1)} g`;

  const carbsPercent = document.getElementById("carbsPercent");
  const carbsBar = document.getElementById("carbsBar");
  const carbsValue = document.getElementById("carbsValue");

  if (carbsPercent) carbsPercent.textContent = `${percentages.carbs}%`;
  if (carbsBar) carbsBar.style.width = `${percentages.carbs}%`;
  if (carbsValue) carbsValue.textContent = `${current.carbs.toFixed(1)} g`;

  const fatPercent = document.getElementById("fatPercent");
  const fatBar = document.getElementById("fatBar");
  const fatValue = document.getElementById("fatValue");

  if (fatPercent) fatPercent.textContent = `${percentages.fat}%`;
  if (fatBar) fatBar.style.width = `${percentages.fat}%`;
  if (fatValue) fatValue.textContent = `${current.fat.toFixed(1)} g`;
}

function displayLoggedItems(date) {
  const selectedDate = date || new Date().toISOString().split("T")[0];

  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};
  const dayData = foodLogData[selectedDate];

  const container = document.getElementById("foodLogTrack");
  let htmlContent = "";
  if (!dayData || dayData.meals.length === 0) {
    document.getElementById("NofoodLogTrack").classList.remove("d-none");
    document.getElementById("NofoodLogTrack").classList.add("d-block");
    container.innerHTML = "";
  } else {
    document.getElementById("NofoodLogTrack").classList.remove("d-block");
    document.getElementById("NofoodLogTrack").classList.add("d-none");

    dayData.meals.forEach((meal, index) => {
      const loggedTime = new Date(meal.loggedAt).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

      htmlContent += `
        <div class="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom"
              data-index="${index}">
              <div class="d-flex column-gap-2">
                  <div class="bg-primary bg-opacity-10 rounded p-3">
                      <i class="fa-solid fa-box text-primary fs-4"></i>
                  </div>
                  <div class="text-start">
                      <h6 class="mb-1 fw-semibold">${meal.name}</h6>
                      <div class="text-muted small">
                          ${meal.servings} servings  • <span class="text-success">${meal.type}</span>
                      </div>
                      <div class="text-muted small">${loggedTime}</div>
                  </div>
              </div>
              <div class="d-flex align-items-center">
                  <div class="text-end me-3">
                      <div class="fs-4 fw-bold text-success">${meal.nutrition.calories}</div>
                      <div class="text-muted small">kcal</div>
                  </div>
                  <div class="d-md-flex d-none gap-3 text-muted small me-3">
                      <span>${meal.nutrition.protein}g P</span>
                      <span>${meal.nutrition.carbs}g C</span>
                      <span>${meal.nutrition.fat}g F</span>
                  </div>
                  <button class="btn btn-link text-secondary p-0 delete-item-btn" data-index="${index}"
                      data-date="${selectedDate}">
                      <i class="fa-solid fa-trash-can"></i>
                  </button>
              </div>
          </div>
      `;
    });

    container.innerHTML = htmlContent;
  }
}

document.getElementById("foodLogTrack").addEventListener("click", function (e) {
  const deleteBtn = e.target.closest(".delete-item-btn");

  if (deleteBtn) {
    const date = deleteBtn.getAttribute("data-date");
    const index = parseInt(deleteBtn.getAttribute("data-index"));
    removeMealFromLog(date, index);
    displayLoggedItems(date);
    updateCalendarDay(date);
    updateNutritionTrackers(date);
  }
});

function removeMealFromLog(date, mealIndex) {
  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};

  if (!foodLogData[date] || !foodLogData[date].meals[mealIndex]) {
    console.error("Meal not found");
    return;
  }

  const meal = foodLogData[date].meals[mealIndex];

  foodLogData[date].totalCalories -= meal.nutrition.calories;
  foodLogData[date].totalProtein -= meal.nutrition.protein;
  foodLogData[date].totalCarbs -= meal.nutrition.carbs;
  foodLogData[date].totalFat -= meal.nutrition.fat;

  foodLogData[date].totalCalories = Math.round(
    Math.max(0, foodLogData[date].totalCalories),
  );
  foodLogData[date].totalProtein = parseFloat(
    Math.max(0, foodLogData[date].totalProtein).toFixed(2),
  );
  foodLogData[date].totalCarbs = parseFloat(
    Math.max(0, foodLogData[date].totalCarbs).toFixed(2),
  );
  foodLogData[date].totalFat = parseFloat(
    Math.max(0, foodLogData[date].totalFat).toFixed(2),
  );

  foodLogData[date].meals.splice(mealIndex, 1);

  if (foodLogData[date].meals.length === 0) {
    delete foodLogData[date];
  }

  localStorage.setItem("foodLogData", JSON.stringify(foodLogData));
}

function getFoodLogForDate(date) {
  let foodLogData = JSON.parse(localStorage.getItem("foodLogData")) || {};
  return foodLogData[date] || null;
}

function getAllFoodLog() {
  return JSON.parse(localStorage.getItem("foodLogData")) || {};
}

document.getElementById("addToLogBtn").addEventListener("click", function () {
  if (productData && productData[0]) {
    addProductToLog(productData[0]);
    closePrductDetails();
    Swal.fire({
      position: "bottom-end",
      icon: "success",
      title: "Added Succesfully",
      showConfirmButton: false,
      timer: 1000,
    });
  }
});
