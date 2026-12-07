async function fetchdata() {
    try {
        let response = await fetch(`data/plants.json`)
        if (!response.ok) {
            Swal.fire({
                title: `${response.statusText}`,
                text: 'Do you want to continue',
                icon: 'error',
                confirmButtonText: 'Cool'

            })
        }
        let data = await response.json()
        if (plants.length == 0) {
            saveToLS(data.plants)
              plants = getFromLS();
        }
    }
    catch (error) {
        console.log("the error is : " + error);
    }
}




