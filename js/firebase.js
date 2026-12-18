import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

    import {
      getFirestore,
      collection,
      addDoc,
      serverTimestamp
    } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

    // Firebase configuration
    const firebaseConfig = {
      apiKey: "YOUR_EXISTING_API_KEY",
      authDomain: "mareva-b0d39.firebaseapp.com",
      projectId: "mareva-b0d39",
      storageBucket: "mareva-b0d39.firebasestorage.app",
      messagingSenderId: "1032399816829",
      appId: "1:1032399816829:web:414e71e8cc88bc0bdac914"
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);

    // Make the submission function available to script.js
    window.marevaFirebaseReady = Promise.resolve({
      saveInquiry: async (data) => {
        return await addDoc(collection(db, "inquiries"), {
          ...data,
          status: "New",
          createdAt: serverTimestamp()
        });
      },
      saveBooking: async (data) => {
        return await addDoc(collection(db, "bookings"), {
          ...data,
          status: "New",
          createdAt: serverTimestamp()
        });
      },

      saveProjectRequest: async (data) => {
  return await addDoc(collection(db, "project_requests"), {
    ...data,
    status: "New",
    createdAt: serverTimestamp()
  });
},
    });

    console.log("MAREVA Firebase initialized successfully.");