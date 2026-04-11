let allPets = [];

goToMainSection = () => {
    window.location.href = "#main-container"
}

const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById('spinner').classList.remove('hidden')
        document.getElementById('card-container').classList.add('hidden')
    } else {
        document.getElementById('spinner').classList.add('hidden')
        document.getElementById('card-container').classList.remove('hidden')
    }
}

const deactiveBtn = () => {
    const activeBtns = document.getElementsByClassName('active')

    for (let btn of activeBtns) {
        btn.classList.remove('active')
    }

}

const handleCategory = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/peddy/categories")
    const data = await res.json();
    displayCategory(data.categories);

}

const handlePets = async () => {
    manageSpinner(true);
    const res = await fetch("https://openapi.programming-hero.com/api/peddy/pets")
    const data = await res.json();

    allPets = data.pets;

    setTimeout(() => {
        displayPets(data.pets);
    }, 2000);
}

const handleCategoryByPet = async (pet_name) => {
    manageSpinner(true)
    const url = `https://openapi.programming-hero.com/api/peddy/category/${pet_name}`
    const res = await fetch(url)
    const data = await res.json();

    deactiveBtn();

    const activeBtn = document.getElementById(`btn-${pet_name}`)
    activeBtn.classList.add('active')

    allPets = data.data;

    setTimeout(() => {
        displayPets(data.data);
    }, 2000);
}

const handlePetDetails = async (id) => {
    const url = `https://openapi.programming-hero.com/api/peddy/pet/${id}`
    const res = await fetch(url)
    const data = await res.json();
    displayPetDetails(data.petData)
}

const handleSorting = async () => {
    const sorted = [...allPets].sort((a, b) => a.price - b.price);
    setTimeout(() => {
        displayPets(sorted);
    }, 2000);
}

const displayCategory = (categories) => {
    const categoryContainer = document.getElementById('category-container')
    categories.forEach(category => {
        const div = document.createElement('div')
        div.innerHTML = `
        <button id="btn-${category.category}" onclick="handleCategoryByPet('${category.category}')" class="btn xl:w-[312px] py-10 rounded-2xl"><img src="${category.category_icon}"><span class="text-xl pl-2 hidden md:flex"> ${category.category}</span></button>
        `
        categoryContainer.appendChild(div)
    });
}

const displayPets = (pets) => {

    const petsContainer = document.getElementById('pets-container')
    petsContainer.innerHTML = ''
    if (pets.length == 0) {
        petsContainer.innerHTML = `
            <div class="bg-stone-100 text-center col-span-3 py-32 rounded-lg px-5 space-y-5">
                    <img class="mx-auto" src="./images/error.webp" alt="">
                    <h1 class="text-2xl lg:text-4xl font-bold">No Information Available</h1>
                    <p class="text-gray-600">We are sorry. At this moment there is no bird available to us. When we get
                        any, you will find it
                        here. Stay Patient.</p>
                </div>
        `
        manageSpinner(false);
        return;

    }
    pets.forEach(pet => {
        const div = document.createElement('div')
        div.innerHTML = `
        <div class="card bg-base-100 border-2 border-gray-200  rounded-xl p-5">
                        <figure>
                            <img class="rounded-lg w-[330px] h-[220px] object-cover"
                                src="${pet.image}"
                                alt="Shoes" />
                        </figure>
                        <div class="pt-5">
                            <h2 class="card-title">${pet.pet_name}</h2>
                            <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=160&id=s7l3HvQfazBM&format=png" alt=""
                                    class="w-4 h-4">Breed: ${pet.breed == null ? `Not Available` : `${pet.breed}`}</p>
                            <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=160&id=udduMUcrHmZa&format=png" alt=""
                                    class="w-4 h-4">Birth: ${pet.date_of_birth == null ? `Not Available` : `${pet.date_of_birth}`}</p>
                            <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=512w&id=CwDTNqqb3FtM&format=png" alt=""
                                    class="w-4 h-4">Gender: ${pet.gender}</p>
                            <p class="flex gap-1 items-center pb-3 text-gray-500"><img
                                    src="https://img.icons8.com/?size=512w&id=85843&format=png" alt=""
                                    class="w-4 h-4">Price: ${pet.price == null ? `FREE` : `${pet.price}$`}</p>

                            <hr class="border-gray-200">
                            <div class="flex justify-between pt-4">
                                <button onclick="displayThumbnail('${pet.image}')" class="btn border-[#0e7a811a]">
                                    <img class="w-5 h-5" src="https://img.icons8.com/?size=48&id=82788&format=png">
                                </button>
                                <button onclick="displayAdoptModal('${pet.petId}')" id="btn-${pet.petId}" class="btn btn-default text-lg text-[#0E7A81] border-[#0e7a811a]">Adopt</button>
                                <button onclick="handlePetDetails('${pet.petId}')" class="btn btn-default text-lg text-[#0E7A81] border-[#0e7a811a]">Details</button>
                            </div>
                        </div>
                    </div>
        `
        petsContainer.appendChild(div)

    });
    manageSpinner(false);
}

const displayThumbnail = (img_src) => {
    const likedContainer = document.getElementById('liked-container')
    const div = document.createElement('div')

    div.innerHTML = `
<img class="w-[150px] h-[150px] rounded-lg object-cover"
                        src="${img_src}"></img>
    
    `
    likedContainer.appendChild(div)
}

const displayPetDetails = (pet_details) => {
    const petDetails = document.getElementById('pet_details')
    petDetails.showModal();
    petDetails.innerHTML = `
    <div class="lg:w-[700px] bg-white rounded-xl p-8">
                <img class="w-full h-[370px] rounded-lg object-cover" src="${pet_details.image}"
                    alt="">
                <h3 class="text-lg font-bold pt-5">${pet_details.pet_name}</h3>
                <div class="flex gap-8 pb-3">
                <div>
                    <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=160&id=s7l3HvQfazBM&format=png" alt=""
                                    class="w-4 h-4">Breed: ${pet_details.breed == null ? `Not Available` : `${pet_details.breed}`}</p>
                            <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=512w&id=CwDTNqqb3FtM&format=png" alt=""
                                    class="w-4 h-4">Gender: ${pet_details.gender}</p>
                            <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=512w&id=CwDTNqqb3FtM&format=png" alt=""
                                    class="w-4 h-4">Vaccinated status: ${pet_details.vaccinated_status == null ? `Not Available` : `${pet_details.vaccinated_status}`}</p>
                            
                </div>
                <div>
                    <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=160&id=udduMUcrHmZa&format=png" alt=""
                                    class="w-4 h-4">Birth: ${pet_details.date_of_birth == null ? `Not Available` : `${pet_details.date_of_birth}`}</p>
                    <p class="flex gap-1 items-center text-gray-500"><img
                                    src="https://img.icons8.com/?size=512w&id=85843&format=png" alt=""
                                    class="w-4 h-4">Price: ${pet_details.price}$</p>
                </div>
                </div>
                <hr class="border-gray-200">
                <h3 class="py-3 font-bold">Details Information</h3>
                <p class="text-gray-500 pb-3">${pet_details.pet_details}</p>
                <div>
                    <form method="dialog">
                        <!-- if there is a button in form, it will close the modal -->
                        <button class="btn w-full text-[#0E7A81] text-lg bg-[#0e7a811a] border-[#0e7a811a]">Close</button>
                    </form>
                </div>
            </div>
    `
}

const displayAdoptModal = (id) => {
    adopt_container.showModal();
    const adopt_btn = document.getElementById('adopt_container');
    adopt_btn.innerHTML = `
    <div class="lg:w-[500px] bg-white rounded-xl p-8 text-center">
    <img class="mx-auto pb-5" src="https://img.icons8.com/?size=80&id=66571&format=png">
    <h1 class='text-5xl font-bold'>Congrates</h1>
    <p class="text-gray-700 text-xl py-5">Adoption Proces Is Start For Your Pet</p>
    <div id="stop_modal" class="text-5xl font-bold">3</div>
    </div> 
    `
    let a = 3
    const display = document.getElementById('stop_modal')
    const timer = setInterval(() => {
        --a;
        if (a <= 1) {
            clearInterval(timer)
            adopt_btn.close()
        }
        display.innerText = a;
    }, 1000)

    const btnDisable = document.getElementById(`btn-${id}`)
    btnDisable.classList.add('btn-disabled', 'text-gray-400')
    btnDisable.innerText = 'Adopted'
}


handleCategory()
handlePets()

// {
//   "status": true,
//   "message": "successfully fetched all the categories data",
//   "categories": [
//     {
//       "id": 1,
//       "category": "Cat",
//       "category_icon": "https://i.ibb.co.com/N7dM2K1/cat.png"
//     },
//     {
//       "id": 2,
//       "category": "Dog",
//       "category_icon": "https://i.ibb.co.com/c8Yp1y7/dog.png"
//     },
//     {
//       "id": 3,
//       "category": "Rabbit",
//       "category_icon": "https://i.ibb.co.com/3hftmLC/rabbit.png"
//     },
//     {
//       "id": 4,
//       "category": "Bird",
//       "category_icon": "https://i.ibb.co.com/6HHZwfq/bird.png"
//     }
//   ]
// }

// {
//       "petId": 1,
//       "breed": "Golden Retriever",
//       "category": "Dog",
//       "date_of_birth": "2023-01-15",
//       "price": 1200,
//       "image": "https://i.ibb.co.com/p0w744T/pet-1.jpg",
//       "gender": "Male",
//       "pet_details": "This friendly male Golden Retriever is energetic and loyal, making him a perfect companion for families. Born on January 15, 2023, he enjoys playing outdoors and is especially great with children. Fully vaccinated, he's ready to join your family and bring endless joy. Priced at $1200, he offers love, loyalty, and a lively spirit for those seeking a playful yet gentle dog.",
//       "vaccinated_status": "Fully",
//       "pet_name": "Sunny"
//     },
