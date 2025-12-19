// ========================================
// 1. VARIABLES & CONFIG
// ========================================
const GAME_CONFIG = {
    maxEnergy: 100,
    minEnergy: 0,
    maxHappiness: 100,
    foodPower: 20,
    playPower: -15,
    sleepRestore: 30
};

let currentPet = null;
let selectedPetType = null;

// ========================================
// 2. OOP - CLASS DEFINITIONS
// ========================================

// Kelas Induk
class Pet {
    constructor(name, type) {
        this.name = name;
        this.type = type;
        this.energy = 50;
        this.happiness = 50;
        this.level = 1;
    }

    talk() {
        return this.name + ': Halo! Aku ' + this.type + '!';
    }

    getStatus() {
        return {
            name: this.name,
            energy: this.energy,
            happiness: this.happiness,
            level: this.level
        };
    }

    updateEnergy(amount) {
        this.energy = Math.max(0, Math.min(100, this.energy + amount));
    }

    updateHappiness(amount) {
        this.happiness = Math.max(0, Math.min(100, this.happiness + amount));
    }
}

// Kelas Turunan - Kucing
class Cat extends Pet {
    constructor(name) {
        super(name, 'Kucing');
        this.canClimb = true;
        this.imageUrl = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop';
    }

    meow() {
        this.updateHappiness(5);
        return this.name + ': Meowww~';
    }
}

// Kelas Turunan - Anjing
class Dog extends Pet {
    constructor(name) {
        super(name, 'Anjing');
        this.canFetch = true;
        this.imageUrl = 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop';
    }

    bark() {
        this.updateHappiness(5);
        return this.name + ': Woof woof!';
    }
}

// Kelas Turunan - Burung
class Bird extends Pet {
    constructor(name) {
        super(name, 'Burung');
        this.canFly = true;
        this.imageUrl = 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop';
    }

    sing() {
        this.updateHappiness(10);
        return this.name + ': Cuit cuit~';
    }
}

// ========================================
// 3. PROMISE - ASYNCHRONOUS ACTIONS
// ========================================

// Action 1: Cari Makanan
function searchFood(pet) {
    return new Promise((resolve, reject) => {
        const time = Math.random() * 2000 + 1000;
        const success = Math.random() > 0.2;
        
        setTimeout(() => {
            if (success) {
                const foodPower = Math.floor(Math.random() * 20) + 10;
                resolve({
                    message: pet.name + ' menemukan makanan!',
                    power: foodPower
                });
            } else {
                reject(pet.name + ' tidak menemukan makanan.');
            }
        }, time);
    });
}

// Action 2: Bermain
function playGame(pet) {
    return new Promise((resolve, reject) => {
        const time = Math.random() * 1500 + 1000;
        
        setTimeout(() => {
            if (pet.energy >= 15) {
                resolve({
                    message: pet.name + ' senang bermain!',
                    energyLoss: -15,
                    happinessGain: 20
                });
            } else {
                reject(pet.name + ' terlalu lelah untuk bermain.');
            }
        }, time);
    });
}

// Action 3: Tidur
function sleep(pet) {
    return new Promise((resolve) => {
        const time = 2000;
        
        setTimeout(() => {
            resolve({
                message: pet.name + ' bangun dengan segar!',
                energyGain: 30
            });
        }, time);
    });
}

// Action 4: Petualangan
function goAdventure(pet) {
    return new Promise((resolve, reject) => {
        const time = Math.random() * 3000 + 2000;
        const success = Math.random() > 0.4;
        
        setTimeout(() => {
            if (success && pet.energy >= 20) {
                const treasure = Math.floor(Math.random() * 30) + 10;
                resolve({
                    message: pet.name + ' menemukan harta karun!',
                    treasure: treasure,
                    energyLoss: -20
                });
            } else {
                reject(pet.name + ' kelelahan di petualangan.');
            }
        }, time);
    });
}

// ========================================
// 4. UI FUNCTIONS
// ========================================

function selectPet(type) {
    // Remove selected class from all cards
    document.querySelectorAll('.pet-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to clicked card
    event.target.closest('.pet-card').classList.add('selected');
    
    selectedPetType = type;
}

function startGame() {
    const petName = document.getElementById('petName').value.trim();
    
    if (!petName) {
        alert('Masukkan nama pet kamu!');
        return;
    }
    
    if (!selectedPetType) {
        alert('Pilih pet kamu dulu!');
        return;
    }
    
    // Create pet instance based on selection
    switch(selectedPetType) {
        case 'cat':
            currentPet = new Cat(petName);
            document.getElementById('specialBtnText').textContent = 'Meow';
            break;
        case 'dog':
            currentPet = new Dog(petName);
            document.getElementById('specialBtnText').textContent = 'Bark';
            break;
        case 'bird':
            currentPet = new Bird(petName);
            document.getElementById('specialBtnText').textContent = 'Sing';
            break;
    }
    
    // Update UI
    document.getElementById('petSelection').classList.add('hidden');
    document.getElementById('gameScreen').classList.remove('hidden');
    document.getElementById('petAvatarImg').src = currentPet.imageUrl;
    document.getElementById('petDisplayName').textContent = currentPet.name;
    
    updateStatus();
    addLog('Game dimulai! ' + currentPet.talk());
}

function updateStatus() {
    const status = currentPet.getStatus();
    
    // Update energy
    document.getElementById('energyValue').textContent = status.energy;
    document.getElementById('energyBar').style.width = status.energy + '%';
    
    // Update happiness
    document.getElementById('happinessValue').textContent = status.happiness;
    document.getElementById('happinessBar').style.width = status.happiness + '%';
    
    // Update level
    document.getElementById('levelValue').textContent = status.level;
}

function addLog(message) {
    const logContent = document.getElementById('logContent');
    const logItem = document.createElement('p');
    logItem.className = 'log-item';
    logItem.textContent = message;
    
    logContent.insertBefore(logItem, logContent.firstChild);
    
    // Keep only last 10 logs
    while (logContent.children.length > 10) {
        logContent.removeChild(logContent.lastChild);
    }
}

function disableButtons(disabled) {
    const buttons = ['searchBtn', 'playBtn', 'sleepBtn', 'adventureBtn', 'specialBtn'];
    buttons.forEach(btnId => {
        document.getElementById(btnId).disabled = disabled;
    });
}

function animatePet() {
    const petAvatar = document.getElementById('petAvatar');
    petAvatar.classList.add('action');
    setTimeout(() => {
        petAvatar.classList.remove('action');
    }, 500);
}

// ========================================
// 5. ASYNC/AWAIT - GAME ACTIONS
// ========================================

async function performAction(action) {
    disableButtons(true);
    animatePet();
    
    try {
        let result;
        
        switch(action) {
            case 'search':
                addLog(currentPet.name + ' pergi mencari makanan...');
                result = await searchFood(currentPet);
                currentPet.updateEnergy(result.power);
                addLog(result.message + ' (+' + result.power + ' energy)');
                break;
                
            case 'play':
                addLog(currentPet.name + ' sedang bermain...');
                result = await playGame(currentPet);
                currentPet.updateEnergy(result.energyLoss);
                currentPet.updateHappiness(result.happinessGain);
                addLog(result.message);
                break;
                
            case 'sleep':
                addLog(currentPet.name + ' sedang tidur...');
                result = await sleep(currentPet);
                currentPet.updateEnergy(result.energyGain);
                addLog(result.message + ' (+' + result.energyGain + ' energy)');
                break;
                
            case 'adventure':
                addLog(currentPet.name + ' pergi berpetualang...');
                result = await goAdventure(currentPet);
                currentPet.updateEnergy(result.energyLoss);
                currentPet.level++;
                addLog(result.message + ' (Level up: ' + currentPet.level + ')');
                break;
        }
        
        updateStatus();
        
    } catch (error) {
        addLog('Error: ' + error);
    } finally {
        disableButtons(false);
    }
}

function performSpecialAction() {
    animatePet();
    
    let message;
    switch(selectedPetType) {
        case 'cat':
            message = currentPet.meow();
            break;
        case 'dog':
            message = currentPet.bark();
            break;
        case 'bird':
            message = currentPet.sing();
            break;
    }
    
    addLog(message);
    updateStatus();
}

function resetGame() {
    if (confirm('Yakin ingin reset game?')) {
        document.getElementById('gameScreen').classList.add('hidden');
        document.getElementById('petSelection').classList.remove('hidden');
        document.getElementById('petName').value = '';
        document.getElementById('logContent').innerHTML = '<p class="log-item">Game dimulai! Selamat datang!</p>';
        
        document.querySelectorAll('.pet-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        currentPet = null;
        selectedPetType = null;
    }
}
