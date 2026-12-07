import{_ as t,C as p,o as h,c as k,a5 as a,E as n,j as l}from"./chunks/framework.DYW3_Sm4.js";const b=JSON.parse('{"title":"vertical-align","description":"","frontmatter":{},"headers":[],"relativePath":"css/vertical-align.md","filePath":"css/vertical-align.md"}'),e={name:"css/vertical-align.md"};function r(E,s,d,g,y,c){const i=p("HtmlPreview");return h(),k("div",null,[s[0]||(s[0]=a("",4)),n(i,{source:`<style>
	.parent {
		border: 1px solid black;
	}
	.child1 {
		display: inline-block;
		border: 1px solid red;
		width: 50px;
		height: 50px;
	}
	.child2 {
		display: inline-block;
		border: 1px solid green;
		width: 50px;
		height: 50px;
	}
</style>
<div class="parent">
	<div class="child1">
		x
	</div>
	<div class="child2"></div>
</div>
`}),s[1]||(s[1]=a("",2)),n(i,{source:`<style>
	.parent {
		border: 1px solid black;
	}
	.child1 {
		display: inline-block;
		border: 1px solid red;
		width: 50px;
		height: 50px;
	}
	.child2 {
		display: inline-block;
		border: 1px solid green;
		width: 50px;
		height: 50px;
	}
</style>
<div class="parent">
	x
	<div class="child1">
		x
	</div>
	<div class="child2"></div>
</div>
`}),s[2]||(s[2]=l("p",null,"也就是行元素的 x，child1 的 x，child2 的 margin-bottom 三者在一个水平上,如果希望 child1 和 child2 在一个水平上，也很简单，直接给 两个子元素 vertical-align:middle 即可(top,bottom 其实都可以)，这样就不会因为是否有内容而影响，middle 意味着子元素的中心点位置和行元素的 baseline+x 的高度的 1/2 重叠。",-1)),s[3]||(s[3]=l("p",null,"ps: table-cell 元素设置 vertical-align 垂 直对齐的是子元素，但是其作用的并不是子元素，而是 table-cell 元素自 身。就算 table-cell 元素的子元素是一个块级元素，也一样可以让其有各 种垂直对齐表现",-1))])}const C=t(e,[["render",r]]);export{b as __pageData,C as default};
