# BLUI Community 

Welcome to the BLUI Community!

This repository is a shared space where teams can share UI components and resources with one another. The BLUI Community packages are supplemental packages to the core BLUI platform that have been sanctioned by the Brightlayer UI team.

## Project Structure

This repository is set up as a monorepo using [Yarn Workspaces](https://classic.yarnpkg.com/lang/en/docs/workspaces/) with Yarn 3. This hoists shared dependencies into a root-level node_modules folder to speed up dependency installation and also allows you to easily link dependencies on other packages that are defined in this repository.

All packages are defined in the `/packages` folder. The `/demos` folder holds demo projects that can be used to test and validate the packages, including a Storybook project for components.

## Getting Started

You can see a list of the available [packages](./packages/) along with a brief description of their contents in the `packages/` folder. Specific instructions for using packages can be found in their respective Readme files.

## Documentation

For detailed information on using each package, please refer to the [BLUI Community Packages Documentation](./docs/README.md).

## Running Locally

To run the demo projects and the docs project locally, follow these steps:

1. **Install dependencies**:
    ```sh
    yarn install
    ```

2. **Run the demo projects**:
    Navigate to the specific demo project directory and start the development server:
    ```sh
    cd demos/<demo-project>
    yarn start
    ```

3. **Run the docs project**:
    Navigate to the docs directory and start the development server:
    ```sh
    cd docs
    yarn dev
    ```

## Contributing

We would love to have you contribute to our community. Please review our [Contributing Guidelines](./contribution_guidelines/CONTRIBUTING.md) and our [Code of Conduct](./contribution_guidelines/CODE_OF_CONDUCT.md).

simple test