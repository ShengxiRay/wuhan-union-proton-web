'use client'; // 启用客户端特性（用于处理点击事件和滚动逻辑）

import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      
      {/* 1. 全宽通栏 Hero 头图区 (还原 MD Anderson 的经典超宽大视界版式) */}
      <section className="relative w-full h-[400px] md:h-[560px] bg-slate-900 flex items-center overflow-hidden">
        {/* 深色渐变层，确保文字在任何背景图下都清晰高亮，符合医疗严谨性 */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent z-10"></div>
        
        {/* 背景图：使用精选的现代化医疗科技感质感图，彰显国际化质子中心格局 */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop')" }}
        ></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full">
          <div className="max-w-2xl text-white">
            <div className="text-blue-400 font-bold tracking-widest uppercase text-xs md:text-sm mb-4">
              Wuhan Union Hospital Proton Therapy Center
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight leading-tight">
              质子治疗中心
            </h1>
            <p className="text-lg md:text-2xl font-light mb-10 text-slate-300 leading-relaxed">
              什么是质子治疗？精准放疗重塑生命新希望。
            </p>
            {/* 强行动号召 (CTA) 双按钮 */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#d82c27] hover:bg-red-700 text-white font-bold uppercase tracking-wider text-sm py-4 px-8 rounded-none transition-colors text-center">
                预约挂号与评估
              </button>
              <button className="bg-transparent border border-slate-500 hover:border-white text-white font-bold uppercase tracking-wider text-sm py-4 px-8 rounded-none transition-colors text-center">
                医生同行转诊
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 国际标准面包屑导航 (Breadcrumbs) */}
      <section className="border-b border-gray-200 bg-gray-50 hidden sm:block">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-4 text-xs text-gray-500 uppercase tracking-wider font-medium">
          <a href="#" className="hover:underline">首页</a> 
          <span className="mx-3 text-gray-300">/</span> 
          <a href="#" className="hover:underline">诊断与治疗</a> 
          <span className="mx-3 text-gray-300">/</span> 
          <a href="#" className="hover:underline">临床中心与科室</a> 
          <span className="mx-3 text-gray-300">/</span> 
          <span className="font-bold text-gray-800">质子治疗中心</span>
        </div>
      </section>

      {/* 3. 核心大格局就医与科普区：左二右一 (严格复刻 MD Anderson 的 2-COLUMN 黄金阅读比例) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 flex flex-col lg:flex-row gap-12 lg:gap-16">
        
        {/* 左侧核心学术与就医宣教区 (占 2/3 宽度) */}
        <div className="lg:w-2/3">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 leading-normal mb-6">
              欢迎来到华中科技大学同济医学院附属协和医院质子治疗中心。在这里，您将与癌症研究和治疗领域的全球顶级专家同行。
            </h2>
            <div className="w-20 h-1 bg-[#d82c27]"></div>
          </div>

          <div className="text-gray-700 text-lg leading-relaxed space-y-6">
            <p>
              武汉协和医院肿瘤中心东西湖分院质子治疗中心为前列腺癌、肺癌、头颈部肿瘤、肝癌、食道癌、脑部肿瘤、淋巴瘤、儿童肿瘤和其他罕见肿瘤患者提供目前全球最先进的放射治疗。
            </p>
            <p>
              我们的专家团队开创并引领了一种创新的、极精准的质子治疗方法——笔形束扫描技术。作为国家顶尖临床综合实力医院的有机组成部分，我们致力于将前列腺尖端放疗技术转化为对患者的人文关怀。
            </p>
            
            <h3 className="text-2xl font-bold text-slate-900 pt-6 pb-2 tracking-tight">什么是质子治疗？</h3>
            <p>
              质子治疗是一种尖端的放射治疗形式，它通过将质子束加速到接近光速，直接照射肿瘤。利用独特的“布拉格峰”物理特性，质子束在破坏癌细胞的同时，能做到精准控量，避免伤及周围健康组织。质子以很低的放射剂量进入人体，精确到达肿瘤预定深度后，瞬间释放足以杀灭肿瘤细胞的全部能量，随后能量迅速跌落至零。
            </p>
            
            {/* 核心内链指引 */}
            <ul className="space-y-4 pt-6 font-bold text-[#d82c27] text-base tracking-wide">
              <li>
                <a href="#" className="hover:underline inline-flex items-center gap-1">
                  了解更多关于质子治疗的运作原理 <span className="text-xs">→</span>
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline inline-flex items-center gap-1">
                  查看全面收录的质子治疗适应症列表 <span className="text-xs">→</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 右侧多媒体互动与高感官模块区 (占 1/3 宽度) */}
        <div className="lg:w-1/3 space-y-10">
          
          {/* 高清多媒体视频播放模块 */}
          <div className="bg-slate-900 aspect-video relative group cursor-pointer shadow-lg border border-slate-800">
            <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop')" }}></div>
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="w-16 h-16 bg-[#d82c27] text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                <svg className="w-6 h-6 ml-1 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-4 text-xs font-medium tracking-wide border-t border-white/10 z-10">
              什么是质子治疗？（医疗原理动画与专家讲解视频）
            </div>
          </div>

          {/* 国际化分站跳转模块 (还原标志性 Blue Promo 模块) */}
          <div className="bg-[#3361ad] text-white p-10 text-center flex flex-col items-center shadow-md">
            <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center mb-6 bg-white/10">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9-9c1.657 0 3 2.536 3 5.636S15.157 12 13.5 12H12m0 0l-3-3m3 3l-3 3"></path></svg>
            </div>
            <h3 className="text-xl font-bold tracking-tight mb-6 leading-snug">访问质子治疗中心英文网页</h3>
            <a href="#" className="uppercase tracking-widest font-bold text-xs border-b-2 border-white/60 pb-1.5 hover:text-slate-200 hover:border-slate-200 transition-colors">
              Proton Therapy Center Subsite →
            </a>
          </div>
        </div>
      </section>

      {/* 4. 标志性三色块强力行动号召 (1:1 复刻 Help #EndCancer 视觉模块) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-12 border-t border-gray-200">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12 tracking-tight">共同携手 · 战胜癌症</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 shadow-xl">
          {/* 红块 */}
          <div className="bg-[#d82c27] text-white p-10 text-center flex flex-col justify-between min-h-[280px]">
            <h3 className="text-2xl font-bold tracking-tight mb-4">即刻支持</h3>
            <p className="text-sm text-white/80 leading-relaxed mb-6">您的每一次关怀与捐助都将为前沿癌症临床研究注入无限动力。</p>
            <a href="#" className="border-2 border-white py-3.5 px-6 uppercase font-bold text-xs tracking-widest hover:bg-white hover:text-[#d82c27] transition-all">支持科研</a>
          </div>
          {/* 黑块 */}
          <div className="bg-black text-white p-10 text-center flex flex-col justify-between min-h-[280px]">
            <h3 className="text-2xl font-bold tracking-tight mb-4">爱心献血</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-6">临床质子治疗及肿瘤患者需要充足的血液与血小板储备支撑。</p>
            <a href="#" className="border-2 border-white py-3.5 px-6 uppercase font-bold text-xs tracking-widest hover:bg-white hover:text-black transition-all">预约登记</a>
          </div>
          {/* 蓝块 */}
          <div className="bg-[#3361ad] text-white p-10 text-center flex flex-col justify-between min-h-[280px]">
            <h3 className="text-2xl font-bold tracking-tight mb-4">文创支持</h3>
            <p className="text-sm text-white/80 leading-relaxed mb-6">通过选购协和肿瘤中心定制义卖产品，向社会各界传递抗癌信心。</p>
            <a href="#" className="border-2 border-white py-3.5 px-6 uppercase font-bold text-xs tracking-widest hover:bg-white hover:text-[#3361ad] transition-all">浏览义卖</a>
          </div>
        </div>
      </section>

      {/* 5. 1:1 像素级复刻：手风琴隐藏/展开页脚目录 (完全对接截图样式) */}
      <section className="w-full bg-white border-t border-gray-300 text-gray-800">
        
        <AccordionItem title="探索">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-4 text-base font-medium">
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">患者及家属</a></li>
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">预防与筛查</a></li>
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">捐赠者和志愿者</a></li>
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">致医生</a></li>
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">研究</a></li>
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">教育与培训</a></li>
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">临床试验</a></li>
            <li><a href="#" className="hover:underline text-gray-700 hover:text-red-600">语言</a></li>
          </ul>
        </AccordionItem>

        <AccordionItem title="关于">
          <ul className="space-y-4 text-base font-medium">
            <li><a href="#" className="hover:underline text-gray-700">关于协和肿瘤中心</a></li>
            <li><a href="#" className="hover:underline text-gray-700">招贤纳士</a></li>
            <li><a href="#" className="hover:underline text-gray-700">新闻中心</a></li>
          </ul>
        </AccordionItem>

        <AccordionItem title="找到方向">
          <ul className="space-y-4 text-base font-medium">
            <li><a href="#" className="hover:underline text-gray-700">我们的医生</a></li>
            <li><a href="#" className="hover:underline text-gray-700">地点</a></li>
            <li><a href="#" className="hover:underline text-gray-700">方向</a></li>
            <li><a href="#" className="hover:underline text-gray-700">网站地图</a></li>
          </ul>
        </AccordionItem>

        <AccordionItem title="数字可访问性">
          <ul className="space-y-4 text-base font-medium">
            <li><a href="#" className="hover:underline text-gray-700 flex items-center gap-2">信息无障碍访问声明与辅助功能 ♿</a></li>
          </ul>
        </AccordionItem>

        <AccordionItem title="联系我们">
          <div className="flex gap-16 py-6 justify-center">
            <div className="flex flex-col items-center gap-2.5">
              <div className="w-14 h-14 bg-[#c63625] rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition shadow">
                <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path></svg>
              </div>
              <span className="text-base font-bold text-gray-800">称呼</span>
            </div>
            <div className="flex flex-col items-center gap-2.5">
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-800 transition shadow">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <span className="text-base font-bold text-gray-800">提问</span>
            </div>
          </div>
        </AccordionItem>

        <AccordionItem title="保持联系">
          <div className="flex flex-wrap gap-2.5 py-4 justify-center">
            {/* 社交矩阵高纯度方块组件 */}
            {["微信", "微博", "视频号", "抖音", "知乎", "快手", "小红书"].map((mediaName, idx) => (
              <div key={idx} className="w-12 h-12 bg-[#c63625] flex flex-col items-center justify-center text-white font-bold text-xs cursor-pointer hover:bg-red-700 transition shadow-sm select-none">
                <span>{mediaName}</span>
              </div>
            ))}
          </div>
        </AccordionItem>

        <AccordionItem title="CANCERWISE播客">
          <ul className="space-y-4 text-base font-medium">
            <li><a href="#" className="hover:underline text-gray-700">收听协和医学肿瘤科普广播</a></li>
            <li><a href="#" className="hover:underline text-gray-700">癌症幸存者声频故事分享</a></li>
          </ul>
        </AccordionItem>

        <AccordionItem title="更多的">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base font-medium p-4 bg-gray-50/80 border border-gray-100">
            <li><a href="#" className="hover:underline text-gray-600">网站隐私政策</a></li>
            <li><a href="#" className="hover:underline text-gray-600">法律声明及医疗政策</a></li>
            <li><a href="#" className="hover:underline text-gray-600">向湖北省卫健委报告</a></li>
            <li><a href="#" className="hover:underline text-gray-600">全院紧急警报与通知信息</a></li>
            <li><a href="#" className="hover:underline text-gray-600">华中科技大学链接</a></li>
            <li><a href="#" className="hover:underline text-gray-600">亚洲癌症协作网络</a></li>
            <li><a href="#" className="hover:underline text-gray-600">医疗器械与耗材供应商门户</a></li>
          </ul>
        </AccordionItem>
      </section>

      {/* 6. 底部纯黑金尊严品牌信息区 (完全契合 Making Cancer History® 气场) */}
      <section className="w-full bg-black text-white py-16 px-6 text-center flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-serif mb-8 tracking-wide italic font-light">
          Making Cancer History <span className="text-xl relative -top-4 font-sans font-normal">®</span>
        </h2>
        <p className="max-w-4xl mx-auto text-gray-400 text-sm md:text-base leading-relaxed mb-12 tracking-wide font-normal">
          华中科技大学同济医学院附属协和医院肿瘤中心（东西湖癌症质子治疗中心）的使命是通过整合无缝的患者护理、开创性的科学研究和全方位的癌症预防项目，以及面向本科生、研究生、临床规培生、专业医疗人士、全体员工及社会公众的高标准医学教育，彻底消除肿瘤威胁，在华中地区、全国乃至全世界谱写“终结癌症历史”的全新篇章。
        </p>
        <div className="w-full max-w-xl h-px bg-zinc-800 mb-8"></div>
        <p className="text-gray-600 text-xs md:text-sm">
          © 2026 华中科技大学同济医学院附属协和医院肿瘤中心 · 质子中心. All rights reserved.
        </p>
      </section>

      {/* 7. 智能固化悬浮按钮组 (右下角：1:1 像素还原回到顶部 + 智能AI呼叫) */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3.5 z-50">
        {/* 回到顶部按钮 */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-14 h-14 bg-white border border-gray-400 rounded-full flex flex-col items-center justify-center text-black hover:bg-gray-100 transition-all shadow-md active:scale-95 group"
        >
          <svg className="w-4 h-4 mb-0.5 text-gray-700 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7"></path></svg>
          <span className="text-[10px] font-bold tracking-tighter text-gray-800">顶部</span>
        </button>

        {/* 智能 AI 导诊医疗助手按钮 */}
        <button className="w-14 h-14 bg-[#2f4096] text-white rounded-full flex items-center justify-center hover:bg-blue-900 transition-all shadow-xl hover:rotate-6 active:scale-95">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"></path></svg>
        </button>
      </div>

    </main>
  );
}

{/* ================= 后置原生高效组件：手风琴核心容器 ================= */}
function AccordionItem({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-gray-300 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex items-center justify-between py-5 px-6 md:px-12 font-bold text-lg md:text-xl cursor-pointer bg-white hover:bg-gray-50/80 transition-colors select-none text-slate-900">
        <span className="tracking-tight">{title}</span>
        {/* 未打开状态显示标准大 + 号 */}
        <span className="text-2xl md:text-3xl text-gray-400 font-light group-open:hidden transition-transform duration-300 leading-none select-none -translate-y-0.5">+</span>
        {/* 打开状态显示标准大 - 号 */}
        <span className="text-2xl md:text-3xl text-gray-400 font-light hidden group-open:block transition-transform duration-300 leading-none select-none -translate-y-0.5">-</span>
      </summary>
      <div className="bg-[#f2f2f2] px-6 md:px-12 py-6 border-t border-gray-200 transition-all">
        {children}
      </div>
    </details>
  );
}