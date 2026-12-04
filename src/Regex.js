

function validatePlant(name, scientificName, category, quantity, watering, exposition, price) {
const nameRegex = /^(?=.{1,31}$)[A-ZÀ-ÖØ-Þ][a-zA-ZÀ-ÖØ-öø-ÿ]* [A-ZÀ-ÖØ-Þ][a-zA-ZÀ-ÖØ-öø-ÿ]*$/;
const scientificRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(\.\d{1,2})?$/;

    if (!nameRegex.test(name)) {
        return "Plant name must contain 2 words and grand first letters characters";
    }

    if (!scientificRegex.test(scientificName)) {
        return "Scientific name must contain 2 to 30 characters";
    }

    if (!category) {
        return "Please select a category";
    }

    if(!priceRegex.test(price))

    if (!quantityRegex.test(quantity)) {
        return "Quantity must be a whole number";
    }

    if (!["Faible", "Modéré", "Fréquent"].includes(watering)) {
        return "Please select a valid watering level";
    }

    if (!["Plein soleil", "Mi-ombre", "Ombre", "Lumière indirecte"].includes(exposition)) {
        return "Please select a valid exposure";
    }
 return null;
}

