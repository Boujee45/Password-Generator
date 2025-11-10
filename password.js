function generatePassword(length = 12) 
{
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_{}|:"?<>~`';
    let allChars = lowercase + uppercase + numbers + symbols;
    let password = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }
    return password;
}

        // --- Event Listeners to tie JS to HTML ---

    const generateBtn = document.getElementById('generateBtn');
    const lengthInput = document.getElementById('passwordLength');
    const passwordOutput = document.getElementById('passwordOutput');
    const copyBtn = document.getElementById('copyBtn');
    const statusMsg = document.getElementById('statusMsg');

    generateBtn.addEventListener('click', () => {
        const length = parseInt(lengthInput.value) || 12; // Use input value or default to 12
        const newPassword = generatePassword(length);
        passwordOutput.textContent = newPassword;
        statusMsg.textContent = ''; // Clear status on new generation
    });

    copyBtn.addEventListener('click', async () => {
        const password = passwordOutput.textContent;
        try {
            await navigator.clipboard.writeText(password);
            statusMsg.textContent = 'Password copied to clipboard!';
        } catch (err) {
            statusMsg.textContent = 'Failed to copy password!';
            console.error('Copy failed: ', err);
        }
            setTimeout(() => statusMsg.textContent = '', 3000); // Clear message after 3s
    });
       