const btn = document.querySelector(".btn")
const input = document.querySelector(".my-input")
const box = document.querySelector(".list")


btn.addEventListener("click", () => {
    const value = input.value.trim()
    if (value === "") return
    const div = document.createElement("div")
    div.classList.add("item")
    div.innerHTML = `
    <p>${value}</p>
                    <div class="flex">
                        <button class="editing-btn green">Edit</button>
                        <button class="editing-btn red">Remove</button>
                    </div>
   `

    box.appendChild(div);

    input.value = ""

    const editBtn = div.querySelector(".green")
    const deleteBtn = div.querySelector(".red")


    deleteBtn.addEventListener("click", (e) => {
        div.remove()
    })


    editBtn.addEventListener("click", () => {
        const p = div.querySelector("p"); // find the <p> inside this card
        input.value = p.textContent
        div.remove()
        input.focus()
        btn.textContent = "Edit"



    });

})

