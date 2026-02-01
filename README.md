# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)


# 📘 React.js Study Notes

------------------------------------------------------------------------

## 1. Big Picture: Why React?

-   Learning JavaScript libraries can feel overwhelming.
-   There are many choices and no clear step-by-step path.
-   React.js is one of the most popular choices worldwide.

### Learning Path Goals

-   Start from JSX basics
-   Learn core concepts (components, props, state)
-   Move to hooks and data fetching
-   Build real projects
-   Build mobile apps (via React Native)

------------------------------------------------------------------------

## 2. What is React?

-   React = Frontend JavaScript library for building user interfaces
    (UI)
-   Originally developed by Facebook
-   Maintained by Meta and the open-source community

### Strengths

-   Easy to understand
-   Cross-platform support
-   Strong community
-   Loved by developers

### React vs Others

-   Main competitors: Vue, Angular
-   Mainly used for Single Page Applications (SPA)

------------------------------------------------------------------------

## 3. Key Idea: Virtual DOM

-   Uses a Virtual DOM
-   Faster than real DOM updates
-   Updates only changed parts

------------------------------------------------------------------------

## 4. Prerequisites

-   JavaScript (ES6+)
-   import/export
-   Arrow functions
-   Destructuring
-   Async/Await

------------------------------------------------------------------------

## 5. Components

-   Component-based architecture
-   Reusable UI parts
-   Functional components preferred

------------------------------------------------------------------------

## 6. JSX

-   HTML-like syntax in JavaScript
-   Use className instead of class
-   Use {} for expressions

------------------------------------------------------------------------

## 7. Setup

``` bash
npx create-react-app .
npm start
```

------------------------------------------------------------------------

## 8. Project Structure

-   package.json
-   node_modules
-   public/
-   src/

------------------------------------------------------------------------

## 9. Dynamic UI

-   Variables in JSX
-   Conditional rendering

------------------------------------------------------------------------

## 10. Props

-   Pass data into components
-   Similar to function arguments

------------------------------------------------------------------------

## 11. State

``` jsx
const [count, setCount] = useState(0);
```

------------------------------------------------------------------------

## 12. Events

-   onClick
-   onChange

------------------------------------------------------------------------

## 13. useEffect

``` jsx
useEffect(() => {}, []);
```

------------------------------------------------------------------------

# End of Notes
