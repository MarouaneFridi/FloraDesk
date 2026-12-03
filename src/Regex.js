

function validatePlant(name, scientificName, category, quantity, watering, exposition, price) {
const nameRegex = /^(?=.{1,31}$)[A-Z][a-z]+ [A-Z][a-z]+$/;
const scientificRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(\.\d{1,2})?$/;

    if (!nameRegex.test(name)) {
        return "Plant name must contain 2 to 30 characters";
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
 

function validatePlant(name, scientificName, category, quantity, watering, exposition, price) {
    const nameRegex = /^[A-Z][a-z]{2,30}$/;
    const scientificRegex = /^[A-Z][a-z]{2,50}$/;
    const quantityRegex = /^[1-9]\d*$/;
    const priceRegex = /^[1-9]\d*(\.\d{1,2})?$/;

    if (!nameRegex.test(name)) {
        return "Plant name must contain 2 to 30 characters";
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
}

