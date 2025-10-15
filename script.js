const toggleBtn = document.querySelector('.toogle-btn')
const roundBtn = document.querySelector('.round-btn')
const span = document.querySelectorAll('span')
const annualy = document.querySelector('.annualy')
const monthly = document.querySelector('.monthly')


const monthlyPrice = [19.99, 24.99, 39.99]
const annualPrice = [199.99, 249.99, 399.99]

span.forEach((price, i) => {
    price.innerText = annualPrice[i]
})

toggleBtn.addEventListener("click", () => {
    roundBtn.classList.toggle('move')

    span.forEach((price, i) => {

        if (roundBtn.classList.contains('move')) {
            price.innerText = monthlyPrice[i]
            monthly.style.color = 'hsl(232, 13%, 33%)'
            annualy.style.color = 'hsl(233, 13%, 49%)'
        }
        else {
            price.innerText = annualPrice[i]
            monthly.style.color = 'hsl(233, 13%, 49%)'
            annualy.style.color = 'hsl(232, 13%, 33%)'
        }
    })
})