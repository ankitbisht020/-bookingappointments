# 📅 ScheduleApp — Appointment Booking App

A production-ready React Native (Expo) mobile application for booking appointments with service providers. Built with clean architecture, custom hooks, and local AsyncStorage persistence.

#App LInk
https://expo.dev/accounts/ankitbisht020/projects/4NF/builds/5871d36f-ebbc-49a5-bb61-111f0883b952
---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your Android/iOS device (for testing)

### Installation

```bash
# 1. Clone / open the project
cd <project-directory>

# 2. Install dependencies
npm install

# 3. Start the Expo development server
npx expo start
```

Scan the QR code in Expo Go to run on your device, or press `a` for Android emulator.

---

## 📦 Dependencies

```bash
npm install @react-navigation/native @react-navigation/native-stack \
  @react-navigation/bottom-tabs react-native-screens \
  react-native-safe-area-context @react-native-async-storage/async-storage
```

---

## 📂 Folder Structure

```
/
├── App.js                          # Root entry — auth gate
└── src/
    ├── assets/                     # Images, fonts (future use)
    ├── components/
    │   ├── LoadingSpinner.js       # Full-screen / inline loader
    │   ├── EmptyState.js           # Empty list placeholder
    │   ├── SearchBar.js            # Search input with clear button
    │   ├── ProviderCard.js         # Provider list card
    │   ├── AppointmentCard.js      # Appointment list card + cancel
    │   ├── TimeSlotPicker.js       # Slot grid (available/booked/selected)
    │   └── DatePicker.js           # Horizontal date carousel
    ├── data/
    │   └── providers.js            # Mock providers & time slots
    ├── hooks/
    │   ├── useAuth.js              # Auth state management
    │   ├── useAppointments.js      # Appointment CRUD + slot checking
    │   └── useProviders.js         # Provider search & category filter
    ├── navigation/
    │   ├── AuthNavigator.js        # Login/Register stack
    │   └── AppNavigator.js         # Bottom tabs + Home stack
    ├── screens/
    │   ├── auth/
    │   │   ├── LoginScreen.js
    │   │   └── RegisterScreen.js
    │   ├── home/
    │   │   ├── HomeScreen.js
    │   │   └── ProviderDetailScreen.js
    │   ├── booking/
    │   │   └── BookingScreen.js
    │   ├── appointments/
    │   │   └── MyAppointmentsScreen.js
    │   └── profile/
    │       └── ProfileScreen.js
    ├── services/
    │   ├── storageService.js       # AsyncStorage wrapper
    │   ├── authService.js          # Register / Login / Logout
    │   └── appointmentService.js   # Book / Cancel / Slot conflict
    └── utils/
        ├── constants.js            # Colors, keys, spacing
        └── helpers.js              # Date utils, validation, ID gen
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **Authentication** | Register, Login, Logout with session persistence |
| **Provider Browser** | 8 mock providers (Doctor, Trainer, Consultant) |
| **Search & Filter** | Live search by name/specialization + category chips |
| **Provider Detail** | Full profile with stats, description, available days |
| **Appointment Booking** | 14-day date carousel + 8 time slots per day |
| **Double-Booking Prevention** | Booked slots are disabled in real time |
| **My Appointments** | List of active bookings with pull-to-refresh |
| **Cancel Appointment** | Confirmation dialog, instant list update |
| **Persistence** | All data survives app restart via AsyncStorage |
| **Empty States** | Friendly messages when lists are empty |
| **Loading States** | Spinners during async data operations |
| **Validation** | Email format, password length, name check |

---

## 🧭 Navigation Structure

```
RootNavigator (App.js)
├── AuthNavigator (no session)
│   ├── LoginScreen
│   └── RegisterScreen
└── AppNavigator (logged in) — Bottom Tabs
    ├── HomeStack
    │   ├── HomeScreen (Provider List)
    │   ├── ProviderDetailScreen
    │   └── BookingScreen
    ├── MyAppointmentsScreen
    └── ProfileScreen
```

---

## 📱 APK Build (Expo EAS)

```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login to Expo account
eas login

# 3. Configure EAS
eas build:configure

# 4. Build APK for Android
eas build -p android --profile preview

# The APK download link will appear after build completes (~10-15 min)
```

For a local APK (no Expo account needed):
```bash
npx expo run:android --variant release
```

---

## 🔧 Assumptions

1. **No backend** — all data stored locally via AsyncStorage
2. **Passwords are stored plain-text** locally (mock only; use hashing in production)
3. **Provider avatars** use `randomuser.me` CDN URLs
4. **Slot availability** is global (any user booking a slot blocks it for all users on that device)
5. **Cancellation** marks appointments as `cancelled` status (soft delete)

---

## 🛠️ Tech Stack

- **React Native** (Expo SDK)
- **JavaScript** (ESNext, no TypeScript)
- **React Navigation** v6 (Stack + Bottom Tabs)
- **AsyncStorage** for local data persistence
- **Functional Components** + React Hooks throughout
