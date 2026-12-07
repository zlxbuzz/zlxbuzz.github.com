import{_ as n,o as a,c as p,a5 as e}from"./chunks/framework.DYW3_Sm4.js";const k=JSON.parse('{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"es/concept.md","filePath":"es/concept.md"}'),i={name:"es/concept.md"};function l(r,s,t,c,b,h){return a(),p("div",null,[...s[0]||(s[0]=[e(`<h2 id="闭包" tabindex="-1">闭包 <a class="header-anchor" href="#闭包" aria-label="Permalink to &quot;闭包&quot;">​</a></h2><ol><li>广义的来说闭包就是函数，所有函数都是闭包。2. 狭义来说可以访问其他函数内部变量的函数，统称为闭包。函数+可访问的外部变量 = 闭包</li><li>一般我们在函数内部定义新函数，这个新函数可以访问到外层的变量和参数，这些变量和参数不会随着函数的执行完毕而销毁，这个新函数和外部的变量参数统称为闭包。</li></ol><p>优点：缓存变量，进行封装。 缺点：内存过大，内存泄漏。 例子：防抖,操作私有变量</p><h2 id="类型" tabindex="-1">类型 <a class="header-anchor" href="#类型" aria-label="Permalink to &quot;类型&quot;">​</a></h2><p>1.如果加号两边都是 Number 类型,规则为： 如果 + 号两边存在 NaN，则结果为 NaN（typeof NaN 是 ‘number’） 如果是 Infinity + (-Infinity)，结果是 NaN 其余为正常计算</p><p>2.如果加号两边有至少一个是字符串，其规则为： 如果 + 号两边都是字符串，则执行字符串拼接 如果 + 号两边只有一个值是字符串，则将另外的值转换为字符串，再执行字符串拼接 如果 + 号两边有一个是对象，则调用 valueof() 或者 toString() 方法取得值，转换为基本类型再进行字符串拼接。 具体调用 valueOf 还是 toString ？根据 ES 规范所决定的，实际上这取决于内置的 toPrimitive 调用结果</p><h2 id="this-指向" tabindex="-1">this 指向 <a class="header-anchor" href="#this-指向" aria-label="Permalink to &quot;this 指向&quot;">​</a></h2><ol><li>简单函数调用，一般为 window/global，严格模式为 undefined</li><li>new 调用构造函数，指向新的对象( 如果构造函数中显式返回一个值，且返回的是一个对象，那么 this 就指向这个返回的对象；如果返回的不是一个对象，那么 this 仍然指向实例。 )</li><li>call/apply/bind,指向传入的参数对象</li><li>上下文对象调用，指向该对象</li><li>箭头函数指向外层的上下文绑定，且不能改变</li></ol><h2 id="作用域" tabindex="-1">作用域 <a class="header-anchor" href="#作用域" aria-label="Permalink to &quot;作用域&quot;">​</a></h2><p>作用域是指代码中定义变量的区域</p><p>JavaScript 采用的是静态作用域,也叫做词法作用域，在函数定义的时候就确定了作用域</p><p>暂时性死区 TDZ: 在函数开始到变量声明中间，为 TDZ，即不能访问 let 或者 const 声明的变量,在全局作用域，不存在变量提升；在块级作用域，存在变量的创建提升</p><p>代码遇到全局，函数，eval 的时候，均会做准备工作，即执行上下文</p><p>作用域是静态的，执行上下文是动态的</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>执行上下文栈（Execution context stack，ECS）来管理执行上下文</span></span>
<span class="line"><span>ECStack = []</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 全局的执行上下文</span></span>
<span class="line"><span>ECStack = [</span></span>
<span class="line"><span>	globalContext</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 函数执行上下文</span></span>
<span class="line"><span></span></span>
<span class="line"><span>ECStack = [</span></span>
<span class="line"><span>	fnContext,</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 当某个函数被调用时，会创建一个执行环境（execution context）和相应的作用域链(scope chain),每个执行环境都有一个与之关联的变量对象（variable object），环境中定义的所有变量和函数都保存在这个对象中</span></span>
<span class="line"><span></span></span>
<span class="line"><span>执行上下文包含：当前代码的执行环境(函数或全局)也就是作用域链,变量对象(声明参数，声明函数，接收参数，自由变量(在函数中使用，同时既不是函数参数也不是函数的局部变量)，arguments)，this</span></span>
<span class="line"><span>ExecutionContext = {</span></span>
<span class="line"><span>    variableObject: { .... },</span></span>
<span class="line"><span>    this: thisValue, Scope: [ // Scope chain</span></span>
<span class="line"><span>      // 所有变量对象的列表</span></span>
<span class="line"><span>    ]</span></span>
<span class="line"><span>};</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br></div></div><p>执行上下文周期：</p><p>1.创建:生成变量对象，建立作用域链(包含作用域链)，确定 this 指向</p><p>2.执行:变量赋值，函数引用，执行代码等</p><p>3.销毁</p><div class="language-text vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>var scope = &quot;global scope&quot;;</span></span>
<span class="line"><span>function checkscope(){</span></span>
<span class="line"><span>    var scope = &quot;local scope&quot;;</span></span>
<span class="line"><span>    function f(){</span></span>
<span class="line"><span>        return scope;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    return f();</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>checkscope();</span></span>
<span class="line"><span>1、执行全局代码，生成全局上下文，并且压入执行栈</span></span>
<span class="line"><span>ECStack=[</span></span>
<span class="line"><span>     globalContext</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span>2、全局上下文初始化</span></span>
<span class="line"><span>globalContext={</span></span>
<span class="line"><span>     variableObject:[global,scope,checkscope],</span></span>
<span class="line"><span>     this:globalContext.variableObject,</span></span>
<span class="line"><span>     scopeChain:[globalContext.variableObject]</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>3、创建 checkscope 函数时生成内部属性 [[scope]],并将全局上下文作用域链存入其中</span></span>
<span class="line"><span>checkscope.[[scope]] = [</span></span>
<span class="line"><span>     globalContext.variableObject</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span>4、调用 checkscope 函数，创建函数上下文，压栈</span></span>
<span class="line"><span>ECStack=[</span></span>
<span class="line"><span>     globalContext,</span></span>
<span class="line"><span>     checkscopeContext</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span>5、此时 checkscope 函数还未执行，进入执行上下文</span></span>
<span class="line"><span></span></span>
<span class="line"><span>复制函数 [[scope]] 属性创建作用域链</span></span>
<span class="line"><span>用 arguments 属性创建活动对象</span></span>
<span class="line"><span>初始化变量对象，加入变量声明、函数声明、形参</span></span>
<span class="line"><span>活动对象压入作用域链顶端</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    checkscopeContext = {</span></span>
<span class="line"><span>        activationObject: {</span></span>
<span class="line"><span>            arguments: {</span></span>
<span class="line"><span>                length: 0</span></span>
<span class="line"><span>            },</span></span>
<span class="line"><span>            scope: undefined,</span></span>
<span class="line"><span>            f: pointer, // reference to function f(),</span></span>
<span class="line"><span>        },</span></span>
<span class="line"><span>        scopeChain: [activationObject, globalContext.variableObject],</span></span>
<span class="line"><span>        this: undefined</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>6、checkscope 函数执行，对变量 scope 设值</span></span>
<span class="line"><span>    checkscopeContext = {</span></span>
<span class="line"><span>        activationObject: {</span></span>
<span class="line"><span>            arguments: {</span></span>
<span class="line"><span>                length: 0</span></span>
<span class="line"><span>            },</span></span>
<span class="line"><span>            scope: &#39;local scope&#39;,</span></span>
<span class="line"><span>            f: pointer, // reference to function f(),</span></span>
<span class="line"><span>        },</span></span>
<span class="line"><span>        scopeChain: [activationObject, globalContext.variableObject],</span></span>
<span class="line"><span>        this: undefined</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>f 函数被创建生成 [[scope]] 属性，并保存父作用域的作用域链</span></span>
<span class="line"><span>f.[[scope]]=[</span></span>
<span class="line"><span>     checkscopeContext.activationObject,</span></span>
<span class="line"><span>     globalContext.variableObject</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span>7、f 函数调用，生成 f 函数上下文，压栈</span></span>
<span class="line"><span>ECStack=[</span></span>
<span class="line"><span>     globalContext,</span></span>
<span class="line"><span>     checkscopeContext,</span></span>
<span class="line"><span>     fContext</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span>8、此时 f 函数还未执行，初始化执行上下文</span></span>
<span class="line"><span></span></span>
<span class="line"><span>复制函数 [[scope]] 属性创建作用域链</span></span>
<span class="line"><span>用 arguments 属性创建活动对象</span></span>
<span class="line"><span>初始化变量对象，加入变量声明、函数声明、形参</span></span>
<span class="line"><span>活动对象压入作用域链顶端</span></span>
<span class="line"><span></span></span>
<span class="line"><span>fContext = {</span></span>
<span class="line"><span>     activationObject: {</span></span>
<span class="line"><span>            arguments: {</span></span>
<span class="line"><span>                length: 0</span></span>
<span class="line"><span>            },</span></span>
<span class="line"><span>        },</span></span>
<span class="line"><span>        scopeChain: [fContext.activationObject, checkscopeContext.activationObject, globalContext.variableObject],</span></span>
<span class="line"><span>        this: undefined</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>9、f 函数执行，沿着作用域链查找 scope 值，返回 scope 值</span></span>
<span class="line"><span>10、f 函数执行完毕，f函数上下文从执行上下文栈中弹出</span></span>
<span class="line"><span>ECStack=[</span></span>
<span class="line"><span>     globalContext,</span></span>
<span class="line"><span>     checkscopeContext</span></span>
<span class="line"><span>]</span></span>
<span class="line"><span>11、checkscope 函数执行完毕，checkscope 执行上下文从执行上下文栈中弹出</span></span>
<span class="line"><span>ECStack=[</span></span>
<span class="line"><span>     globalContext</span></span>
<span class="line"><span>]</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br><span class="line-number">40</span><br><span class="line-number">41</span><br><span class="line-number">42</span><br><span class="line-number">43</span><br><span class="line-number">44</span><br><span class="line-number">45</span><br><span class="line-number">46</span><br><span class="line-number">47</span><br><span class="line-number">48</span><br><span class="line-number">49</span><br><span class="line-number">50</span><br><span class="line-number">51</span><br><span class="line-number">52</span><br><span class="line-number">53</span><br><span class="line-number">54</span><br><span class="line-number">55</span><br><span class="line-number">56</span><br><span class="line-number">57</span><br><span class="line-number">58</span><br><span class="line-number">59</span><br><span class="line-number">60</span><br><span class="line-number">61</span><br><span class="line-number">62</span><br><span class="line-number">63</span><br><span class="line-number">64</span><br><span class="line-number">65</span><br><span class="line-number">66</span><br><span class="line-number">67</span><br><span class="line-number">68</span><br><span class="line-number">69</span><br><span class="line-number">70</span><br><span class="line-number">71</span><br><span class="line-number">72</span><br><span class="line-number">73</span><br><span class="line-number">74</span><br><span class="line-number">75</span><br><span class="line-number">76</span><br><span class="line-number">77</span><br><span class="line-number">78</span><br><span class="line-number">79</span><br><span class="line-number">80</span><br><span class="line-number">81</span><br><span class="line-number">82</span><br><span class="line-number">83</span><br><span class="line-number">84</span><br><span class="line-number">85</span><br><span class="line-number">86</span><br><span class="line-number">87</span><br><span class="line-number">88</span><br><span class="line-number">89</span><br><span class="line-number">90</span><br><span class="line-number">91</span><br><span class="line-number">92</span><br><span class="line-number">93</span><br><span class="line-number">94</span><br><span class="line-number">95</span><br></div></div><p>ps1: 进入执行上下文时，首先会处理函数声明，其次会处理变量声明，如果如果变量名称跟已经声明的形式参数或函数相同，则变量声明不会干扰已经存在的这类属性 ps2: 变量对象(VO)中的属性都不能访问！但是进入执行阶段之后，变量对象(VO)转变为了活动对象(AO)，里面的属性都能被访问了，然后开始进行执行阶段的操作，可以认为同一个对象的不同生命周期。AO = VO + function parameters + arguments</p><p>代码执行两个阶段：代码预编译(确定作用域,创建 vo 变量对象)，代码执行(确定作用域链,vo-&gt;ao 激活对象)</p><p>柯里化:使用多层嵌套的闭包，为了参数的累加和延迟调用</p><p>调用栈：一个个的函数调用</p><p>闭包：外部环境可以访问内部函数的变量,使其不被销毁</p><p>内存管理：分配内存，使用内存，释放内存</p><p>垃圾回收：标记清除，引用计数</p><h2 id="es5-中的上下文" tabindex="-1">es5 中的上下文 <a class="header-anchor" href="#es5-中的上下文" aria-label="Permalink to &quot;es5 中的上下文&quot;">​</a></h2><p>ES5 规范去除了 ES3 中变量对象和活动对象，以 词法环境组件（ LexicalEnvironment component） 和 变量环境组件（ VariableEnvironment component） 替代</p><h4 id="创建阶段" tabindex="-1">创建阶段 <a class="header-anchor" href="#创建阶段" aria-label="Permalink to &quot;创建阶段&quot;">​</a></h4><p>1.确定 this 的值，也被称为 This Binding</p><p>2.LexicalEnvironment（词法环境） 组件被创建</p><p>3.VariableEnvironment（变量环境） 组件被创建</p><p>创建全局上下文的词法环境使用 对象环境记录器 ,outer 值为 null; 创建函数上下文的词法环境时使用 声明式环境记录器 ,outer 值为全局对象，或者为父级词法环境（作用域）</p><h2 id="对象和函数" tabindex="-1">对象和函数 <a class="header-anchor" href="#对象和函数" aria-label="Permalink to &quot;对象和函数&quot;">​</a></h2><p>1.对象都是由函数创建的</p><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> obj </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {}; </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">// 仅仅是语法糖</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">类似于;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> obj </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Object</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> arr </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> []; </span><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">// 也是语法趟</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">等价于;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> arr </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Array</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br></div></div><p>2.函数是一种对象</p><p>3.prototype 每个函数都有一个默认属性<code>prototype</code>,它的值是一个对象(&#39;指向原型&#39;而不是&#39;原型&#39;)，默认只有一个属性 <code>constructor</code> 指向函数自身</p><p>4.<code>__proto__</code> 每一个对象都有一个属性<code>__proto__</code>，指向创建这个对象的函数的 <code>prototype</code></p><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">var</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> obj </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Object</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#6A737D;--shiki-dark:#6A737D;">// 构造函数的prototype和基于该构造函数的实例的\`__proto__\`都指向实例原型</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">obj.</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">__proto__</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> ===</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> Object</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">.</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">prototype</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br></div></div><p>函数的<code>prototype</code>也是对象，也有对应的<code>__proto__</code>,所有的对象都会指向 Object.prototype,Object.prototype.<strong>proto</strong>指向 null 函数也是对象，也有<code>__proto__</code>.比如 Object，Array 等函数，都是由 Function 创建的，自然指向 Function.prototype 比较特殊的： Function.<strong>proto</strong>===Function.prototype</p><p>5.Instanceof 的判断队则是：沿着 A 的<strong>proto</strong>这条线来找，同时沿着 B 的 prototype 这条线来找，如果两条线能找到同一个引用，即同一个对象，那么就返回 true。如果找到终点还未重合，则返回 false</p><h2 id="作用域链" tabindex="-1">作用域链 <a class="header-anchor" href="#作用域链" aria-label="Permalink to &quot;作用域链&quot;">​</a></h2><p>函数创建的时候，会有一个内部属性[[scope]],包含了所有的父级变量对象</p><p>1.执行函数的时候，会先做一步准备，复制[[scope]]的属性创建作用域链</p><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">fnContext </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Scope: fnscope.[[scope]]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br></div></div><p>2.创建活动对象，加入形参，函数声明，变量声明</p><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">fnContext </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  AO:{</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    arguments:{</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      length:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    scope:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">undefined</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Scope: fnscope.[[scope]]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br></div></div><p>3.将活动对象压入作用域顶端</p><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">fnContext </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">	AO: {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">		arguments: {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">			length: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">		},</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">		scope: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">undefined</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">	},</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">	Scope: [</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">AO</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, [[Scope]]]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">};</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br></div></div><p>4.执行函数，更新 ao 的值</p><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">fnContext </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  AO:{</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    arguments:{</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      length:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    scope:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">undefined</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Scope: [</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">AO</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, [[Scope]]]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">};</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br></div></div><p>5.函数执行完毕上下文弹出</p><h2 id="任务" tabindex="-1">任务 <a class="header-anchor" href="#任务" aria-label="Permalink to &quot;任务&quot;">​</a></h2><p>同步任务：主线程执行栈 异步任务：进入任务队列，不会立即执行</p><p>异步任务分为宏任务(macrotask)和微任务(microtask)</p><h4 id="宏任务" tabindex="-1">宏任务： <a class="header-anchor" href="#宏任务" aria-label="Permalink to &quot;宏任务：&quot;">​</a></h4><p>setTimeout(x 秒后放入宏任务队列) setInterval I/O 事件 postMessage setImmediate (Node.js，浏览器端该 API 已经废弃) requestAnimationFrame UI 渲染</p><h4 id="微任务" tabindex="-1">微任务： <a class="header-anchor" href="#微任务" aria-label="Permalink to &quot;微任务：&quot;">​</a></h4><p>Promise.then MutationObserver process.nextTick (Node.js)</p><p>每次主线程任务执行完毕后，会处理微任务队列，之后在处理宏任务队列</p><h4 id="new" tabindex="-1">new <a class="header-anchor" href="#new" aria-label="Permalink to &quot;new&quot;">​</a></h4><p>1.创建空对象 2.将空对象的<strong>proto</strong>指向构造函数的 prototype 3.将空对象赋值给构造函数内部的 this，并执行构造函数逻辑 4.返回第一步创建的对象或者构造函数的显式返回值</p><p>o=new Constructor 等价于 o = Object.create(Constructor.prototype);</p><h4 id="继承" tabindex="-1">继承 <a class="header-anchor" href="#继承" aria-label="Permalink to &quot;继承&quot;">​</a></h4><p>原型继承，构造函数继承，组合继承，寄生组合继承等</p><h4 id="高阶函数" tabindex="-1">高阶函数 <a class="header-anchor" href="#高阶函数" aria-label="Permalink to &quot;高阶函数&quot;">​</a></h4><ol><li><p>函数作为参数</p></li><li><p>函数作为返回值</p></li></ol><h4 id="纯函数" tabindex="-1">纯函数 <a class="header-anchor" href="#纯函数" aria-label="Permalink to &quot;纯函数&quot;">​</a></h4><p>必须有参数输入，相同的输入始终为相同的输出,且没有副作用。</p><p>优点：</p><ol><li>可缓存数据</li><li>可测试</li><li>并行处理</li></ol><p>副作用：函数依赖外部的状态</p><ol><li>配置</li><li>数据库</li><li>用户输入</li></ol><h4 id="柯里化" tabindex="-1">柯里化 <a class="header-anchor" href="#柯里化" aria-label="Permalink to &quot;柯里化&quot;">​</a></h4><p>当一个函数有多个参数时，先传递一部分参数调用，然后返回一个新的函数接受剩余的参数，返回结果</p><h4 id="pointfree-模式" tabindex="-1">PointFree 模式 <a class="header-anchor" href="#pointfree-模式" aria-label="Permalink to &quot;PointFree 模式&quot;">​</a></h4><p>一种函数式编程的模式</p><ol><li>不需要指定处理的数据</li><li>只需要合成运算过程(函数组合)</li><li>需要定义一些辅助的基本运算函数</li></ol><h4 id="functor-函子" tabindex="-1">Functor 函子 <a class="header-anchor" href="#functor-函子" aria-label="Permalink to &quot;Functor 函子&quot;">​</a></h4><p>特殊的容器，通过一个普通的对象来实现，该对象有 map 方法，可以允许一个函数对值进行处理</p>`,82)])])}const u=n(i,[["render",l]]);export{k as __pageData,u as default};
