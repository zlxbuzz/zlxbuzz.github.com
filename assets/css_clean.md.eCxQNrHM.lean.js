import{_ as l,C as p,o as h,c as k,a5 as a,E as n}from"./chunks/framework.DYW3_Sm4.js";const b=JSON.parse('{"title":"清除浮动","description":"","frontmatter":{},"headers":[],"relativePath":"css/clean.md","filePath":"css/clean.md"}'),t={name:"css/clean.md"};function e(r,s,E,d,g,y){const i=p("HtmlPreview");return h(),k("div",null,[s[0]||(s[0]=a("",3)),n(i,{source:`<style>
.container{
  border: 1px solid red;
  width: 200px;
}
.float{
  border: 1px solid blue;
  width: 100px;
  height: 100px;
  float: left;
}
</style>

<div class="container">
  <div class="float">
    float
  </div>
</div>
`}),s[1]||(s[1]=a("",3)),n(i,{source:`<style>
.container{
  border: 1px solid red;
  width: 200px;
}
.float{
  border: 1px solid blue;
  width: 100px;
  height: 100px;
  float: left;
}
.clear{
  clear: both;
}

</style>

<div class="container">
  <div class="float">
    float
  </div>
  <div class="clear">
  </div>
</div>
`}),s[2]||(s[2]=a("",3)),n(i,{source:`<style>
.container{
  border: 1px solid red;
  width: 200px;
}
.float{
  border: 1px solid blue;
  width: 100px;
  height: 100px;
  float: left;
}
.clear::after{
  content: '';
  display: block;
  height: 0;
  clear: both;
}

</style>

<div class="container clear">
  <div class="float">
    float
  </div>
</div>
`}),s[3]||(s[3]=a("",3)),n(i,{source:`<style>
.container{
  border: 1px solid red;
  width: 200px;
  overflow: hidden;
  /* float: left;*/
}
.float{
  border: 1px solid blue;
  width: 100px;
  height: 100px;
  float: left;
}
</style>

<div class="container clear">
  <div class="float">
    float
  </div>
</div>
`})])}const F=l(t,[["render",e]]);export{b as __pageData,F as default};
