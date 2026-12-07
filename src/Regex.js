

function validatePlant(name, scientificName, category, quantity, watering, exposition, price) {

    const nameRegex = /^(?=.{1,31}$)\p{Lu}\p{L}* \p{Lu}\p{L}*$/u;
    const scientificRegex = /^[\p{L}\s'-]{2,50}$/u;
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

    if (!priceRegex.test(price))

        if (!quantityRegex.test(quantity)) {
            return "Quantity must be a whole number";
        }

    return null;
}

