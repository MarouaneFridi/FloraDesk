
const sortPlants = document.querySelector('#sort-plants')

function sort(searchedfor) {
    sortPlants.addEventListener('change', (event) => {
        let sortType = event.target.value;
        handleSort(sortType, searchedfor)
    })
}

function handleSort(sortType, searchedfor) {

    if (filterCategory.value == "all") searchedfor = plants;

    searchedfor = [...searchedfor].sort((a, b) => {
        if (sortType == "name") {
            return a.name.localeCompare(b.name);
        }
        return a[sortType] - b[sortType];
    })

    displayPlants(searchedfor)
}
