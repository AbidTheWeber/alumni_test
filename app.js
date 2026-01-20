// This runs on whichever page links to this script
console.log("JavaScript is loaded and running!");

const updateBtn = document.getElementById('updateBtn');

if (updateBtn) {
    updateBtn.addEventListener('click', () => {
        const input = document.getElementById('statusInput').value;
        const feedback = document.getElementById('feedback');
        
        if (input) {
            feedback.innerText = `Successfully updated to: "${input}" (Local Test)`;
            feedback.style.color = "green";
        } else {
            feedback.innerText = "Please enter something!";
            feedback.style.color = "red";
        }
    });
}