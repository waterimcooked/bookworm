// setTimeout(() => {
let buttons = document.querySelectorAll(".button")
let pages = document.querySelectorAll(".page")

console.log("yo")

// variables

let currentPage = 0

function flipTo(pageNum) {
    if (pageNum < 0) {
        pageNum = 0
    } else if (pageNum >= pages.length) {
        pageNum = pages.length
    }

    currentPage = pageNum
    console.log(`flipping to: ${pageNum}`)
    pages.forEach((page) => {
        page.classList.remove("active")
    })
    pages[pageNum].classList.add("active")
}

async function requestDelete(page) {
    try {
        let result = await fetch("/delete")
    } catch (error) {
        console.error(error)
    }
}

function setButtons() {
    buttons.forEach(button => {
        console.log(button)

        button.addEventListener("mousedown", (ev) => {
            let classList = button.classList
            classList.forEach((cls) => {
                if (cls == "add") {
                    flipTo(1)
                } else if (cls == "edit") {
                    flipTo(2)
                } else if (cls == "delete") {
                    // await requestDelete(currentPage)
                }

                if (cls == "next") {
                    flipTo(currentPage + 1)
                } else if (cls == "previous") {
                    flipTo(currentPage - 1)
                }
            })
        })

        button.addEventListener("mouseenter", () => {
            button.classList.add("button-hover")
        })

        button.addEventListener("mouseleave", () => {
            button.classList.remove("button-hover")
        })
    })
}

flipTo(0)
setButtons()
// }, 1000)