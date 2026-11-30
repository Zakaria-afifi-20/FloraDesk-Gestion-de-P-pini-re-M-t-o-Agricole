const url = 'Js/Data.json'

async function getdata() {
    const resp = await axios.get(url)
    const data = resp.data.plants

    console.log(data);
    affichage(data)

}

getdata()

const container = document.getElementById('container')

function affichage(data) {
    data.forEach(element => {
        createcarte(element)
    });
}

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
    editbtn.className ="btn btn-primary"

    const editicon = document.createElement('i')
    editicon.className = "fa-solid fa-pen"

    const deletebtn = document.createElement('a')
    deletebtn.className = "btn btn-danger"

    const deleteicon = document.createElement('i')
    deleteicon.className = "fa-solid fa-trash"

    editbtn.appendChild(editicon)
    deletebtn.appendChild(deleteicon)

    divbody.append(name, scientificName, category, exposition, quantity, price ,editbtn, deletebtn)
    divimg.appendChild(img)
    divcarte.append(divimg, divbody)
    divcontanie.appendChild(divcarte)
    container.append(divcontanie)
     
}