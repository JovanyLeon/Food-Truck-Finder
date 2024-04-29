/* This code came from the YouTube tutotrial here: https://www.youtube.com/watch?v=TlP5WIxVirU. The code was changed
as necessary to make it work for our project. */

const userCardTemplate = document.querySelector("[data-user-template]")
const userCardContainer = document.querySelector("[data-user-cards-container]")
const searchInput = document.querySelector("[data-search]")

let users = []

userCardContainer.style.display = "none";

searchInput.addEventListener("input", e => {
  const value = e.target.value.toLowerCase()
  users.forEach(user => {
    const isVisible =
      user.name.toLowerCase().includes(value) ||
      user.website.toLowerCase().includes(value) || user.foodType.toLowerCase().includes(value)
    user.element.classList.toggle("hide", !isVisible)
  })

  // Toggle user cards display based on search input
  const hasValue = value.trim() !== ""
  userCardContainer.style.display = hasValue ? "grid" : "none";
})

fetch("trucks.json")
  .then(res => res.json())
  .then(data => {
    users = data.map(user => {
      const card = userCardTemplate.content.cloneNode(true).children[0]
      const header = card.querySelector("[data-header]")
      const body = card.querySelector("[data-body]")
      const underBody = card.querySelector("[data-underBody]")
      header.textContent = user.name
      body.textContent = user.website
      underBody.textContent = user.foodType

      // link code start
      const link = document.createElement('a');
      link.href = user.website;
      link.textContent = user.website;
      link.target = "_blank";
      // Append the link to the body element
      body.innerHTML = '';  // Clear existing content if any
      body.appendChild(link);
      // link code end

      userCardContainer.append(card)
      return { name: user.name, website: user.website, foodType: user.foodType, element: card }
    })
  })