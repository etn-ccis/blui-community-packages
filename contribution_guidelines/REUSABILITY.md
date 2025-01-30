# Reusability Principles

Here we lay out some of the common principles for developing maximally reusable UI code. The Brightlayer UI team works exclusively on reusable platform code, and these are the principles that we follow.


## What is reusability?

Reusability refers to the ability for other teams to easily consume / extend code that you have developed for use in their application. This also applies to sharing code between different projects of your own. At its heart, reusability means we build things once and use them in many different places.


## Reusability Principles for UI

These are some of the key principles we follow, in no particular order:

1.	Replace duplicated code / logic with shared modules
    -	If you have UI elements that appear in multiple places, turn them into components
    -	Reusable logic should be moved to shared functions
2.	Think about future use cases when defining your components
    -	Don’t build just for the current needs of your project but think about how those needs might evolve in the future or what other projects may need from a similar component
    -	Allow for a reasonable level of overrides / customizability within your components, but don’t go overboard — it’s okay to remain opinionated on some things
    -	For React, a good rule of thumb is to always extend the props of the base / root element of your component (e.g., if you are building a custom card component that starts with a Card from MUI, you component should support all of the props that the Card supports, plus any custom props you need for your version).
3.	Build dumb components
    -	Isolate the business logic from your components
    -	Reusable components should be defined by their inputs and outputs and leave the business logic / apis / etc. in separate wrapper components. 
    -	This will have the added benefit of making your components more testable
4.	Components should be well-tested
    -	Shoot for at least 80% of lines and 80% of branches covered through unit testing
5.	Adopt and adhere to a common code formatting and style
    -	Use Prettier & ESLint to enforce these standards
    -	These standards should be uniform across all of your projects
    -	Ideally, you are using the same or similar rules as other teams too (consider using our BLUI packages)
6.	Use effective / consistent naming
    -	Components should be named in a way that reflects what they do
    -	Use semantic naming for variables and functions
7.	Proper Documentation
    -	This includes top level documentation, such as a project readme — this should clearly explain all steps necessary for someone looking at your project for the very first time to be able to run it. When in doubt, err on the side of having too much documentation rather than too little.
    -	This also includes inline documentation (JS docs) to document components, properties, functions
    -	This also includes inline comments anywhere in your code that additional explanation would be helpful
8.	Packaging and publishing
    -	When possible, package your bundled code and share it through a package manager (e.g. NPM)
    -	Avoid sharing or reusing code through copy/paste at all costs — this defeats the purpose of reusable code as you now have to maintain two copies instead of one and neither will be able to seamlessly keep up with the updates of the other.
9.	Don’t reinvent the wheel
    -	Use existing (open-source) libraries where possible
    -	Look to other teams to see if they have components you can leverage before you start development on your own
    -	Re-use, but also try to minimize your external dependencies — don’t pull in an entire library for one component or one function (e.g., install lodash functions individual rather than pulling the entire library)
10.	For react components, drive your styles through props
    -	Provide users a prop for common style changes (like text color or background) rather than forcing users to define a class and write CSS to achieve this
11.	Use the Brightlayer UI libraries 
    -	Leverage these resources (components, themes, icons, etc.) as much as possible
12.	Keep dependencies up to date
    -	Try to use the latest version of dependencies if you can
    -	Make the time to do periodic reviews of dependencies and upgrade where necessary
    -	Many libraries use trunk-based development and will not provide features / bug fixes in older versions.
    -	It’s much harder to try to migrate multiple major versions of a library than it is to do smaller migrations along the way.
