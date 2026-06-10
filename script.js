let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector("#reset-btn")
let newGameBtn = document.querySelector("#new-btn")
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector(".msg")

let turnO = true;
const winningPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [3, 4, 5],
    [1, 4, 7],
    [2, 5, 8],
    [6, 7, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const resetGame = () => {
    turnO = true
    enableBoxes()
    msgContainer.classList.add("hide")
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("button is clicked!");
        // box.innerHTML = "kad"
        if (turnO) {
            // box.innerHTML = Style.background-color: "aqua"
            box.innerHTML = "O"
            turnO = false
        }
        else {
            box.innerHTML = "X"
            turnO = true
        }
        box.disabled = true

        checkWinner()
    });
});

const disableBoxes = () => {
    for (const box of boxes) {
        box.disabled = true
    }
}

const enableBoxes = () => {
    for (const box of boxes) {
        box.disabled = false
        box.innerHTML = ""
    }
}

const showWinner = (winner) => {
    msg.innerText = `Conratulations, Winner is ${winner}`
    msgContainer.classList.remove("hide")
    disableBoxes()
}

const checkWinner = () => {
    for (let patterns of winningPatterns) {

        // console.log(patterns[0],patterns[1],patterns[2])
        // console.log(boxes[patterns[0]].innerText , boxes[patterns[1]].innerText , boxes[patterns[2]].innerText)

        let pos1Val = boxes[patterns[0]].innerText
        let pos2Val = boxes[patterns[1]].innerText
        let pos3Val = boxes[patterns[2]].innerText

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("Winner!", pos1Val)

                showWinner(pos1Val);
            }
        }
    }
}

newGameBtn.addEventListener("click", resetGame)

resetBtn.addEventListener("click", resetGame)