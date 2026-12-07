import{_ as n,o as a,c as p,a5 as e}from"./chunks/framework.DYW3_Sm4.js";const o=JSON.parse('{"title":"tmux","description":"","frontmatter":{},"headers":[],"relativePath":"tools/tmux.md","filePath":"tools/tmux.md"}'),l={name:"tools/tmux.md"};function i(r,s,c,t,b,u){return a(),p("div",null,[...s[0]||(s[0]=[e(`<h1 id="tmux" tabindex="-1">tmux <a class="header-anchor" href="#tmux" aria-label="Permalink to &quot;tmux&quot;">​</a></h1><p>一个优秀的终端复用软件,个人感觉比 iterm2 自带的分屏更加好看</p><h3 id="安装" tabindex="-1">安装 <a class="header-anchor" href="#安装" aria-label="Permalink to &quot;安装&quot;">​</a></h3><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>brew install tmux # 安装</span></span>
<span class="line"><span></span></span>
<span class="line"><span>然后输入tmux就可以进入了</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br></div></div><h1 id="主要配置" tabindex="-1">主要配置 <a class="header-anchor" href="#主要配置" aria-label="Permalink to &quot;主要配置&quot;">​</a></h1><p>vim ~/.tmux.conf</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//tumx.conf</span></span>
<span class="line"><span>//设置颜色</span></span>
<span class="line"><span>set -g status-fg white</span></span>
<span class="line"><span>set -g status-bg black</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//布局样式</span></span>
<span class="line"><span>set-option -g status-justify centre</span></span>
<span class="line"><span>set -g status-right &#39;#[fg=green][#[fg=cyan]%Y-%m-%d#[fg=green]]&#39;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//鼠标模式</span></span>
<span class="line"><span>set -g mouse on</span></span>
<span class="line"><span></span></span>
<span class="line"><span>bind -n WheelUpPane if-shell -F -t = &quot;#{mouse_any_flag}&quot; &quot;send-keys -M&quot; &quot;if</span></span>
<span class="line"><span> -Ft= &#39;#{pane_in_mode}&#39; &#39;send-keys -M&#39; &#39;select-pane -t=; copy-mode -e; send</span></span>
<span class="line"><span>-keys -M&#39;&quot;</span></span>
<span class="line"><span>bind -n WheelDownPane select-pane -t= \\; send-keys -M</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//默认的前缀比较麻烦，这里新增ctrl+x</span></span>
<span class="line"><span>set -g prefix2 C-x                        # GNU-Screen compatible prefix</span></span>
<span class="line"><span>bind C-x send-prefix -2</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br></div></div><p>tmux source-file ~/.tmux.conf //生效</p><h1 id="常用的快捷键" tabindex="-1">常用的快捷键 <a class="header-anchor" href="#常用的快捷键" aria-label="Permalink to &quot;常用的快捷键&quot;">​</a></h1><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>//都需要ctrl+x 前缀</span></span>
<span class="line"><span>% 左右平分出两个窗格</span></span>
<span class="line"><span></span></span>
<span class="line"><span>&quot; 上下平分出两个窗格</span></span>
<span class="line"><span></span></span>
<span class="line"><span>x 关闭当前窗格</span></span>
<span class="line"><span>{ 当前窗格前移</span></span>
<span class="line"><span></span></span>
<span class="line"><span>} 当前窗格后移</span></span>
<span class="line"><span></span></span>
<span class="line"><span>; 选择上次使用的窗格</span></span>
<span class="line"><span>o 选择下一个窗格，也可以使用上下左右方向键来选择</span></span>
<span class="line"><span></span></span>
<span class="line"><span>space 切换窗格布局，tmux 内置了五种窗格布局，也可以通过 ⌥1 至 ⌥5来切换</span></span>
<span class="line"><span></span></span>
<span class="line"><span>z 最大化当前窗格，再次执行可恢复原来大小</span></span>
<span class="line"><span></span></span>
<span class="line"><span>q 显示所有窗格的序号，在序号出现期间按下对应的数字，即可跳转至对应的窗格</span></span>
<span class="line"><span></span></span>
<span class="line"><span>//ps: 复制:由于是鼠标模式，得按住option键进行选择</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br></div></div><p>最后的效果：</p><p><img src="https://image-static.segmentfault.com/336/294/3362947982-5b7167d7b6ac4_articlex" alt="clipboard.png"></p>`,12)])])}const d=n(l,[["render",i]]);export{o as __pageData,d as default};
