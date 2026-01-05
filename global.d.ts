// Declarations for importing CSS/SCSS files as side-effect imports
declare module '*.css' {
  const content: never;
  export default content;
};
declare module '*.scss';
declare module '*.sass';
declare module '*.module.css';
declare module '*.module.scss';
declare module '*.module.sass';

export {};
