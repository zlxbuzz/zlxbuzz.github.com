import{_ as l,C as p,o as h,c as t,a5 as a,E as n}from"./chunks/framework.DYW3_Sm4.js";const o=JSON.parse('{"title":"层叠上下文","description":"","frontmatter":{},"headers":[],"relativePath":"css/zindex.md","filePath":"css/zindex.md"}'),e={name:"css/zindex.md"};function k(r,s,E,d,g,y){const i=p("HtmlPreview");return h(),t("div",null,[s[0]||(s[0]=a("",13)),n(i,{source:`<style>
  .flex {
    display: flex;
  }
  /* 根据条件可知，red元素为层叠上下文，所以内部的负z-index覆盖red元素 */
  .red {
    background-color: red;
    z-index: 1;
  }
  img {
    position: relative;
    z-index: -1;
  }
</style>
<div class="flex">
  <div class="red">
    <img src="https://vuejs.org/images/logo.png" />
  </div>
</div>
`}),s[1]||(s[1]=a("",3)),n(i,{source:`<style>
  .opacity {
    opacity: 0.9;
    background-color: red;
  }
  img {
    position: relative;
    z-index: -1;
  }
</style>
<div class="opacity">
  <img src="https://vuejs.org/images/logo.png" />
</div>
`}),s[2]||(s[2]=a("",3)),n(i,{source:`<style>
  .transform {
    background-color: red;
    transform: translateX(-10px);
  }
  img {
    position: relative;
    z-index: -1;
  }
</style>
<div class="transform">
  <img src="https://vuejs.org/images/logo.png" />
</div>
`}),s[3]||(s[3]=a("",3)),n(i,{source:`<style>
  .mix {
    background-color: red;
    mix-blend-mode: darken;
  }
  img {
    position: relative;
    z-index: -1;
  }
</style>
<div class="mix">
  <img src="https://vuejs.org/images/logo.png" />
</div>
`}),s[4]||(s[4]=a("",3)),n(i,{source:`<style>
  .filter {
    background-color: red;
    filter: blur(5px);
  }
  img {
    position: relative;
    z-index: -1;
  }
</style>
<div class="filter">
  <img src="https://vuejs.org/images/logo.png" />
</div>
`}),s[5]||(s[5]=a("",3)),n(i,{source:`<style>
  .will {
    background-color: red;
    will-change: transform;
  }
  img {
    position: relative;
    z-index: -1;
  }
</style>
<div class="will">
  <img src="https://vuejs.org/images/logo.png" />
</div>
`})])}const b=l(e,[["render",k]]);export{o as __pageData,b as default};
