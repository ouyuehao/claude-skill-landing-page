function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-xl font-bold text-slate-900">CodeSnap</span>
        <a
          href="#cta"
          className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          免费开始
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 text-center max-w-4xl mx-auto">
      <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
        已支持 50+ 编程语言
      </span>
      <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
        一行代码，
        <br />
        <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
          生成漂亮分享卡片
        </span>
      </h1>
      <p className="text-lg text-slate-500 max-w-xl mx-auto mb-8">
        粘贴代码片段，3 秒出图。支持语法高亮、自定义主题，让技术分享更有格调。
      </p>
      <div className="flex gap-4 justify-center">
        <a
          href="#cta"
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-md"
        >
          免费开始使用
        </a>
        <a
          href="#features"
          className="border border-slate-200 text-slate-700 px-8 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
        >
          了解更多
        </a>
      </div>
      <div className="mt-16 bg-slate-900 rounded-2xl p-6 shadow-xl">
        <div className="flex gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <pre className="text-left text-sm text-green-300 font-mono overflow-x-auto">
          <code>{`function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // 55`}</code>
        </pre>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="py-16 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-12 text-center">
        {[
          ["50,000+", "开发者使用"],
          ["200万+", "卡片已生成"],
          ["4.9 ⭐", "用户评分"],
        ].map(([num, label]) => (
          <div key={label}>
            <div className="text-3xl font-bold text-slate-900">{num}</div>
            <div className="text-sm text-slate-500 mt-1">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: "🎨", title: "语法高亮", desc: "50+ 语言精准着色" },
    { icon: "🖼️", title: "一键导出", desc: "PNG / SVG 高清输出" },
    { icon: "🎭", title: "主题切换", desc: "20+ 预设主题随心换" },
    { icon: "⚡", title: "API 批量", desc: "接入自动化工作流" },
  ];

  return (
    <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">
        强大功能，简单操作
      </h2>
      <p className="text-center text-slate-500 mb-12">从代码到精美卡片，只需几秒</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((f) => (
          <div
            key={f.title}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-sm text-slate-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">三步出图</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["📋", "粘贴代码", "贴到编辑器中，自动识别语言"],
            ["🎨", "选择样式", "挑主题，调圆角和阴影"],
            ["✨", "导出分享", "一键导出到社交平台"],
          ].map(([icon, title, desc]) => (
            <div key={title} className="text-center">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                {icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">开发者们这样说</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {[
          ["张三", "@zhangsan_dev", "写技术博客的标配，每次发代码都用它生成卡片，点赞量翻倍。"],
          ["李四", "@lisi_frontend", "API 太好用了，把团队的代码分享流程直接自动化了。"],
        ].map(([name, handle, quote]) => (
          <div key={handle} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <p className="text-slate-600 mb-4 italic">"{quote}"</p>
            <div>
              <div className="font-semibold text-slate-900">{name}</div>
              <div className="text-sm text-slate-400">{handle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    { name: "免费版", price: "¥0", desc: "个人轻度使用", features: ["每月 10 张卡片", "基础主题", "PNG 导出", "社区支持"] },
    { name: "Pro版", price: "¥29", desc: "专业开发者首选", features: ["无限卡片生成", "全部 20+ 主题", "PNG + SVG 导出", "API 调用", "优先支持"], popular: true },
    { name: "企业版", price: "¥199", desc: "团队协作", features: ["Pro 版全部功能", "无限 API", "SSO 登录", "私有部署", "专属客户经理"] },
  ];

  return (
    <section id="cta" className="py-20 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">选择适合你的方案</h2>
        <p className="text-center text-slate-500 mb-12">免费开始，随时升级</p>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-2xl p-8 border shadow-sm relative ${
                plan.popular ? "border-indigo-400 shadow-md ring-2 ring-indigo-100" : "border-slate-100"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-6 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  最受欢迎
                </span>
              )}
              <h3 className="text-lg font-semibold text-slate-900 mb-1">{plan.name}</h3>
              <p className="text-sm text-slate-400 mb-4">{plan.desc}</p>
              <div className="text-4xl font-extrabold text-slate-900 mb-6">
                {plan.price}<span className="text-sm font-normal text-slate-400">/月</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-slate-600 flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`block text-center py-3 rounded-xl font-semibold transition-colors ${
                  plan.popular
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                立即开始
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="text-white font-bold text-lg">CodeSnap</span>
          <span className="ml-2 text-sm">— 让代码更出彩</span>
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-white transition-colors">隐私政策</a>
          <a href="#" className="hover:text-white transition-colors">服务条款</a>
          <a href="#" className="hover:text-white transition-colors">联系我们</a>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 mt-8">Built with ❤️ by CodeSnap Team</div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
