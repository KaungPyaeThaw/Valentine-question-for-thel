// 1. Add a counter to track how many times "No" was clicked
var noClickCount = 0;

function selectOption(option) {
    if (option === 'yes') {
        window.location.href = 'yes.html';
    } else if (option === 'no') {
        noClickCount++; // Increase the count each time
        
        // Update the button text
        document.getElementById('no-button').innerText = 'Tagal lrrr?'; 

        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2;
        yesButton.style.fontSize = newSize + 'px';

        // Call the updated GIF function
        displaySadCat();
    }
}

function displayCat() {
    var imageContainer = document.getElementById('image-container');
    var catImage = new Image();
    catImage.src = 'Happycat.gif';
    catImage.alt = 'Cute Cat';

    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

function displaySadCat() {
    var imageContainer = document.getElementById('image-container');
    imageContainer.innerHTML = ''; 

    var sadCatImage = new Image();
    
    // 2. Logic to change the source based on the click count
    if (noClickCount === 1) {
        sadCatImage.src = 'Sadcat.gif';
    } else {
        sadCatImage.src = 'sadcat2.gif'; // After the 1st click, it stays or moves to cat 2
    }
    
    sadCatImage.alt = 'Sad Cat';
    imageContainer.appendChild(sadCatImage);
}

displayCat();