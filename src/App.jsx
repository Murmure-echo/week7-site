import { useEffect, useState } from 'react'

const facts = [
  {
    label: '专业',
    title: '人工智能工程技术',
    body: '26 级 4 班，学号 263104445。正在补数学，也在补工程。',
  },
  {
    label: '职务',
    title: '班级宣传委员',
    body: '团日活动的记录与拍照、到梦空间的活动流程发布，都是我。',
  },
  {
    label: '在学',
    title: 'React 与前端工程',
    body: '这周第一次把页面构建成静态文件，再交给 GitHub Pages 发到公网。',
  },
]

const steps = [
  { step: '01', title: '起项目', cmd: 'npm install', note: '把 React、Vite 这些依赖装进 node_modules。' },
  { step: '02', title: '本地跑', cmd: 'npm run dev', note: '起一个只在本机可见的开发服务器，改代码即时刷新。' },
  { step: '03', title: '构建', cmd: 'npm run build', note: '把 jsx 和样式压成 dist/ 里的静态文件，谁都能托管。' },
  { step: '04', title: '发布', cmd: 'git push', note: '推到 GitHub，Actions 自动把 dist/ 部署到 Pages。' },
]

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(timer)
  }, [copied])

  async function copyLink() {
    const link = 'https://github.com/Murmure-echo'
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      window.open(link, '_blank', 'noopener')
    }
  }

  return (
    <div className="page">
      <header className="topbar">
        <a className="mark" href="#top" aria-label="回到顶部">
          <span className="seal">吴</span>
          <span className="mark-text">吴丹玉 · 个人主页</span>
        </a>
        <nav className="nav">
          <a href="#about">关于</a>
          <a href="#week">这周</a>
          <a href="#contact">联系</a>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="切换深浅色"
          >
            {theme === 'dark' ? '日间' : '夜间'}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">26 级 · 人工智能工程技术 4 班</p>
            <h1>
              你好，我是<span className="accent">吴丹玉</span>。
            </h1>
            <p className="lede">
              班级宣传委员，学过一点人工智能，也在学怎么把一页网页做得干净、跑得快、发得出去。
              白天按快门记录班里的事，晚上对着报错改代码。
            </p>
            <div className="chips">
              <span>学号 263104445</span>
              <span>人工智能工程技术</span>
              <span>宣传委员</span>
            </div>
            <div className="actions">
              <a className="btn primary" href="#week">看看这周做了什么</a>
              <button className="btn ghost" type="button" onClick={copyLink}>
                {copied ? '已复制 ✓' : '复制 GitHub 主页'}
              </button>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="ink-disc">
              <span className="disc-char">吴</span>
            </div>
            <div className="caption">一张自己的名片，用 React 写出来</div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-head">
            <p className="kicker">01 / 关于</p>
            <h2>三件能说清楚的事</h2>
          </div>
          <div className="cards">
            {facts.map((fact) => (
              <article className="card" key={fact.title}>
                <p className="card-label">{fact.label}</p>
                <h3>{fact.title}</h3>
                <p>{fact.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="week" className="section">
          <div className="section-head">
            <p className="kicker">02 / 第 7 周</p>
            <h2>一个页面，从本地到公网</h2>
            <p className="section-note">
              这个页面本身就是作业：React 写内容，Vite 打成静态文件，GitHub Actions 发布成公网地址。
              下面四条命令，就是它走过的路。
            </p>
          </div>
          <ol className="steps">
            {steps.map((item) => (
              <li className="step" key={item.step}>
                <span className="step-no">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <code>{item.cmd}</code>
                  <p>{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="section">
          <div className="contact-card">
            <div>
              <p className="kicker">03 / 联系</p>
              <h2>想聊摄影、活动策划，或者前端</h2>
              <p>
                我的代码放在 GitHub 上，页面的源文件也在这里。
                如果你发现这页哪里不对劲，欢迎直接告诉我。
              </p>
            </div>
            <div className="contact-links">
              <a href="https://github.com/Murmure-echo" target="_blank" rel="noreferrer">
                github.com/Murmure-echo
              </a>
              <span>2026 级 · 人工智能工程技术 4 班</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} 吴丹玉</span>
        <span>用 React 19 + Vite 8 构建，托管在 GitHub Pages</span>
      </footer>
    </div>
  )
}

export default App
