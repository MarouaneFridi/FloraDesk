

function validatePlant(name, scientificName, category, quantity, watering, exposition) {
    const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
    const scientificRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;

    const quantityRegex = /^\d+$/;


    if (!nameRegex.test(name)) {
        return "Plant name must contain 2 to 30 characters";
    }

    if (!scientificRegex.test(scientificName)) {
        return "Scientific name must contain 2 to 30 characters";
    }

    if (!category) {
        return "Please select a category";
    }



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

