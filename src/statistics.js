const TotalReferences = document.getElementById('Total-Plant-References')
const TotalStock = document.getElementById('Total-Stock')
const TotalFinanncial = document.getElementById('Total-finanncial')

function handleTotalcategorys() {
    if (plants.length == 0) TotalStock.textContent = "0";

    TotalReferences.textContent = plants.length

}

function handleTotalStock() {
    if (plants.length == 0) TotalStock.textContent = 0;
    let totalstock = plants.reduce((acc, plant) => {
        return acc += Number(plant.quantity);
    }, 0)
    TotalStock.textContent = totalstock
}


function handleTotalfinanncial() {
    if (plants.length == 0) TotalStock.textContent = "0";
    let TotalFinannc = plants.reduce((acc, plant) => {
        return acc += plant.quantity * plant.price
    }, 0)
    TotalFinanncial.textContent = TotalFinannc;
}

function initStatistics() {
    handleTotalcategorys()
    handleTotalStock()
    handleTotalfinanncial()
}