import{_ as l,C as h,o as p,c as k,a5 as a,E as n}from"./chunks/framework.DYW3_Sm4.js";const b=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"css/bfc.md","filePath":"css/bfc.md"}'),t={name:"css/bfc.md"};function e(E,s,r,d,g,y){const i=h("HtmlPreview");return p(),k("div",null,[s[0]||(s[0]=a("",13)),n(i,{source:`<style>
  .c {
    border: 1px solid red;
    height: 20px;
  }
</style>
<div class="bfc">
  <div class="c"></div>
  <div class="c"></div>
  <div class="c"></div>
  <div class="c"></div>
</div>
`}),s[1]||(s[1]=a("",2)),n(i,{source:`<style>
  .a {
    background-color: red;
    height: 20px;
  }
  .b {
    background-color: blue;
    height: 50px;
    overflow: auto;
    #生成bfc，与外部隔离;
  }
  .inner {
    margin: 10px 0;
    background-color: pink;
    height: 10px;
  }
</style>
<div class="a"></div>
<div class="b">
  <div class="inner"></div>
</div>
`}),s[2]||(s[2]=a("",2)),n(i,{source:`<style>
  .box {
    height: 20px;
    border: 1px solid black;
    margin-left: 200px; // 不会超出
  }
  .left {
    float: left;
    height: 20px;
    width: 20px;
    border: 1px solid red;
    margin-left: 20px;
  }
</style>
<div class="box">
  <div class="left"></div>
</div>
`}),s[3]||(s[3]=a("",2)),n(i,{source:`<style>
  .box1 {
    height: 40px;
    border: 1px solid black;
  }
  .float {
    width: 40px;
    height: 20px;
    float: left;
    background-color: yellow;
  }
  .bfc1 {
    width: 20px;
    height: 40px;
    background-color: blue;
    overflow: auto; // 不然会重叠,跑到黄色浮动元素下面
  }
</style>
<div class="box1">
  <div class="float"></div>
  <div class="bfc1"></div>
</div>
`}),s[4]||(s[4]=a("",2)),n(i,{source:`<style>
  .bfc {
    overflow: auto;
    border: 1px solid black;
  }
  .float {
    width: 40px;
    height: 20px;
    float: left;
    background-color: yellow;
  }
</style>
<div class="bfc">
  <div class="float"></div>
</div>
`})])}const o=l(t,[["render",e]]);export{b as __pageData,o as default};
