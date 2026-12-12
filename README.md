# Goal Tracker
By: Ethan Pothier and Mikhail Azaranka (Group 12)

## Application Description

Goal Tracker is our mobile app to help individuals to track their personal goals. Every person has their own account, they login, add/remove and view their own goals, after completing one, the person can mark their goal as completed.
The app was created using React and Expo with the use of Firebase to store goals and accounts. 

## Application Features

- **User accounts:** Users can create their account with using personal email and password.

- **Overview:** Shows an account holder their current goals and the number of completed goals. It also gives users shortcuts to add or manage their goals.

- **Add Goal:** Allows a user to create a new goal by entering its goal name, due date and write a small description about it. 

- **Manage Goals:** Shows the user's current goals and lets the user to either remove a goal or mark it as completed.

- **Goal storage:** Goals are saved using Google Firebase and is also connected to the logged in user's account.

- **Completed goals:** The app keeps track of how many goals the user has completed so far.

- **Random jokes:** The Overview screen displays a random joke using JokeAPI. Users can press a New Joke button to get randomly generated joke.

- **Navigation:** Uses React Navigation to move between our Login, Overview, Add Goal and Manage Goals screens.

- **State management:** Redux Toolkit and React Redux are used to manage goal information while the app is running.

## Installation Instructions

### Prerequisites

- Node.js and npm
- Git
- Expo Go app, or a supported emulator for an Android or IOS

### Steps

1. Install project dependencies:

   npm install

2. Start your Expo server:

   npx expo start

3. Open your application.

4. Create an account using an email and password, or log in using an existing account.

## Data Source / API Used

### JokeAPI

- **Website:** https://v2.jokeapi.dev/
- **Endpoint:** `https://v2.jokeapi.dev/joke/Any?safe-mode`
- **Data used:** Random joke text
- **How it is used:** The Overview screen uses `fetch()` to request a random joke from JokeAPI.

### Firebase Authentication

Firebase Authentication is used for user accounts.
It is used to for:

- Creating new accounts using general email and password
- Logs users into existing accounts
- Logs users out of their accounts
- Identify the currently logged-in user

Each Firebase account has its own user ID, which is used to separate the user's saved goals from other accounts.

### Firebase Cloud Firestore

Cloud Firestore is used to save the user's goal information.

Each user's goals are stored under their Firebase user ID

Goal document contains information such as:

- Goal name
- Due date
- Description

Firestore is also used to save the user's completed goal count.

## Required Configuration

### Firebase

The project needs a Firebase project for Authentication and Cloud Firestore.

The Firebase setup is located in:

`firebase/firebase.js`

The Firebase project needs:

- Email/Password Authentication enabled
- Cloud Firestore database created
- Firestore security rules configured
- Firebase configuration added to `firebase/firebase.js`

Each user's goals are saved separately to their account. When a user logs in to their account, they will only see and manage their own goals.

### JokeAPI

No API key is required for JokeAPI. The application only needs an internet connection to retrieve jokes.
