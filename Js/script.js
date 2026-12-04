const url = 'Js/Data.json'

let data = []
let planttarget = null

async function getdata() {
    const resp = await fetch(url)
    if (!resp.ok) throw new Error(`Erreur HTTP : ${resp.status}`)

    const json = await resp.json()
    const datattable = json.plants
    data = [...datattable]

    stock(data)
    reference(data)
    total(data)
    affichage(data)
    return data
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

    const badge = document.createElement('span')
    badge.className = "badge bg-danger mb-2"
    badge.textContent = "Stock critique"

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

    if (plant.quantity <= 5) {
        divbody.append(badge)
    }

    divbody.append(name, scientificName, category, exposition, quantity, price, editbtn, deletebtn)
    divimg.appendChild(img)
    divcarte.append(divimg, divbody)
    divcontanie.appendChild(divcarte)
    container.append(divcontanie)

}

container.addEventListener("click", (e) => {
    const target = e.target.closest("[data-id]")
    if (!target) return
    const idtarget = target.dataset.id


    if (target.classList.contains("btndelete")) {
        const plantindex = data.findIndex(plant => plant.id == idtarget)
        if (plantindex === -1) return
        const ok = confirm("supprimer cette plant ?")
        if (!ok) return
        data.splice(plantindex, 1)

        stock(data)
        reference(data)
        total(data)
        recherche(data)
    }

    if (target.classList.contains("btnedit")) {
        planttarget = idtarget
        remplireform(planttarget, data)
    }
})
const remplireform = (id, data) => {
    const modifierform = document.forms["modifierform"]
    const plant = data.find(plant => plant.id == id)
    if (!plant) return

    modifierform.nommodifier.value = plant.name
    modifierform.scientificNamemodifier.value = plant.scientificName
    modifierform.plantmodifier.value = plant.category
    modifierform.expositionmodifier.value = plant.exposition
    modifierform.wateringmodifier.value = plant.watering
    modifierform.quantitymodifier.value = plant.quantity
    modifierform.pricemodifier.value = plant.price

}

const btnmodifier = document.getElementById('btnmodifier')
const fermermodifier = document.getElementById('fermermodifier')
const verifier = /^.[a-zA-Z ]{6,}$/;
btnmodifier.addEventListener("click", () => {


    const modifierform = document.forms["modifierform"]
    const plant = data.find(p => p.id == planttarget)
    if (!plant) return

    if (Number(modifierform.quantitymodifier.value) <= 0) {
        alert(" Quantity doit etre more than 0")
    }
    if (Number(modifierform.pricemodifier.value) <= 0) {
        alert(" Price doit etre more than 0")
    }
    else {
        plant.name = modifierform.nommodifier.value
        plant.scientificName = modifierform.scientificNamemodifier.value
        plant.category = modifierform.plantmodifier.value
        plant.exposition = modifierform.expositionmodifier.value
        plant.watering = modifierform.wateringmodifier.value
        plant.quantity = Number(modifierform.quantitymodifier.value)
        plant.price = Number(modifierform.pricemodifier.value)

        fermermodifier.click()
        alert('modifier avec succes')

        stock(data)
        reference(data)
        total(data)
        recherche(data)
    }


})
const afficherVide = (message) => {
    container.innerHTML = `
        <div class="col-12 text-center text-body-secondary py-5">
            <h5>${message}</h5>
        </div>
    `
}

const categoryfiltre = (data) => {
    const categoryvalue = document.getElementById('category').value
    const plantcategory = data.filter(plant => plant.category == categoryvalue)

    if (categoryvalue === "tout") {
        affichage(data)
    } else if (plantcategory.length > 0) {
        affichage(plantcategory)
    } else {
        afficherVide("aucun plants")
    }
}
const category = document.getElementById('category')
category.addEventListener("change", () => {
    categoryfiltre(data)

})


const filtragetri = (data) => {
    const trivalue = document.getElementById('filtrage').value
    const plants = [...data]

    if (trivalue == "") {
        affichage(data)
        return
    }
    if (trivalue == "nom-asc") {
        plants.sort((a, b) => a.name.localeCompare(b.name))
    }
    if (trivalue == "nom-desc") {
        plants.sort((a, b) => b.name.localeCompare(a.name))
    }
    if (trivalue == "prix-asc") {
        plants.sort((a, b) => a.price - b.price)
    }
    if (trivalue == "prix-desc") {
        plants.sort((a, b) => b.price - a.price)
    }
    if (trivalue == "stock") {
        plants.sort((a, b) => b.quantity - a.quantity)
    }

    affichage(plants)
}

const filtrage = document.getElementById('filtrage')
filtrage.addEventListener("change", () => {
    filtragetri(data)
})



const recherche = (data) => {
    const recherinput = document.getElementById('recherinput')
    const rechervalue = recherinput.value.trim().toLowerCase()
    const plants = data.filter(plant => plant.name.toLowerCase().includes(rechervalue))
    if (plants.length > 0) {
        affichage(plants)
    } else {
        afficherVide("aucun plants")
    }
}

const rechercheinput = document.getElementById('recherinput')

rechercheinput.addEventListener("input", () => {
    recherche(data)
})


let idplants = 121
const createId = () => {
    let idplant = `plt-${idplants}`
    idplants++
    return idplant
}

const verifiee = 0;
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

    if (!verifier.test(name)) {
        alert("Nom incorect")
    }else
    if (!verifier.test(scientificName)) {
        alert("SientificName incorect")
    }else
    if (!verifier.test(exposition)) {
        alert("Exposition incorect")
    }else
    if (!verifier.test(watering)) {
        alert("Watering incorect")
    }else
    if (quantity <= 0) {
        alert(" Quantity doit etre more than 0")
    }else
    if (price <= 0) {
        alert(" Price doit etre more than 0")
    }
    else {
        data.unshift({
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

        alert('ajouter avec succes')
        fermerajout.click()
        form.reset()
    }


}

const btnajouter = document.getElementById('btnajouter')
const fermerajout = document.getElementById('fermerajouter')

btnajouter.addEventListener("click", () => {
    try {
        ajouter(data)
        stock(data)
        reference(data)
        total(data)
        affichage(data)
    } catch (error) {
        alert(error)
    }
})
await getdata()