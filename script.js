let isRotating = true;
let currentAnimation = 'rotate 20s infinite linear';

function createNumberBoxes(faceId) {
    const face = document.getElementById(faceId);
    const faceLabels = {
        'front': 'A',
        'back': 'B', 
        'right': 'C',
        'left': 'D',
        'top': 'E',
        'bottom': 'F'
    };

    const existingBoxes = face.querySelectorAll('.number-box');
    existingBoxes.forEach(box => box.remove());
    
    let existingLabel = face.querySelector('.face-label');
    if (!existingLabel) {
        const label = document.createElement('div');
        label.className = 'face-label';
        label.textContent = faceLabels[faceId];
        face.appendChild(label);
    }

    // Array angka tetap berdasarkan gambar (4x4 per sisi)
    const faceNumbers = {
        'front': [
            [26, 51, 72, 77],
            [41, 87, 51, 66],
            [70, 97, 58, 70],
            [51, 95, 81, 25]
        ],
        'back': [
            [36, 40, 58, 92],
            [25, 44, 22, 84],
            [73, 62, 60, 66],
            [32, 22, 31, 53]
        ],
        'right': [
            [35, 58, 82, 49],
            [58, 84, 35, 50],
            [34, 28, 47, 51],
            [85, 68, 74, 36]
        ],
        'left': [
            [21, 24, 54, 87],
            [97, 45, 63, 32],
            [69, 22, 25, 36],
            [61, 40, 57, 24]
        ],
        'top': [
            [49, 41, 42, 52],
            [66, 20, 86, 59],
            [75, 65, 89, 24],
            [96, 34, 76, 29]
        ],
        'bottom': [
            [97, 64, 65, 81],
            [36, 79, 25, 49],
            [78, 22, 83, 44],
            [88, 93, 64, 76]
        ]
    };

    const numbers = faceNumbers[faceId];
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const box = document.createElement('div');
            box.className = 'number-box';
            box.textContent = numbers[i][j]; // Menggunakan angka tetap
            face.appendChild(box);
        }
    }
}

function initializeCube() {
    const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
    faces.forEach(face => createNumberBoxes(face));
}

function pauseRotation() {
    const cube = document.getElementById('cube');
    cube.style.animationPlayState = 'paused';
    isRotating = false;
}

function resumeRotation() {
    const cube = document.getElementById('cube');
    cube.style.animationPlayState = 'running';
    isRotating = true;
}

function adjustSpeed(speed) {
    const cube = document.getElementById('cube');
    const speedValue = document.getElementById('speedValue');
    
    speedValue.textContent = speed + 'x';
    
    const duration = 21 - (speed * 2);
    currentAnimation = `rotate ${duration}s infinite linear`;
    
    if (isRotating) {
        cube.style.animation = currentAnimation;
    }
}

function calculateFaceSums() {
    const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
    const faceLabels = ['A', 'B', 'C', 'D', 'E', 'F'];
    const sums = {};
    
    faces.forEach((faceId, index) => {
        const face = document.getElementById(faceId);
        const numberBoxes = face.querySelectorAll('.number-box');
        let sum = 0;
        
        numberBoxes.forEach(box => {
            sum += parseInt(box.textContent);
        });
        
        sums[faceLabels[index]] = sum;
    });
    
    return sums;
}

function findMaxSumFace(sums) {
    let maxSum = 0;
    let maxFace = '';
    
    for (const [face, sum] of Object.entries(sums)) {
        if (sum > maxSum) {
            maxSum = sum;
            maxFace = face;
        }
    }
    
    return { face: maxFace, sum: maxSum };
}

function checkAnswer() {
    const sideGuess = document.getElementById('sideGuess').value;
    const sumGuess = parseInt(document.getElementById('sumGuess').value);
    const resultDiv = document.getElementById('quizResult');
    
    if (!sideGuess || !sumGuess) {
        resultDiv.innerHTML = '⚠️ Mohon isi kedua field terlebih dahulu!';
        resultDiv.className = 'quiz-result info';
        return;
    }
    
    const faceSums = calculateFaceSums();
    const maxSumData = findMaxSumFace(faceSums);
    
    const sideCorrect = sideGuess === maxSumData.face;
    const sumCorrect = sumGuess === maxSumData.sum;
    
    if (sideCorrect && sumCorrect) {
        resultDiv.innerHTML = `🎉 BENAR! Sisi ${maxSumData.face} memiliki jumlah terbesar: ${maxSumData.sum}`;
        resultDiv.className = 'quiz-result correct';
    } else {
        resultDiv.innerHTML = '❌ SALAH! Coba lagi dengan lebih teliti.';
        resultDiv.className = 'quiz-result incorrect';
    }
}

document.getElementById('cube').addEventListener('mouseenter', function() {
    if (isRotating) {
        this.style.animationPlayState = 'paused';
    }
});

document.getElementById('cube').addEventListener('mouseleave', function() {
    if (isRotating) {
        this.style.animationPlayState = 'running';
    }
});

window.addEventListener('load', initializeCube);

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('number-box')) {
        e.target.style.background = 'rgba(255, 215, 0, 0.9)';
        e.target.style.color = '#333';
        
        setTimeout(() => {
            e.target.style.background = 'rgba(255, 255, 255, 0.9)';
            e.target.style.color = '#333';
        }, 500);
    }
});