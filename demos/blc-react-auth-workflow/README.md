This project is a sample that demonstrates how to use [@brightlayer-ui/react-auth-workflow](https://www.npmjs.com/package/@brightlayer-ui/react-auth-workflow). It includes a sample Home screen with buttons to log out and change password. If the user is not authenticated, he/she will be presented with the authentication workflow with screens for Log In, Forgot Password, Support, and Registration.

It was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

### `yarn test`

Launches the test runner in the interactive watch mode.<br />
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br />
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `yarn eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

---
## Developer Instructions

### Initialize the yarn workspace

Open a terminal at the root and run `yarn install` to install all dependencies for all packages and example projects.

You'll also need to add any git submodules by running `yarn initialize:submodules`

> **note**: You'll need to run `yarn install` from the root once the git submodules are initialized to install all of the git submodule package dependencies.

### Setting up packages to watch and build

When working on this example project you will likely need to update the local packages to make updates to the core packages. In order to not have to rebuild after every change manually a watcher has been set up. To make use of these watchers do the following:

Open a 2nd terminal and from the root of blui-community-packages run: `cd packages/blc-react-auth-workflow && yarn watch`

Open a 3nd terminal and from the root of blui-community-packages run: `cd packages/blui-react-workflows/login-workflow && yarn watch`

### Working on the example project

Open a 4th terminal and `cd demos/blc-react-auth-workflow`

After the 2 local packages are built you should be able to start the example project with `yarn start`

### Running the mock server for BLCLogin method

Open an additional terminal and `cd mock-servers/blc-react-auth-workflow && npm install && npm run start`