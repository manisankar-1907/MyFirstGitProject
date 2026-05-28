const myName = document.getElementById('myName');
const theButton = document.getElementById('theButton')

function changeName() {
    if (myName.textContent == "Hello Chigaboo 🚀") {
        myName.textContent = 'Hello Mani Sankar! 🚀';
        theButton.textContent = "Click to see my nick name!";
    }
    else {
        myName.textContent = 'Hello Chigaboo 🚀';
        theButton.textContent = "Click to see my real name!";
    }
}