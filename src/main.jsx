import React, { useState, useRef } from 'react'
import ReactDOM from 'react-dom/client'
import html2canvas from 'html2canvas'

// --- 图标组件 ---
const Icons = {
    Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>,
    Upload: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>,
    Refresh: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/></svg>,
    Zap: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    Layers: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    FileText: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>,
    Plus: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    Trash: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
    ChevronLeft: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
    ChevronRight: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>,
    Share: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
};

function App() {
    // --- Global State ---
    const [mode, setMode] = useState('cover');
    const [isDownloading, setIsDownloading] = useState(false);
    const previewRef = useRef(null);
    const coverFileInputRef = useRef(null);
    const contentFileInputRef = useRef(null);

    // --- Cover State ---
    const [coverConfig, setCoverConfig] = useState({
        title: "我拒掉了90%\n面试者只因\n这一个动作",
        subtitle: "500强高管坦白：JD里没写的潜规则",
        tag: "七哥毒辣揭秘",
        bgImage: null,
        maskOpacity: 0.7,
        showWarning: true,
        authorName: "@七哥聊职场逆袭"
    });

    // --- Content State ---
    const [activePageIndex, setActivePageIndex] = useState(0);
    const [pageTitle, setPageTitle] = useState("面试必备的10大问");
    const [contentBgImage, setContentBgImage] = useState(null);
    const [contentMaskOpacity, setContentMaskOpacity] = useState(0.85);
    const [contentShowWarning, setContentShowWarning] = useState(true);

    const [contentPages, setContentPages] = useState([
        {
            id: 1,
            sections: [
                {
                    id: 101,
                    heading: "7. 请举一个你解决过的最复杂的工作问题",
                    badge: "🔍 考察点",
                    content: "问题解决能力，用STAR法则准没错。\n\n参考话术：之前在XX场景下，碰到了XX问题，当时还受XX限制。我先理清楚问题根源，然后协调了XX资源，按XX步骤推进，最后达成了XX结果。"
                },
                {
                    id: 102,
                    heading: "8. 薪资期望是多少？",
                    badge: "🔑 关键点",
                    content: "别乱报价，结合市场和自身价值。\n\n参考话术：我了解了一下这个行业的薪资水平，再加上我有X年经验，还掌握XX技能或者有XX项目成果，期望薪资是XX-XX区间。"
                }
            ]
        }
    ]);

    // --- Handlers ---
    const handleCoverChange = (field, value) => setCoverConfig(prev => ({ ...prev, [field]: value }));
    
    const handleImageUpload = (e, setFn) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => setFn(prev => typeof prev === 'object' && prev !== null ? {...prev, bgImage: ev.target.result} : ev.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleAddPage = () => {
        const newPage = { id: Date.now(), sections: [] };
        setContentPages([...contentPages, newPage]);
        setActivePageIndex(contentPages.length);
    };
    const handleRemovePage = () => {
        if (contentPages.length <= 1) return alert("至少保留一页");
        const newPages = contentPages.filter((_, idx) => idx !== activePageIndex);
        setContentPages(newPages);
        if (activePageIndex >= newPages.length) setActivePageIndex(newPages.length - 1);
    };
    const handlePrevPage = () => setActivePageIndex(prev => Math.max(0, prev - 1));
    const handleNextPage = () => setActivePageIndex(prev => Math.min(contentPages.length - 1, prev + 1));

    const updateSection = (id, field, value) => {
        const updatedPages = [...contentPages];
        updatedPages[activePageIndex].sections = updatedPages[activePageIndex].sections.map(s => s.id === id ? { ...s, [field]: value } : s);
        setContentPages(updatedPages);
    };
    const addSection = () => {
        const updatedPages = [...contentPages];
        updatedPages[activePageIndex].sections.push({ id: Date.now(), heading: `新标题...`, badge: "💡 提示", content: "输入内容..." });
        setContentPages(updatedPages);
    };
    const removeSection = (id) => {
        const updatedPages = [...contentPages];
        updatedPages[activePageIndex].sections = updatedPages[activePageIndex].sections.filter(s => s.id !== id);
        setContentPages(updatedPages);
    };

    const handleShare = () => {
        try {
            navigator.clipboard.writeText(window.location.href);
            const btn = document.getElementById('share-btn-text');
            const original = btn.innerText;
            btn.innerText = "已复制";
            setTimeout(() => btn.innerText = original, 2000);
        } catch(e) { alert("地址已复制"); }
    };

    // --- 核心修复：下载功能 V3.6 ---
    const handleDownload = async () => {
        if (!previewRef.current) return;
        setIsDownloading(true);
        try {
            // 给浏览器一点渲染时间
            await new Promise(r => setTimeout(r, 300));
            
            const canvas = await html2canvas(previewRef.current, {
                useCORS: true,
                scale: 2, // 2倍高清
                backgroundColor: '#000000', // 强制黑底
                scrollX: 0,
                scrollY: 0,
                letterRendering: 1,
                // 关键修复：克隆节点时移除渐变文字，改为纯金颜色，防止html2canvas渲染空白
                onclone: (clonedDoc) => {
                    const gradientTexts = clonedDoc.querySelectorAll('.text-gradient-gold');
                    gradientTexts.forEach(el => {
                        el.style.background = 'none';
                        el.style.webkitTextFillColor = 'initial';
                        el.style.color = '#FFD700';
                    });
                }
            });

            const link = document.createElement('a');
            link.download = `七哥${mode === 'cover' ? '封面' : `内页_P${activePageIndex+1}`}_${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            console.error("Export error", err);
            alert("导出失败，请尝试刷新页面");
        } finally {
            setIsDownloading(false);
        }
    };

    // --- Render ---
    return (
        <div className="flex flex-col md:flex-row h-screen max-w-[1600px] mx-auto bg-[#111] text-white font-sans">
            
            {/* LEFT PANEL: CONTROLS */}
            <div className="w-full md:w-[450px] bg-[#1a1a1a] border-r border-[#333] flex flex-col p-6 overflow-y-auto z-20 shadow-2xl">
                <header className="mb-4 flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-xl font-black text-seven-gold flex items-center gap-2">
                            七哥内容工厂
                            <span className="text-[10px] bg-[#333] text-gray-400 px-2 py-0.5 rounded border border-[#444]">V3.6 完美版</span>
                        </h1>
                        <button onClick={handleShare} className="text-xs flex items-center gap-1 bg-[#222] hover:bg-seven-gold hover:text-black text-seven-gold px-3 py-1.5 rounded-full transition-all border border-seven-gold/30 group">
                            <Icons.Share /> <span id="share-btn-text" className="font-bold">分享</span>
                        </button>
                    </div>
                    
                    <div className="flex bg-black p-1 rounded-lg border border-[#333]">
                        <button onClick={() => setMode('cover')} className={`flex-1 py-2 text-sm font-bold flex items-center justify-center gap-2 rounded transition-all ${mode === 'cover' ? 'bg-seven-gold text-black shadow-glow' : 'text-gray-400 hover:text-white'}`}>
                            <Icons.Layers /> 封面模式
                        </button>
                        <button onClick={() => setMode('content')} className={`flex-1 py-2 text-sm font-bold flex items-center justify-center gap-2 rounded transition-all ${mode === 'content' ? 'bg-seven-gold text-black shadow-glow' : 'text-gray-400 hover:text-white'}`}>
                            <Icons.FileText /> 内页模式
                        </button>
                    </div>
                </header>

                {/* INPUTS AREA */}
                <div className="flex-1 space-y-6 animate-fade-in">
                    {mode === 'cover' ? (
                        <>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">主标题</label>
                                <textarea value={coverConfig.title} onChange={e => handleCoverChange('title', e.target.value)} className="w-full bg-[#000] border border-[#333] rounded p-3 text-seven-gold font-bold text-lg focus:outline-none focus:border-seven-gold transition h-28 leading-tight resize-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">副标题</label>
                                <input value={coverConfig.subtitle} onChange={e => handleCoverChange('subtitle', e.target.value)} className="w-full bg-[#000] border border-[#333] rounded p-3 text-white focus:outline-none focus:border-seven-gold transition" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">标签</label>
                                <div className="flex gap-2">
                                    <input value={coverConfig.tag} onChange={(e) => handleCoverChange('tag', e.target.value)} className="flex-1 bg-[#000] border border-[#333] rounded p-3 text-white focus:outline-none focus:border-seven-gold transition" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">背景图</label>
                                <div onClick={() => coverFileInputRef.current.click()} className="border-2 border-dashed border-[#333] rounded-lg p-4 cursor-pointer hover:border-seven-gold hover:bg-[#222] transition group text-center">
                                    <input type="file" ref={coverFileInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, setCoverConfig)} />
                                    <span className="text-xs text-gray-500 group-hover:text-seven-gold">{coverConfig.bgImage ? "点击更换图片" : "上传背景图"}</span>
                                </div>
                                <div className="flex items-center gap-2 pt-1">
                                    <span className="text-[10px] text-gray-500">遮罩浓度</span>
                                    <input type="range" min="0" max="0.95" step="0.05" value={coverConfig.maskOpacity} onChange={e => handleCoverChange('maskOpacity', parseFloat(e.target.value))} className="flex-1 h-1 bg-[#333] rounded-lg cursor-pointer accent-seven-gold" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="warningToggle" checked={coverConfig.showWarning} onChange={e => handleCoverChange('showWarning', e.target.checked)} className="accent-seven-gold w-4 h-4" />
                                <label htmlFor="warningToggle" className="text-xs text-gray-300 cursor-pointer">显示黑黄警示带</label>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex items-center justify-between bg-black p-2 rounded border border-[#333]">
                                <button onClick={handlePrevPage} disabled={activePageIndex === 0} className="p-1 hover:text-seven-gold disabled:opacity-30"><Icons.ChevronLeft /></button>
                                <div className="text-xs font-bold text-seven-gold">P{activePageIndex + 1} <span className="text-gray-600">/ {contentPages.length}</span></div>
                                <button onClick={handleNextPage} disabled={activePageIndex === contentPages.length - 1} className="p-1 hover:text-seven-gold disabled:opacity-30"><Icons.ChevronRight /></button>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={handleAddPage} className="flex-1 bg-[#222] hover:bg-[#333] text-xs py-2 rounded text-gray-300 border border-[#333] flex items-center justify-center gap-1 transition"><Icons.Plus /> 新增页</button>
                                <button onClick={handleRemovePage} className="px-3 bg-[#222] hover:bg-red-900/50 hover:text-red-500 text-xs py-2 rounded text-gray-500 border border-[#333] transition"><Icons.Trash /></button>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">页面大标题</label>
                                <input value={pageTitle} onChange={e => setPageTitle(e.target.value)} className="w-full bg-[#000] border border-[#333] rounded p-3 text-seven-gold font-bold text-lg focus:outline-none focus:border-seven-gold transition" />
                            </div>

                            <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar max-h-[250px]">
                                <div className="flex justify-between items-end sticky top-0 bg-[#1a1a1a] pb-2 z-10">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">内容板块</label>
                                    <button onClick={addSection} className="text-xs bg-[#333] hover:bg-seven-gold hover:text-black px-2 py-1 rounded flex items-center gap-1 transition"><Icons.Plus /> 添加</button>
                                </div>
                                {contentPages[activePageIndex].sections.map((section) => (
                                    <div key={section.id} className="bg-black/50 border border-[#333] rounded-lg p-3 space-y-3 relative group">
                                        <button onClick={() => removeSection(section.id)} className="absolute top-2 right-2 text-gray-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"><Icons.Trash /></button>
                                        <input value={section.heading} onChange={e => updateSection(section.id, 'heading', e.target.value)} className="w-full bg-transparent border-b border-[#333] focus:border-seven-gold text-sm font-bold text-white outline-none pb-1" />
                                        <div className="flex gap-2 items-center">
                                            <span className="text-[10px] text-gray-500">标签</span>
                                            <input value={section.badge} onChange={e => updateSection(section.id, 'badge', e.target.value)} className="w-24 bg-[#222] rounded px-2 py-1 text-xs text-seven-gold border border-[#333] outline-none" />
                                        </div>
                                        <textarea value={section.content} onChange={e => updateSection(section.id, 'content', e.target.value)} className="w-full bg-[#111] rounded p-2 text-xs text-gray-300 border border-transparent focus:border-[#333] outline-none resize-y min-h-[80px]" />
                                    </div>
                                ))}
                            </div>
                            
                            <div className="pt-4 border-t border-[#333] space-y-3">
                                <div className="flex items-center gap-2">
                                    <input type="checkbox" id="contentWarningToggle" checked={contentShowWarning} onChange={e => setContentShowWarning(e.target.checked)} className="accent-seven-gold w-4 h-4" />
                                    <label htmlFor="contentWarningToggle" className="text-xs text-gray-300 cursor-pointer">显示黑黄警示带</label>
                                </div>
                                <div onClick={() => contentFileInputRef.current.click()} className="flex items-center justify-between text-xs text-gray-500 cursor-pointer hover:text-seven-gold">
                                    <span>内页背景图: {contentBgImage ? '已设置' : '默认'}</span>
                                    <Icons.Upload />
                                    <input type="file" ref={contentFileInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, setContentBgImage)} />
                                </div>
                                {contentBgImage && <input type="range" min="0" max="0.95" step="0.05" value={contentMaskOpacity} onChange={e => setContentMaskOpacity(parseFloat(e.target.value))} className="w-full h-1 bg-[#333] rounded-lg accent-seven-gold" />}
                            </div>
                        </>
                    )}
                </div>

                <div className="mt-4 pt-4 border-t border-[#333]">
                    <button onClick={handleDownload} disabled={isDownloading} className="w-full bg-seven-gold text-black font-black text-lg py-4 rounded hover:bg-[#ffe033] hover:shadow-glow transition transform active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-wide">
                        {isDownloading ? '生成中...' : <><Icons.Download /> 下载图片</>}
                    </button>
                </div>
            </div>

            {/* RIGHT PANEL: PREVIEW */}
            <div className="flex-1 bg-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden relative">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

                {/* PREVIEW CONTAINER */}
                <div 
                    ref={previewRef}
                    className="preview-safe-area relative shadow-2xl overflow-hidden bg-seven-black flex-shrink-0"
                    style={{ width: '540px', height: '720px' }}
                >
                    {/* --- GLOBAL DECORATION (Absolute z-30) --- */}
                    {((mode === 'cover' && coverConfig.showWarning) || (mode === 'content' && contentShowWarning)) && (
                        <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden z-30 pointer-events-none">
                            <div className="stripe-warning absolute top-8 -right-8 w-48 h-8 transform rotate-45 shadow-lg border-y-2 border-white/20"></div>
                        </div>
                    )}

                    {/* COVER RENDER */}
                    {mode === 'cover' && (
                        <div className="absolute inset-0 flex flex-col p-8 z-20">
                            {/* BG Layers */}
                            <div className="absolute inset-0 bg-gray-900 z-0">
                                {coverConfig.bgImage ? <img src={coverConfig.bgImage} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-800"></div>}
                            </div>
                            <div className="absolute inset-0 bg-black transition-opacity duration-300 z-0" style={{ opacity: coverConfig.maskOpacity }}></div>
                            
                            {/* Content */}
                            <div className="relative z-20 flex flex-col h-full justify-between">
                                <div className="flex items-start">
                                    <div className="bg-seven-red text-white font-black text-lg px-3 py-1 skew-x-[-10deg] shadow-lg border-2 border-white/10 inline-block">
                                        <div className="skew-x-[10deg] flex items-center gap-1"><Icons.Zap />{coverConfig.tag}</div>
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-col justify-center gap-6 mt-4">
                                    <div className="relative">
                                        <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-2 h-32 bg-seven-gold/80 rounded-r"></div>
                                        <h1 className="font-black text-6xl leading-[1.1] text-gradient-gold tracking-tight whitespace-pre-wrap" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8)', filter: 'drop-shadow(0 2px 0px #000)' }}>{coverConfig.title}</h1>
                                    </div>
                                    <div className="relative pl-1">
                                        <p className="text-white text-2xl font-bold leading-relaxed border-l-4 border-seven-red pl-4 py-1">{coverConfig.subtitle}</p>
                                    </div>
                                </div>
                                <div className="mt-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="bg-seven-gold text-black font-black text-xl px-4 py-2 rounded-sm flex items-center gap-1 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">点击看真相 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="rotate-45 ml-1"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></div>
                                    </div>
                                    <div className="border-t border-white/20 pt-4 flex justify-between items-end text-gray-400">
                                        <div className="font-bold text-sm tracking-widest uppercase flex items-center gap-2"><div className="w-2 h-2 bg-seven-gold rounded-full animate-pulse"></div>Rise from the ashes</div>
                                        <div className="text-xl font-black text-white italic opacity-80">{coverConfig.authorName}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CONTENT RENDER */}
                    {mode === 'content' && (
                        <div className="absolute inset-0 flex flex-col p-8 z-20">
                            {/* BG Layers */}
                            <div className="absolute inset-0 bg-[#0f0f0f] z-0"></div>
                            {contentBgImage && <div className="absolute inset-0 z-0"><img src={contentBgImage} className="w-full h-full object-cover" /></div>}
                            {contentBgImage && <div className="absolute inset-0 bg-[#0a0a0a] z-0 transition-opacity duration-300" style={{ opacity: contentMaskOpacity }}></div>}
                            <div className="absolute inset-0 opacity-[0.05] z-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333), linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%, #333)', backgroundSize: '20px 20px' }}></div>

                            {/* Header */}
                            <div className="text-center pb-6 border-b border-white/10 mb-6 relative z-10">
                                <h2 className="text-4xl font-black text-gradient-gold tracking-tight">{pageTitle}</h2>
                                <div className="w-16 h-1 bg-seven-gold mx-auto mt-3 rounded-full shadow-glow"></div>
                            </div>

                            {/* Sections */}
                            <div className="flex-1 space-y-8 relative z-10 overflow-hidden">
                                {contentPages[activePageIndex].sections.map((section) => (
                                    <div key={section.id} className="group">
                                        <h3 className="text-2xl font-bold text-white mb-3 leading-snug">{section.heading}</h3>
                                        <div className="h-[2px] w-full bg-gradient-to-r from-seven-gold to-transparent mb-4 opacity-70"></div>
                                        
                                        <div className="flex items-stretch">
                                            <div className="w-1 bg-gray-800 rounded-full flex-shrink-0 relative overflow-hidden mr-3 mt-1">
                                                <div className="absolute top-0 left-0 w-full h-1/2 bg-seven-gold opacity-50"></div>
                                            </div>
                                            
                                            <div className="flex-1 flex flex-col items-start">
                                                <div className="mb-2">
                                                    <span className="inline-flex items-center justify-center px-2 py-1 bg-[#222] border border-seven-gold/50 rounded text-[10px] font-bold tracking-wider uppercase text-seven-gold leading-none shadow-sm">
                                                        {section.badge}
                                                    </span>
                                                </div>
                                                <p className="text-gray-300 text-lg leading-relaxed font-medium whitespace-pre-wrap block">
                                                    {section.content}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Footer */}
                            <div className="mt-auto pt-3 border-t border-white/10 flex justify-between items-center text-xs text-gray-600 relative z-10 font-mono tracking-wider">
                                <div className="flex items-center gap-1.5 opacity-60"><div className="w-1.5 h-1.5 bg-seven-gold rounded-full"></div>RISE FROM THE ASHES</div>
                                <div className="text-seven-gold/50 font-bold">{String(activePageIndex + 1).padStart(2, '0')} / {String(contentPages.length).padStart(2, '0')}</div>
                                <div className="opacity-40 scale-90 origin-right">{coverConfig.authorName}</div>
                            </div>
                        </div>
                    )}

                    {/* Particle Overlay */}
                    <div className="absolute inset-0 pointer-events-none z-0 mix-blend-overlay opacity-20">
                        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-seven-gold/20 to-transparent"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-seven-red blur-[120px] rounded-full opacity-40"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
