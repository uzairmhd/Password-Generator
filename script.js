let generateEl = document.getElementById("generateBtn");
let passwordEl1 = document.getElementById("passwordDisplay1");
let passwordEl2 = document.getElementById("passwordDisplay2");

function generateRandomPassword() {
    let passwordLength = 15;
    let characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
    let password = "";
    for (let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }
    return password;
}

function generatePassword() {
    // Generate two different passwords
    let password1 = generateRandomPassword();
    let password2 = generateRandomPassword();
    
    passwordEl1.style.color = "white";
    passwordEl1.textContent = password1;
    
    passwordEl2.style.color = "white";
    passwordEl2.textContent = password2;
}

// Copy password to clipboard when clicked - for password 1
passwordEl1.addEventListener("click", function() {
    let passwordText = passwordEl1.textContent;
    
    if (passwordText && passwordText.trim() !== "") {
        navigator.clipboard.writeText(passwordText).then(function() {
            let originalText = passwordEl1.textContent;
            passwordEl1.textContent = "Copied!";
            
            setTimeout(function() {
                passwordEl1.textContent = originalText;
            }, 1000);
        }).catch(function(err) {
            console.error("Failed to copy password: ", err);
        });
    }
});

// Copy password to clipboard when clicked - for password 2
passwordEl2.addEventListener("click", function() {
    let passwordText = passwordEl2.textContent;
    
    if (passwordText && passwordText.trim() !== "") {
        navigator.clipboard.writeText(passwordText).then(function() {
            let originalText = passwordEl2.textContent;
            passwordEl2.textContent = "Copied!";
            
            setTimeout(function() {
                passwordEl2.textContent = originalText;
            }, 1000);
        }).catch(function(err) {
            console.error("Failed to copy password: ", err);
        });
    }
});

