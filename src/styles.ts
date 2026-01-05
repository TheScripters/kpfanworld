/**
 * Consolidated CSS styles from kpfw source
 * Extracted from wwwroot/css files for Cloudflare Pages
 */

export const baseStyles = `
  /* Reset and normalize */
  html {
    line-height: 1.15;
    -ms-text-size-adjust: 100%;
    -webkit-text-size-adjust: 100%;
  }

  body {
    margin: 0;
    background: #202020 url(//cdn.kpfanworld.com/images/body-bg.png) repeat-y;
    background-size: 100%;
    background-position: top;
    background-attachment: fixed;
    color: #fff;
    font: 16px/1.2 arial, sans-serif;
  }

  @media only screen and (min-width: 800px) {
    body {
      font-size: 18px;
    }
  }

  /* Typography */
  p {
    margin: 15px 0;
  }

  p:last-of-type {
    margin-bottom: 0;
  }

  p:first-of-type {
    margin-top: 0;
  }

  h2 {
    margin: 15px 0;
    font: normal 28px/1 "Vipnagorgialla", Arial, sans-serif;
    color: #0f0;
    font-size: 25px;
  }

  h2:first-of-type {
    margin-top: 0;
  }

  @media only screen and (min-width: 800px) {
    h2 {
      font-size: 32px;
    }
  }

  /* Links */
  a {
    color: #ff0;
    background-color: transparent;
    -webkit-text-decoration-skip: objects;
  }

  a:visited {
    color: #6c6;
  }

  /* Images */
  img {
    border-style: none;
    max-width: 100%;
    display: block;
  }

  /* Input elements */
  input {
    font-family: sans-serif;
    font-size: 100%;
    line-height: 1.15;
    margin: 0;
  }

  input::-webkit-file-upload-button {
    -webkit-appearance: button;
    font: inherit;
  }

  ::-webkit-input-placeholder {
    color: #ccc;
    opacity: 1;
  }

  ::-moz-placeholder {
    color: #ccc;
    opacity: 1;
  }

  :-ms-input-placeholder {
    color: #ccc;
    opacity: 1;
  }

  /* Box sizing */
  *,
  *:after,
  *:before {
    -webkit-box-sizing: border-box;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
    position: relative;
  }

  /* Structural elements */
  header,
  nav,
  section {
    display: block;
  }

  html {
    overflow-y: scroll;
  }

  /* Clearfix */
  .cf:after,
  .cf:before {
    content: " ";
    display: table;
  }

  .cf:after {
    clear: both;
  }

  .lr ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  /* Skip link for accessibility */
  #skip a {
    position: absolute;
    left: -10000px;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  /* Button styling */
  .btn a {
    background: #333;
    border: 0;
    color: #fafafa;
    display: inline-block;
    padding: 10px 15px;
    text-decoration: none;
    font: normal 18px/1 "Vipnagorgialla", Arial, sans-serif;
    text-transform: uppercase;
    background: transparent;
    margin-top: 15px;
    border: 1px solid #0f0;
    color: #0f0 !important;
  }

  /* Layout classes */
  .full {
    margin: 0 auto;
    overflow: hidden;
    max-width: 100%;
    width: 100%;
    z-index: 2;
  }

  .inner {
    margin: auto;
    padding: 0 15px;
    max-width: 1230px;
    width: 100%;
  }

  @media only screen and (min-width: 800px) {
    .inner {
      padding: 0 25px;
    }
  }

  /* Header */
  header.main {
    padding: 40px 0 0;
    text-align: center;
  }

  @media only screen and (min-width: 1000px) {
    header.main {
      padding: 0;
    }

    .full {
      padding-top: 58px;
    }
  }

  @media only screen and (min-width: 1300px) {
    .full {
      padding-top: 60px;
    }
  }

  header.main .top {
    background: #202020;
    padding: 20px 15px;
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 9999;
  }

  header.main .logo {
    background: #000;
    padding: 10px;
  }

  .logo img {
    display: block;
    max-width: 800px;
    width: 100%;
    margin: auto;
  }

  /* Navigation */
  .main-nav {
    display: none;
    font: normal 16px/1 "Vipnagorgialla", Arial, sans-serif;
    margin: 20px auto 0;
    z-index: 15;
  }

  .main-nav ul li {
    display: inline-block;
    margin: 0 10px;
  }

  .main-nav ul li a {
    display: block;
    color: #fff;
    text-decoration: none;
  }

  @media only screen and (min-width: 1000px) {
    .main-nav {
      width: 75%;
      display: inline-block;
      vertical-align: middle;
      margin: 0 auto;
      line-height: 1;
      text-align: center;
      margin-right: -5px;
    }

    .toggle-menu,
    [id$="nav-copy"] {
      display: none;
    }
  }

  @media only screen and (min-width: 1300px) {
    .main-nav {
      font-size: 18px;
    }
  }

  /* Mobile menu toggle */
  .toggle-menu {
    background: #202020;
    color: #fafafa;
    font-size: 16px;
    left: 0;
    position: fixed;
    text-decoration: none;
    text-transform: uppercase;
    top: 0;
    width: 100%;
    z-index: 10;
  }

  .toggle-menu li {
    width: 100%;
  }

  .toggle-menu .icon,
  .toggle-menu .menu-text {
    display: inline-block;
    vertical-align: middle;
  }

  .toggle-menu a {
    color: #fafafa;
    display: block;
    padding: 10px 15px;
    text-decoration: none;
  }

  .toggle-menu .icon,
  .toggle-menu .icon:after,
  .toggle-menu .icon:before {
    background: #fafafa;
    width: 18px;
    height: 2px;
  }

  .toggle-menu .icon:after,
  .toggle-menu .icon:before {
    background: #fafafa;
    content: "";
    position: absolute;
    left: 0;
  }

  .toggle-menu .icon:before {
    bottom: 5px;
  }

  .toggle-menu .icon:after {
    top: 5px;
  }

  /* Mobile nav panel */
  [id$="nav-copy"] {
    background: #000;
    box-shadow: 5px 0 5px -5px rgba(0, 0, 0, 0.5);
    left: 0;
    overflow-y: auto;
    padding: 46px 0;
    position: fixed;
    top: 0;
    -webkit-transform: translateX(-280px);
    -ms-transform: translateX(-280px);
    transform: translateX(-280px);
    -webkit-backface-visibility: hidden;
    width: 230px;
    height: 100%;
    z-index: 9;
  }

  /* Welcome section */
  .welcome {
    padding-bottom: 50px;
  }

  @media only screen and (min-width: 1000px) {
    .welcome {
      margin-top: 50px;
    }
  }

  .kp {
    position: absolute;
    width: 100px;
    left: -25px;
    bottom: -50px;
  }

  @media only screen and (min-width: 800px) {
    .kp {
      width: 280px;
      left: 15px;
      bottom: -65px;
    }
  }

  /* Intro section */
  .intro {
    padding: 15px;
    width: calc(100% - 30px);
    margin-top: 20px;
    float: right;
    background: rgba(255, 255, 255, 0.1);
  }

  .intro .btn {
    text-align: right;
  }

  @media only screen and (min-width: 800px) {
    .intro {
      padding: 50px;
      width: calc(100% - 280px);
    }
  }

  @media only screen and (min-width: 1000px) {
    .intro {
      margin-top: 0;
    }
  }

  /* Color CTA section */
  .color-cta {
    background: #0084cf url(//cdn.kpfanworld.com/images/body-bg2.png) repeat-y;
    background-size: 100%;
    padding: 75px 0;
    overflow: hidden;
    background-attachment: fixed;
    background-position: top;
    z-index: 0;
    position: relative;
    text-align: center;
  }

  .color-cta .inner {
    max-width: 600px;
  }

  @media only screen and (min-width: 800px) {
    .color-cta {
      padding: 150px 0;
    }
  }

  /* Donate button styling */
  .donate-nav-btn {
    font-style: italic;
    color: #ff0 !important;
    text-transform: uppercase;
  }
`;

export const pageStyles = {
  base: baseStyles,
};

export default {
  baseStyles,
  pageStyles,
};
