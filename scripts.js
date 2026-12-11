
const questions = [
    {
        question: "How often do you eat fruits?",
        options: ["Every day", "Sometimes", "Rarely"]
    },
    {
        question: "How much water do you drink daily?",
        options: ["1–2 litres", "2–3 litres", "Less than 1 litre"]
    },
    {
        question: "How often do you eat vegetables?",
        options: ["Every day", "Sometimes", "Rarely"]
    },
    {
        question: "Do you exercise regularly?",
        options: ["Yes", "Sometimes", "No"]
    },
    {
        question: "How many hours do you sleep?",
        options: ["Less than 6 hours", "6–8 hours", "More than 8 hours"]
    }
];

let currentQuestion = 0;
let answers = [];

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("options").innerHTML =
        q.options.map(option =>
            `<label><input type="radio" name="answer" value="${option}"> ${option}</label>`
        ).join("");

    document.getElementById("result").textContent = "";

    document.getElementById("nextBtn").textContent =
        currentQuestion === questions.length - 1 ? "Submit" : "Next";
}


function nextQuestion() {
    const selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
        document.getElementById("result").textContent =
            "Please select an answer.";
        return;
    }

    answers[currentQuestion] = selected.value;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showSuggestions();
    }
}

function showSuggestions() {
    let suggestions = [];

    if (answers[0] === "Rarely") {
        suggestions.push("🍎 Eat fresh seasonal fruits every day.");
    } else if (answers[0] === "Sometimes") {
        suggestions.push("🍊 Try including fruits in your daily meals.");
    }

    if (answers[1] === "Less than 1 litre") {
        suggestions.push("💧 Drink water regularly throughout the day.");
    } else if (answers[1] === "1–2 litres") {
        suggestions.push("💧 Maintain good hydration according to your activity and needs.");
    }

    if (answers[2] === "Rarely") {
        suggestions.push("🥦 Include green leafy vegetables in your meals.");
    } else if (answers[2] === "Sometimes") {
        suggestions.push("🥕 Try eating a variety of vegetables every day.");
    }

    if (answers[3] === "No") {
        suggestions.push("🏃 Start with simple activities like walking or cycling.");
    } else if (answers[3] === "Sometimes") {
        suggestions.push("🚶 Try to make physical activity a regular habit.");
    }

    if (answers[4] === "Less than 6 hours") {
        suggestions.push("😴 Maintain a regular sleep schedule and aim for 7–9 hours of sleep.");
    }

    if (suggestions.length === 0) {
        suggestions.push("🌟 Great! Continue maintaining your healthy habits.");
        suggestions.push("🥗 Eat a balanced diet, stay active and get enough sleep.");
    }

    document.querySelector(".survey-box").innerHTML = `
        <h2>🎉 Thank You for Participating!</h2>
        <h3>Your Personal Health Suggestions</h3>
        <p>Based on your answers, here are some suggestions:</p>
        <ul>
            ${suggestions.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <p>Small healthy changes can make a big difference!</p>
        <button onclick="location.reload()">Take Survey Again</button>
    `;
}

showQuestion();

function showFruitInfo() {
    alert(
        "FRUIT NUTRITION GUIDE\n\n" +
        "🍎 Apple: Fibre and Vitamin C – supports digestion.\n\n" +
        "🍌 Banana: Potassium and Vitamin B6 – supports muscles.\n\n" +
        "🍊 Orange: Vitamin C – supports immunity.\n\n" +
        "🥭 Papaya: Vitamins A and C – supports eyesight and immunity.\n\n" +
        "Guava: Vitamin C and fibre – supports digestion."
    );
}
function showVegetableInfo() {
    alert(
        "VEGETABLE NUTRITION GUIDE\n\n" +
        "🥕 Carrot: Vitamin A – supports eyesight.\n\n" +
        "🥦 Broccoli: Vitamins C and K – supports immunity and bone health.\n\n" +
        "🍅 Tomato: Vitamin C and lycopene – supports overall health.\n\n" +
        "🥬 Spinach: Iron, folate and Vitamin K – supports blood and bone health.\n\n" +
        "🥒 Cucumber: Water and Vitamin K – helps hydration."
    );
}
function showDairyInfo() {
    alert(
        "DAIRY PRODUCTS NUTRITION GUIDE\n\n" +
        "🥛 Milk: Calcium, Protein and Vitamin B12 – supports bones and muscles.\n\n" +
        "🧀 Cheese: Calcium and Protein – supports bone health.\n\n" +
        "🥣 Curd: Calcium, Protein and Vitamin B12 – supports bones and digestion.\n\n" +
        "🧈 Paneer: Protein and Calcium – supports muscle and bone health."
    );
}

function showGrainInfo() {
    alert(
        "WHOLE GRAINS NUTRITION GUIDE\n\n" +
        "🌾 Brown Rice: Fibre and B vitamins – supports digestion.\n\n" +
        "🌾 Oats: Fibre, Iron and Magnesium – supports heart health.\n\n" +
        "🌾 Wheat: Fibre and B vitamins – provides energy.\n\n" +
        "🌾 Ragi: Calcium and Iron – supports bones and healthy blood.\n\n" +
        "🌽 Maize: Fibre and B vitamins – supports digestion and energy."
    );
}

function showNutrientInfo(type) {

    const information = {
        A: "VITAMIN A\n\nFood sources:\n• Carrot\n• Sweet potato\n• Spinach\n• Mango\n\nBenefits:\n• Supports eyesight.\n• Maintains healthy skin.\n• Supports immunity.",

        B: "VITAMIN B\n\nFood sources:\n• Whole grains\n• Eggs\n• Milk\n• Bananas\n\nBenefits:\n• Helps produce energy.\n• Supports brain and nerve function.\n• Helps maintain healthy blood cells.",

        C: "VITAMIN C\n\nFood sources:\n• Orange\n• Guava\n• Lemon\n• Amla\n\nBenefits:\n• Supports immunity.\n• Helps wound healing.\n• Supports healthy skin.",

        D: "VITAMIN D\n\nSources:\n• Sunlight\n• Egg yolk\n• Fatty fish\n• Fortified milk\n\nBenefits:\n• Helps the body absorb calcium.\n• Supports strong bones.\n• Supports muscle function.",

        Calcium: "CALCIUM\n\nFood sources:\n• Milk\n• Curd\n• Cheese\n• Ragi\n• Sesame seeds\n\nBenefits:\n• Builds strong bones and teeth.\n• Supports muscle movement.\n• Helps nerve function.",

        Iron: "IRON\n\nFood sources:\n• Spinach\n• Beans\n• Lentils\n• Ragi\n• Meat\n\nBenefits:\n• Helps make haemoglobin.\n• Supports oxygen transport in the body.\n• Helps prevent iron deficiency."
    };

    alert(information[type]);
}

function showDietInfo(type) {

    const dietInfo = {

        fruits: "FRUITS AND VEGETABLES\n\n" +
        "🍎 Apple: Fibre and Vitamin C.\n" +
        "🍊 Orange: Vitamin C.\n" +
        "🥕 Carrot: Vitamin A.\n" +
        "🥬 Spinach: Iron and Vitamin K.\n\n" +
        "Benefits:\n" +
        "• Support immunity.\n" +
        "• Help digestion.\n" +
        "• Provide essential vitamins.",

        grains: "CEREALS AND GRAINS\n\n" +
        "🌾 Rice: Carbohydrates for energy.\n" +
        "🌾 Wheat: Fibre and B vitamins.\n" +
        "🥣 Oats: Fibre and magnesium.\n" +
        "🌾 Ragi: Calcium and iron.\n\n" +
        "Benefits:\n" +
        "• Provide energy.\n" +
        "• Support digestion.\n" +
        "• Help maintain good health.",

        protein: "PROTEIN FOODS\n\n" +
        "🥚 Eggs: Protein and Vitamin B12.\n" +
        "🫘 Beans: Protein and fibre.\n" +
        "🥜 Nuts: Protein and healthy fats.\n" +
        "🐟 Fish: Protein and omega-3 fats.\n\n" +
        "Benefits:\n" +
        "• Support muscle growth.\n" +
        "• Repair body tissues.\n" +
        "• Support body development.",

        milk: "MILK PRODUCTS\n\n" +
        "🥛 Milk: Calcium and protein.\n" +
        "🥣 Curd: Calcium and protein.\n" +
        "🧀 Cheese: Calcium and protein.\n" +
        "Paneer: Protein and calcium.\n\n" +
        "Benefits:\n" +
        "• Support strong bones.\n" +
        "• Maintain healthy teeth.\n" +
        "• Support muscle function."
    };

    alert(dietInfo[type]);
}

function showGalleryInfo(type) {

    const galleryInfo = {

        fruits:
        "FRESH FRUITS 🍎\n\n" +
        "Apple: Fibre and Vitamin C.\n" +
        "Orange: Vitamin C.\n" +
        "Banana: Potassium and Vitamin B6.\n" +
        "Papaya: Vitamins A and C.\n\n" +
        "Benefits: Support digestion and immunity.",

        vegetables:
        "FRESH VEGETABLES 🥦\n\n" +
        "Carrot: Vitamin A.\n" +
        "Spinach: Iron and Vitamin K.\n" +
        "Broccoli: Vitamins C and K.\n" +
        "Tomato: Vitamin C and lycopene.\n\n" +
        "Benefits: Provide vitamins, minerals and fibre.",

        meals:
        "HEALTHY MEALS 🥗\n\n" +
        "Rice or chapati: Energy.\n" +
        "Dal: Protein and iron.\n" +
        "Vegetables: Vitamins and minerals.\n" +
        "Curd: Calcium and protein.\n\n" +
        "Benefits: A balanced meal provides energy and nutrients."
    };

    alert(galleryInfo[type]);
}


// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCJycttOadazDVwYylu02S-j3GIpILqSrU",
    authDomain: "health-nutrition-reminder.firebaseapp.com",
    projectId: "health-nutrition-reminder",
    storageBucket: "health-nutrition-reminder.firebasestorage.app",
    messagingSenderId: "588359984343",
    appId: "1:588359984343:web:d257e9282b5a871f5bbc92",
    measurementId: "G-DH0EVEZZF9"

};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();

// USER REGISTRATION
function registerUser() {
    const username = document.getElementById("signupUsername").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const status = document.getElementById("signupStatus");

    if (!username || !email || !password || !confirmPassword) {
        status.textContent = "Please fill in all fields.";
        return;
    }

    if (password !== confirmPassword) {
        status.textContent = "Passwords do not match.";
        return;
    }

    if (password.length < 6) {
        status.textContent = "Password must contain at least 6 characters.";
        return;
    }

    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            return userCredential.user.updateProfile({
                displayName: username
            });
        })
        .then(() => {
            status.textContent = "Account created successfully! Please log in.";
        })
        .catch((error) => {
            status.textContent = error.message;
        });
}

// USER LOGIN
function loginUser() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const status = document.getElementById("loginStatus");

    if (!email || !password) {
        status.textContent = "Enter your email and password.";
        return;
    }

    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            status.textContent =
                "Welcome " + (userCredential.user.displayName || "User") + "!";
        })
        .catch((error) => {
            status.textContent = error.message;
        });
}

// FORGOT PASSWORD
function resetPassword() {
    const email = document.getElementById("loginEmail").value.trim();
    const status = document.getElementById("loginStatus");

    if (!email) {
        status.textContent = "Enter your email address first.";
        return;
    }

    auth.sendPasswordResetEmail(email)
        .then(() => {
            status.textContent = "Password reset email sent!";
        })
        .catch((error) => {
            status.textContent = error.message;
        });
}

async function subscribeHealthReminders() {
    const status = document.getElementById("subscriptionStatus");
    const user = auth.currentUser;

    if (!user) {
        status.textContent = "Please log in first.";
        return;
    }

    const selectedOptions = Array.from(
        document.querySelectorAll(".health-option:checked")
    ).map(option => option.value);

    if (selectedOptions.length === 0) {
        status.textContent = "Please select at least one reminder.";
        return;
    }

    try {
        const permission = await Notification.requestPermission();

        if (permission !== "granted") {
            status.textContent = "Please allow notifications in your browser.";
            return;
        }

        const registration = await navigator.serviceWorker.register(
            "/Health_Nutrition_Awareness/firebase-messaging-sw.js"
        );

        const messaging = firebase.messaging();

        const token = await messaging.getToken({
            vapidKey:"BD2fT1IgcW8R88PDNq3u5YXX6fDYwgsoiwzP1Fl9dvtigyoNFvh2xbDQ63dC8jF3kkHUAFNiYBKbmV0ajv0iOuk


",
            serviceWorkerRegistration: registration
        });

        if (!token) {
            status.textContent = "Could not generate notification token.";
            return;
        }

        await firebase.firestore()
            .collection("subscribers")
            .doc(user.uid)
            .set({
                username: user.displayName || "",
                email: user.email,
                categories: selectedOptions,
                notificationToken: token,
                subscribed: true,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

        status.textContent = "Subscription successful! 🎉";

    } catch (error) {
        console.error("Subscription error:", error);
        status.textContent = "Subscription failed: " + error.message;
    }
}
