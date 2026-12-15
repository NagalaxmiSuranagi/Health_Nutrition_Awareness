
const admin = require("firebase-admin");

const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT
);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
const messaging = admin.messaging();

const reminders = {
    water: {
        title: "💧 Drink Water",
        body: "Remember to drink water and stay hydrated!"
    },
    food: {
        title: "🥗 Healthy Food",
        body: "Choose fresh and nutritious food today!"
    },
    exercise: {
        title: "🏃 Exercise Time",
        body: "Take a short walk or do some physical activity!"
    },
    sleep: {
        title: "😴 Healthy Sleep",
        body: "Maintain a healthy sleep routine!"
    },
    hygiene: {
        title: "🧼 Personal Hygiene",
        body: "Take care of your personal hygiene today!"
    },
    mental: {
        title: "🧘 Mental Wellness",
        body: "Take a moment to relax and care for your mind!"
    }
};

async function sendReminders() {
    const snapshot = await db.collection("subscribers")
        .where("subscribed", "==", true)
        .get();

    console.log("Subscribers found:", snapshot.size);

    for (const doc of snapshot.docs) {
        const user = doc.data();

        if (!user.notificationToken ||
            !Array.isArray(user.categories) ||
            user.categories.length === 0) {
            continue;
        }

        const selected = user.categories.filter(
            category => reminders[category]
        );

        if (selected.length === 0) continue;

        // Rotate through the user's selected reminder types.
        const hour = new Date().getUTCHours();
        const category = selected[hour % selected.length];
        const reminder = reminders[category];

        try {
            await messaging.send({
                token: user.notificationToken,
                notification: {
                    title: reminder.title,
                    body: reminder.body
                }
            });

            console.log("Reminder sent to:", doc.id);

        } catch (error) {
            console.error("Notification failed for:", doc.id, error.message);
        }
    }
}

sendReminders()
    .then(() => {
        console.log("Reminder process completed.");
    })
    .catch(error => {
        console.error(error);
        process.exitCode = 1;
    });
