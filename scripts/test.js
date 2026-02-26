const handlePets = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/peddy/categories")
    const data = await res.json();

    for (const element of data.categories) {
        console.log(typeof (element.category));

    }



}

handlePets();