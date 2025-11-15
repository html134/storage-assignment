const usernameInput = document.getElementById('username');
const saveBtn = document.getElementById('save-btn');
const clearBtn = document.getElementById('clear-btn');
const displayName = document.getElementById('display-name');


// Function to display stored name
function loadName() {
const storedName = localStorage.getItem('savedName');
if (storedName) {
displayName.textContent = `Welcome back, ${storedName}!`;
} else {
displayName.textContent = '';
}
}


// Save button functionality
saveBtn.addEventListener('click', () => {
const name = usernameInput.value;
if (name.trim() !== '') {
localStorage.setItem('savedName', name);
loadName();
}
});


// Clear button functionality
clearBtn.addEventListener('click', () => {
localStorage.removeItem('savedName');
displayName.textContent = '';
});
window.addEventListener('load', loadName);