const truckCardTemplate = document.querySelector("[data-truck-template]")
const truckCardContainer = document.querySelector("[data-truck-cards-container]")
const searchInput = document.querySelector("[data-search]")

let trucks = []

searchInput.addEventListener("input", e => {
    const value = e.target.value.toLowerCase()
    trucks.forEach(truck => {
        const isVisible = 
            truck.name.toLowerCase().includes(value) || 
            truck.website.toLowerCase().includes(value)
        truck.element.classList.toggle("hide", !isVisible)
    })
})

fetch('trucks.json')
    console.log(data)
    .then(res => res.json())
    .then(data => {
        trucks = data.map(truck => {
            const card = truckCardTemplate.content.cloneNode(true).children[0]
            const header = card.querySelector("[data-header]")
            const body = card.querySelector("[data-body]")
            header.textContent = truck.name
            body.textContent = truck.website
            truckCardContainer.append(card)
            return { name: truck.name, email: truck.email, element: card}
        })
    })