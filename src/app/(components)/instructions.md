# Components

## Structure

Collections are grouped into two main categories:

- Functional
- UI

### Functional

Functional components are components whose primary function isn't used in building up a UI for a page. Think stuff like Loading spinners, skeletons, SkipLink (UU), analytics-loaders and so on.

### UI

UI components are the main, visual building blocks, and is usually tied close to a design system. Inside UI, components are organised using the Atomic Design System. In short:

- Atoms are the smallest building blocks. Components that can't be broken down further without losing context or meaning. Buttons, Badges, Icons and so on.
- Molecules are components that consist of multiple atoms, or one atom but with more context in addition. They are maybe what feels most like pure 'components', reusable modules with props and atoms.
- Organisms are often entire sections, consisting of molecules and atoms alike. Not necessarily as reusable as molecules, most often built to abstract away code and logic into a separate component/view for clearer, more readable code.
