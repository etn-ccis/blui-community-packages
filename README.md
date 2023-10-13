### BLUI Community 

Welcome to the BLUI Community!

This repository is a shared space where teams can share UI components and resources with one another. The BLUI Community packages are supplemental packages to the core BLUI platform that have been sanctioned by the Brightlayer UI team.

## Project Structure

This repository is set up as a monorepo using [Yarn Workspaces](https://classic.yarnpkg.com/lang/en/docs/workspaces/) with Yarn 3. This hoists shared dependencies into a root-level node_modules folder to speed up dependency installation and also allows you to easily link dependencies on other packages that are defined in this repository.

All packages are defined in the `/packages` folder. The `/demos` folder holds demo projects that can be used to test and validate the packages, including a Storybook project for components.

## Getting Started

You can see a list of the available [packages](./packages/) along with a brief description of their contents in the `packages/` folder. Specific instructions for using packages can be found in their respective Readme files.

## Contributing

We would love to have you contribute to our community. Please review our [Contributing Guidelines](./documentation/CONTRIBUTING.md) and our [Code of Conduct](./documentation/CODE_OF_CONDUCT.md).