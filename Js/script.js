const url = 'Js/Data.json'


async function getdata() {
    const resp = await axios.get(url)
    const datattable = resp.data.plants
    const data  = [...datattable] 
    console.log(datattable)

    stock(data)
    reference(data)
    total(data)
    affichage(data)
    categoryfiltre(data)
    filtragetri(data)
    return data;

}



const stock = (data) => {
    const stocktxt = document.getElementById('stock')
    const stockplant = data.reduce((acc, plant) => plant.quantity + acc, 0)

    stocktxt.textContent = stockplant
}

const reference = (data) => {
    const referncetxt = document.getElementById('reference')
    const plantrefernce = data.length

    referncetxt.textContent = plantrefernce
}

const total = (data) => {
    const totlatxt = document.getElementById('total')
    const totlaprice = data.reduce((acc, plant) => plant.price * plant.quantity + acc, 0)

    totlatxt.textContent = `${totlaprice}DH`
}


function affichage(data) {
    container.innerHTML = ""
    data.forEach(element => {
        createcarte(element)
    });
}

const container = document.getElementById('container')
const checkedplant = ""
const createcarte = (plant) => {
    const divcontanie = document.createElement('div')
    divcontanie.className = "col"

    const divcarte = document.createElement('div')
    divcarte.className = "card h-100"

    const divimg = document.createElement('div')
    divimg.className = "ratio ratio-4x3"

    const img = document.createElement('img')
    img.className = "card-img-top object-fit-cover"
    img.src = plant.image

    const divbody = document.createElement('div')
    divbody.className = "card-body"

    const name = document.createElement('h4')
    name.className = "card-title"
    name.textContent = `${plant.name}`

    const scientificName = document.createElement('p')
    scientificName.className = "card-subtitle mb-2 text-body-secondary"
    scientificName.textContent = `Nom Sientifique  : ${plant.scientificName}`

    const category = document.createElement('p')
    category.className = "card-subtitle mb-2 text-body-secondary"
    category.textContent = `Categorie : ${plant.category}`

    const exposition = document.createElement('p')
    exposition.className = "card-subtitle mb-2 text-body-secondary"
    exposition.textContent = `Exposition : ${plant.exposition}`

    const quantity = document.createElement('p')
    quantity.className = "card-subtitle mb-2 text-body-secondary"
    quantity.textContent = `Quantite : ${plant.quantity}`

    const price = document.createElement('p')
    price.className = "card-subtitle mb-2 text-body-secondary"
    price.textContent = `Prix : ${plant.price}`

    const editbtn = document.createElement('a')
    editbtn.className = "btn btn-info btnedit"
    editbtn.setAttribute("data-bs-target", "#modifiermodal")
     editbtn.setAttribute("data-bs-toggle", "modal")
    editbtn.dataset.id = `${plant.id}`

    const editicon = document.createElement('i')
    editicon.className = "fa-solid fa-pen btnedit"

    const deletebtn = document.createElement('a')
    deletebtn.className = "btn btn-danger btndelete"
    deletebtn.dataset.id = `${plant.id}`

    const deleteicon = document.createElement('i')
    deleteicon.className = "fa-solid fa-trash btndelete"

    editbtn.appendChild(editicon)
    deletebtn.appendChild(deleteicon)

    divbody.append(name, scientificName, category, exposition, quantity, price, editbtn, deletebtn)
    divimg.appendChild(img)
    divcarte.append(divimg, divbody)
    divcontanie.appendChild(divcarte)
    container.append(divcontanie)

}

container.addEventListener("click", async (e) => {
    const data = await getdata()
    const idtarget = e.target.closest("[data-id]").dataset.id
    if (e.target.classList.contains("btndelete")) {
        console.log(idtarget);
        const plantindex = data.findIndex(plant => plant.id == idtarget)
        console.log(plantindex);
        data.splice(plantindex, 1)
        refresh()
        
    }
    if (e.target.classList.contains("btnedit")) {

        //    remplireform(idtarget,data)
    }
})

const remplireform = (id, data) => {
    const modifierform = document.forms["modifierform"]
    const plant = data.find(plant => plant.id == id)

    //   modifierform.nommodifier.value = plant.name
    //   modifierform.scientificNamemodifier.value = plant.scientificName
    //   modifierform.plantmodifier.value = plant.category
    //   modifierform.expositionmodifier.value = plant.exposition
    //   modifierform.wateringmodifier.value = plant.watering
    //   modifierform.quantitymodifier.value = plant.quantity
    //   modifierform.pricemodifier.value = plant.price
    modifierform.nommodifier.value = 12
}

const refresh = async () => {
    try {
        const resp = await axios.get(url)
        const data = resp.data.plants
        container.innerHTML = ""
        affichage(data)
    } catch (error) {
        alert(error)
    }
}

const categoryfiltre = (data) => {
    const category = document.getElementById('category')
    const categoryvalue = category.value
    const plantcategory = data.filter(plant => plant.category == categoryvalue)
    if (categoryvalue === "tout") {
        container.innerHTML = ""
        affichage(data)
    }
    else if (plantcategory.length > 0) {
        container.innerHTML = ""
        affichage(plantcategory)
    }
    else {
        container.innerHTML = ""
        container.textContent = "aucun plants"
    }

}
const category = document.getElementById('category')
category.addEventListener("change", async () => {

    const data = await getdata()
    categoryfiltre(data)

})

const filtragetri = (data) => {
    const filtrage = document.getElementById('filtrage')
    const trivalue = filtrage.value

    if (trivalue == "alphabet") {
       data.sort((a,b)=> a.price - b.price)
        affichage(data)
    }
    if (trivalue == "stock") {

    }
    if (trivalue == "croissant") {

    }
}

const filtrage = document.getElementById('filtrage')
filtrage.addEventListener("change", async () => {
    const data = await getdata()
    filtragetri(data)
})



const recherche = (data) => {
    const recherinput = document.getElementById('recherinput')
    const rechervalue = recherinput.value
    const plants = data.filter(plant => plant.name.includes(rechervalue))
    affichage(plants)
}

const rechercheinput = document.getElementById('recherinput')
console.log();

// rechercheinput.addEventListener("input", async () => {
//     const data = await getdata()
//     recherche(data)
// })


let idplants = 121
const createId = () => {
    let idplant = `plt-${idplants}`
    idplants++
    return idplant
}
const form = document.forms['ajouterform']
const ajouter = (data) => {
    const img = "https://images.unsplash.com/photo-1591989331039-f645c3d7888c?auto=format&fit=crop&w=600&q=80"
    const id = createId()
    const name = form.nominput.value
    const scientificName = form.scientificNameinput.value
    const category = form.plantchose.value
    const exposition = form.expositioninput.value
    const watering = form.wateringinput.value
    const quantity = Number(form.quantityinput.value)
    const price = Number(form.priceinput.value)

    data.push({
        id: id,
        name: name,
        scientificName: scientificName,
        category: category,
        exposition: exposition,
        watering: watering,
        quantity: quantity,
        price: price,
        image: img
    })


}

const btnajouter = document.getElementById('btnajouter')
const fermerajout = document.getElementById('fermerajout')

btnajouter.addEventListener("click", async () => {
    try {
        const data = await getdata()
        ajouter(data)
        form.reset()
        fermerajout.click()
        alert('ajouter avec succes')
        container.innerHTML = ""
        affichage(data)

    } catch (error) {
        alert(error)
    }

})