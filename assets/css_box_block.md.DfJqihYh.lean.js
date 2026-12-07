import{_ as l,C as h,o as p,c as t,a5 as i,E as n}from"./chunks/framework.DYW3_Sm4.js";const o=JSON.parse('{"title":"包含块(containing block)","description":"","frontmatter":{},"headers":[],"relativePath":"css/box/block.md","filePath":"css/box/block.md"}'),k={name:"css/box/block.md"};function e(r,s,E,d,g,y){const a=h("HtmlPreview");return p(),t("div",null,[s[0]||(s[0]=i("",6)),n(a,{source:`<style>
  .container {
    width: 200px;
    height: 200px;
    border: 1px solid red;
  }
  .item {
    width: 50%;
    height: 50%;
    border: 1px solid blue;
  }
</style>
<div class="container">
  <div class="item"></div>
</div>
`}),s[1]||(s[1]=i("",3)),n(a,{source:`<style>
  .container {
    width: 200px;
    height: 200px;
    border: 1px solid red;
  }
  .item {
    position: fixed;
    width: 50%;
    height: 50%;
    border: 1px solid blue;
  }
</style>
<div class="container">
  <div class="item"></div>
</div>
`}),s[2]||(s[2]=i("",3)),n(a,{source:`<style>
  .container {
    position: relative;
    width: 200px;
    height: 200px;
    border: 1px solid red;
  }
  .item1 {
    width: 50%;
    height: 50%;
    border: 1px solid blue;
  }
  .item2 {
    position: absolute;
    width: 50%;
    height: 50%;
    border: 1px solid yellow;
  }
</style>
<div class="container">
  <div class="item1">
    <div class="item2"></div>
  </div>
</div>
`}),s[3]||(s[3]=i("",4)),n(a,{source:`<style>
  .container {
    position: relative;
    width: 200px;
    height: 200px;
    border: 1px solid red;
  }
  .item1 {
    width: 50%;
    height: 50%;
    border: 1px solid blue;
    transform: translateX(100px);
  }
  .item2 {
    position: absolute;
    width: 50%;
    height: 50%;
    border: 1px solid yellow;
  }
</style>
<div class="container">
  <div class="item1">
    <div class="item2"></div>
  </div>
</div>
`}),s[4]||(s[4]=i("",1))])}const F=l(k,[["render",e]]);export{o as __pageData,F as default};
