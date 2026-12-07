import{_ as l,C as p,o as h,c as k,a5 as a,E as n}from"./chunks/framework.DYW3_Sm4.js";const b=JSON.parse('{"title":"居中","description":"","frontmatter":{},"headers":[],"relativePath":"css/layout/center.md","filePath":"css/layout/center.md"}'),t={name:"css/layout/center.md"};function e(E,s,r,d,g,y){const i=p("HtmlPreview");return h(),k("div",null,[s[0]||(s[0]=a("",4)),n(i,{source:`<style>
.p{
  border: 1px solid red;
}
.c{
  border: 1px solid black;
}
.text-center{
  text-align: center;
}
</style>
<div class="p text-center">
    <span class="c">水平居中</span>
</div>
`}),s[1]||(s[1]=a("",2)),n(i,{source:`<style>
.p{
  border: 1px solid red;
}
.c{
  border: 1px solid black;
}
.block{
  width: 300px;
  margin: 0 auto;
  text-align: center;
}
</style>
<div class="p">
    <div class="c block">水平居中</div>
</div>
`}),s[2]||(s[2]=a("",2)),n(i,{source:`<style>
.p{
  border: 1px solid red;
}
.c{
  border: 1px solid black;
}
.flex-center{
  display: flex;
  justify-content: center;
}
</style>
<div class="p flex-center">
    <div class="c">水平居中</div>
</div>
`}),s[3]||(s[3]=a("",2)),n(i,{source:`<style>
.p{
  border: 1px solid red;
}
.c{
  border: 1px solid black;
}
.relative{
  position:relative;
}
.transform{
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
</style>
<div class="p relative">
    <div class="c transform">水平居中</div>
</div>
`}),s[4]||(s[4]=a("",2)),n(i,{source:`<style>
.p{
  border: 1px solid red;
}
.c{
  border: 1px solid black;
}
.relative{
  position:relative;
}
.absolute{
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  width: 4em;
}
</style>
<div class="p relative">
    <div class="c absolute">水平居中</div>
</div>
`}),s[5]||(s[5]=a("",3)),n(i,{source:`<style>
.p{
  border: 1px solid red;
}
.vertical{
  height: 50px;
  line-height: 50px;
}
</style>
<div class="p vertical">
    垂直居中
</div>
`}),s[6]||(s[6]=a("",2)),n(i,{source:`<style>
.p{
  border: 1px solid red;
}
.flex-vertical{
  height: 50px;
  display: flex;
  align-items: center;
}
</style>
<div class="p flex-vertical">
    垂直居中
</div>

`}),s[7]||(s[7]=a("",2)),n(i,{source:`<style>
.p{
  border: 1px solid red;
  width: 100%;
  height: 100%;
}
.c{
  border: 1px solid black;
}
.relative{
  position:relative;
}
.transform-v{
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
</style>
<div class="p relative">
    <div class="c transform-v">垂直居中</div>
</div>
`}),s[8]||(s[8]=a("",2)),n(i,{source:`<style>
.p{
  border: 1px solid red;
  width: 100%;
  height: 100%;
}
.c{
  border: 1px solid black;
}
.table-cell{
  display: table-cell;
  height: 100px;
}
.vertical-align{
  vertical-align: middle;
}
</style>
<div class="p table-cell vertical-align">
    <div class="c">垂直居中</div>
    <div class="c">垂直居中</div>
</div>

`}),s[9]||(s[9]=a("",3)),n(i,{source:`<style>
.p{
  border: 1px solid red;
  width: 100%;
  height: 100px;
  display: flex;
}
.c{
  border: 1px solid black;
  margin: auto
}
</style>
<div class="p table-cell vertical-align">
    <div class="c">水平垂直居中</div>
</div>

`})])}const F=l(t,[["render",e]]);export{b as __pageData,F as default};
