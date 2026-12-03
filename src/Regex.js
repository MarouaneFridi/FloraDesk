


function validatePlant(name, scientificName, category, price, quantity, watering, exposure, image) {

  const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
  const scientificRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
  const priceRegex = /^\d+(\.\d{1,2})?$/;
  const quantityRegex = /^\d+$/;
  const imageRegex = /^https?:\/\/.+/;
  const wateringRegex=/^[A-z]{2,6}$/;

  if (!nameRegex.test(name)) {
    return "Invalid plant name";
  }
   if (!scientificRegex.test(scientificName)) {
    return "Invalid plant Sientificname";
  }

  if (category === "") {
    return "Please select a category";
  }

  if (!priceRegex.test(price)) {
    return "Invalid price";
  }

  if (!quantityRegex.test(quantity)) {
    return "Invalid quantity";
  }
 if (!wateringRegex.test(watering)) {
    return "Invalid plant Sientificname";
  }
  if (!["Full Sun", "Partial Shade", "Shade"].includes(exposure)) {
    return "Please select exposure";
  }

  if (!imageRegex.test(image)) {
    return "Invalid image URL";
  }

  return null;
}

