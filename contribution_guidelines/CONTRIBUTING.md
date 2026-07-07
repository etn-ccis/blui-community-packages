# Contributing to BLUI Community

Thank you for helping to make Brightlayer UI projects great and being a part of the Brightlayer UI community. Here are a few guidelines that will help you along the way.

-   [Code of Conduct](#code-of-conduct)
-   [Ways to Contribute](#ways-to-contribute)
-   [Branching Strategy](#branching-strategy)
    -   [Branch Naming Convention](#branch-naming-convention)
-   [Commit Message Convention](#commit-message-convention)
-   [Making a Pull Request](#making-a-pull-request)
    -   [Acceptance Criteria](#acceptance-criteria)
-   [Additional Requirements](#additional-requirements)
-   [Reusability Principles](#reusability-principles)

## Code of Conduct

Brightlayer UI has adopted the [Contributor Covenant](https://www.contributor-covenant.org/) as its Code of Conduct, and we expect project participants to adhere to it. Please read [the document](./CODE_OF_CONDUCT.md) so that you can understand what will and will not be tolerated.

## Ways to Contribute

There are many ways to contribute to the Brightlayer UI Community (code contribution is just one aspect of it). Here are some ways you can help:

-   Reporting and/or fixing bugs
-   Suggesting and/or implementing new ideas
-   Adding to or improving our documentation
-   Adding new code examples, components, libraries, or packages
-   Improving our CI/CD pipeline / automation

## Branching Strategy

This monorepo follows the [GitHub Flow](https://githubflow.github.io/) branching strategy. The primary branch is `main`, which represents the latest deployed code for all packages in the repository. You may create feature branches off of the main branch to work on (for bug fixes, new features, new packages, etc.). When this work is ready to deploy to production, you can create a Pull Request to merge those changes into the main branch. Because this is a monorepo containing multiple independent packages, we do not have a dedicated `develop` branch, as this does not offer any benefit when different packages may be at different stages of readiness for deployment.

### Branch Naming Convention

We follow a strict branch naming policy enforced by Git hooks. Branches must follow this pattern:

```
<type>(<package-name>)/blui-<JIRA-ID>[-optional-description]
```

Where:
-   `<type>` is one of: `feature`, `bugfix`, `improvement`, or `package`
-   `<package-name>` is the lowercase package name with hyphens
-   `<JIRA-ID>` is the numeric JIRA ticket ID
-   `[-optional-description]` is an optional lowercase description with hyphens

Branch names must be in lowercase / kebab case (use hyphens/dashes between words). Bugfix branches should ALWAYS have an accompanying issue logged in the issues tab.

Example valid branch names:
-   `feature(package-one)/blui-1234`
-   `feature(package-one)/blui-1234-add-new-component`
-   `bugfix(package-two)/blui-5678-fix-layout-issue`
-   `improvement(package-three)/blui-9999`
-   `package(new-package)/blui-2000`

Protected branches (`main`, `master`, `dev`) are exempt from this naming convention.

Failure to follow these conventions will result in your commit being rejected by the pre-commit hook.

## Commit Message Convention

We enforce a strict commit message convention to preserve consistency throughout the repository. With many people from many teams contributing in a shared space, this helps to improve the long-term maintainability of the repository.

Our commit message format mirrors the format used for branch names and is enforced through Git Hooks / Commitlint.

Commit messages should:

-   begin with feat, fix, docs, chore, style, refactor, test, or revert (based on the nature of the included work)
-   include a parenthetical scope referencing the affected package (e.g., feat(package-one):)
-   use the imperative mood in the subject line, e.g., `add capability X` instead of `added capability X`
-   be concise but descriptive

Example valid commit messages:
-   feat(package-one): add new XX component
-   fix(package-two): add bounds checking to input check
-   docs(package-three): add contributing section to readme
-   test(package-four): fix flaky unit tests


## Making a Pull Request

Development on packages should always go through the pull request process. Code should never be pushed directly to the main branch or to any branches serving as the working branch for a given package prior to release.

Each package in this repository will have a dedicated working branch for any long-running work in progress. Pull requests should target this working branch. When the package is ready to publish, a pull request should be raised from the working branch into main.

Pull requests should:

-   Target the package working branch (`package(package-name)/development`) or `main` branch (for deploying/publishing latest)
-   Have a clear and descriptive title
-   Adhere to the Pull Request template
-   Reference any issue(s) that are fixed (i.e., 'Fixes #XX')
-   Briefly describe at a high level what is being proposed/added/changed
-   Use a bulleted list to highlight the key changes/additions

### Acceptance Criteria

In order for code to be accepted into this repository it must be:
-   written in TypeScript / strongly typed
-   unit tested with at least 80% coverage of lines and branches
    - all tests must PASS
-   linted and prettiered using the BLUI lint and prettier [configurations](https://github.com/etn-ccis/blui-code-standards)
-   adherent to the Material Design and BLUI design principles
-   reviewed and approved by a designated code owner and/or repository maintainer
-   able to pass any other checks set out by the package owners

## Additional Requirements

In addition to the above, any packages that are part of the BLUI Community repository must:

-   Follow semantic versioning (major.minor.patch)
-   Maintain a CHANGELOG.md file in the root of the package following the [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format.
-   Designate a code owner for the package who will be responsible for reviewing and approving future contributions
-   Add elements from the package into one of the demo projects
-   Provide a README.md file in the root of the package that describes the package in detail along with how to use it and how to contribute to it.
    - Documentation should be complete enough that anyone will be able to follow it to run the project, etc.


## Reusability Principles

When working on code that is shared with others, you should strive to make it maximally reusable for different potential use cases. Check out our [Reusability Guidelines](./REUSABILITY.md) for tips on how to achieve this.