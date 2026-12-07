import{_ as l,C as p,o as h,c as k,a5 as i,E as n}from"./chunks/framework.DYW3_Sm4.js";const F=JSON.parse('{"title":"多栏布局","description":"","frontmatter":{},"headers":[],"relativePath":"css/layout/flex.md","filePath":"css/layout/flex.md"}'),t={name:"css/layout/flex.md"};function e(E,s,r,d,g,y){const a=p("HtmlPreview");return h(),k("div",null,[s[0]||(s[0]=i("",4)),n(a,{source:`<style>
.c{
  border: 1px solid red;
  padding-left: 100px;
}
.c:after{
  clear:both;
  content: " ";
  display: table;
}
.l{
  float: left;
  width: 100px;
  margin-left: -100px;
  background-color: pink;
}
.r{
  float: left;
  width: 100%;
}

</style>
<div class="c">
   <div class="l">left</div>
   <div class="r">content</div>
</div>
`}),s[1]||(s[1]=i("",3)),n(a,{source:`<style>
.c{
  border: 1px solid red;
  padding-right: 100px;
}
.c:after{
  clear:both;
  content: " ";
  display: table;
}
.l{
  float: left;
  width: 100%;
}
.r{
  float: right;
  width: 100px;
  margin-right: -100px;
  background-color: pink;
}

</style>
<div class="c">
   <div class="l">content</div>
   <div class="r">right</div>
</div>
`}),s[2]||(s[2]=i("",3)),n(a,{source:`<style>
.c{
  border: 1px solid red;
  padding: 0 100px;
}
.c:after{
  clear:both;
  content: " ";
  display: table;
}
.l{
  float: left;
  width: 100px;
  background-color: pink;
  margin-left: -100px;
}
.r{
  float: right;
  width: 100px;
  background-color: pink;
  margin-right: -100px;
}
.content{
    float: left;
    width: 100%;
}

</style>
<div class="c">
   <div class="l">left</div>
   <div class="content">content</div>
   <div class="r">right</div>
</div>
`}),s[3]||(s[3]=i("",3)),n(a,{source:`<style>
.c{
  border: 1px solid red;
  display: flex;
}
.l{
    width: 100px;
    background-color: pink;
}
.r{
    flex: 1;
}

</style>
<div class="c">
   <div class="l">left</div>
   <div class="r">content</div>
</div>
`}),s[4]||(s[4]=i("",1))])}const b=l(t,[["render",e]]);export{F as __pageData,b as default};
