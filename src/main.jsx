import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  BookOpen,
  Brush,
  Download,
  Eraser,
  ImagePlus,
  LayoutTemplate,
  Loader2,
  Monitor,
  PanelLeft,
  RefreshCcw,
  ScrollText,
  Share2,
  Smartphone,
  Sparkles,
  Square,
  Wand2,
  X
} from 'lucide-react';
import './styles.css';

const guardPrompt = [
  '',
  '【系统硬约束】',
  '1. 海报里的中文必须清晰、准确，不要错字、乱码或随机字符。',
  '2. 不要生成任何 logo、水印、二维码、时间戳或来源归属文字。',
  '3. 所有文字都应来自用户描述，不要添加无关说明。'
].join('\n');

const sizeOptions = [
  { key: '1024x1792', label: '竖版', ratio: '9:16', icon: Smartphone },
  { key: '1024x1024', label: '方形', ratio: '1:1', icon: Square },
  { key: '1792x1024', label: '横版', ratio: '16:9', icon: Monitor }
];

const presets = [
  {
    key: 'training_camp',
    title: '训练营爆款',
    titleEn: 'Training Camp',
    category: '知识付费',
    desc: '课程招生 · 深蓝金字 · 6 区块',
    size: '1024x1792',
    prompt: '生成一张高端商务科技风 9:16 竖版海报。主题是【AI 商业训练营】，主标题强调「7 天搭建你的 AI 工作流」，深蓝背景、金色标题、清晰课程收益列表、底部放报名行动按钮。'
  },
  {
    key: 'minimal_elegant',
    title: '极简留白',
    titleEn: 'Minimal',
    category: '知识付费',
    desc: '苹果邀请函风 · 大量留白',
    size: '1024x1792',
    prompt: '生成一张极简留白风竖版海报。主题是【重新思考内容创作】，大面积米白背景，细金线分割，主标题使用优雅宋体，正文克制，整体像高级发布会邀请函。'
  },
  {
    key: 'business_dark',
    title: '商务深色',
    titleEn: 'Corporate',
    category: '知识付费',
    desc: '报告封面风 · 权威数据',
    size: '1024x1792',
    prompt: '生成一张深色商务报告风海报。主题是【2026 本地生活趋势报告】，黑蓝渐变背景、金色大标题、数据图形装饰、底部三条核心洞察，版式权威专业。'
  },
  {
    key: 'handwritten_warm',
    title: '手写温暖',
    titleEn: 'Handwritten',
    category: '知识付费',
    desc: '读书会 · 治愈纸张',
    size: '1024x1792',
    prompt: '生成一张温暖手账风竖版海报。主题是【给自己的 30 天读书会】，纸张纹理背景、手绘叶子和咖啡杯，标题像手写字体，信息像贴纸一样轻轻排布。'
  },
  {
    key: 'douyin_vertical',
    title: '抖音爆款',
    titleEn: 'Douyin',
    category: '社媒传播',
    desc: '撞色粗体 · 情绪标题',
    size: '1024x1792',
    prompt: '生成一张抖音直播封面风海报。主题是【今晚 8 点直播拆解爆款】，黄色、粉色、蓝色高饱和撞色，粗体大标题，综艺花字，强烈点击欲。'
  },
  {
    key: 'xhs_note',
    title: '小红书笔记',
    titleEn: 'RED Note',
    category: '社媒传播',
    desc: '粉调拼贴 · 贴纸手账',
    size: '1024x1792',
    prompt: '生成一张小红书笔记封面。主题是【新手也能拍出高级产品图】，粉色拼贴、胶带贴纸、圆角小卡片，主标题醒目，列出 3 个实用要点。'
  },
  {
    key: 'gradient_vibrant',
    title: '炫彩渐变',
    titleEn: 'Gradient',
    category: '社媒传播',
    desc: '潮流 3D · 紫粉蓝',
    size: '1024x1792',
    prompt: '生成一张炫彩流体渐变海报。主题是【夏日灵感派对】，紫粉蓝渐变、轻微 3D 玻璃质感、未来 UI 边框、标题年轻有活力。'
  },
  {
    key: 'festive_promo',
    title: '节日促销',
    titleEn: 'Festive',
    category: '社媒传播',
    desc: '红金灯笼 · 促销大字',
    size: '1024x1792',
    prompt: '生成一张中式节日促销海报。主题是【年货节限时 5 折】，红金主色、灯笼和祥云元素、促销信息醒目，底部包含「今晚 24 点结束」。'
  },
  {
    key: 'vintage_zine',
    title: '复古杂志',
    titleEn: 'Vintage Zine',
    category: '艺术风格',
    desc: '胶片颗粒 · 暖橘杂志',
    size: '1024x1792',
    prompt: '生成一张复古杂志封面风海报。主题是【东亚的秋】，暖橘色调、胶片颗粒、杂志刊头、邮票印章细节，整体像 90 年代旅行画报。'
  },
  {
    key: 'chinese_trend',
    title: '国潮水墨',
    titleEn: 'Chinese Ink',
    category: '艺术风格',
    desc: '水墨宣纸 · 朱红印章',
    size: '1024x1792',
    prompt: '生成一张新中式国潮水墨海报。主题是【山河故人茶会】，宣纸肌理、水墨山形、朱红印章、宋体标题，传统东方感与现代留白结合。'
  },
  {
    key: 'cyberpunk',
    title: '赛博霓虹',
    titleEn: 'Cyberpunk',
    category: '艺术风格',
    desc: '黑紫霓虹 · 故障感',
    size: '1024x1792',
    prompt: '生成一张赛博朋克活动海报。主题是【夜之城 AI Hackathon】，黑紫背景、青色霓虹、故障文字、未来网格和终端提示符，科技感强。'
  },
  {
    key: 'cinematic_poster',
    title: '电影海报',
    titleEn: 'Cinematic',
    category: '艺术风格',
    desc: '戏剧光影 · 大片悬念',
    size: '1024x1792',
    prompt: '生成一张电影海报风竖版视觉。主题是【归途】，戏剧光影、人物剪影、宽银幕质感、底部电影片头信息，小字克制、有悬念。'
  }
];

const categories = [
  { key: '知识付费', label: '知识付费', desc: '课程 / 训练营 / 读书会' },
  { key: '社媒传播', label: '社媒传播', desc: '朋友圈 / 抖音 / 小红书' },
  { key: '艺术风格', label: '艺术风格', desc: '有态度的视觉表达' }
];

const analysisItems = [
  '工作流入口：商品底图、电商详情页、亚马逊/跨境页面、PPT、海报、手相、趣味图、标题改写、爆款抓取、数字人等。',
  '海报页结构：左侧固定编辑栏，右侧模板起点和结果区；支持多结果队列、重试、下载、回填 prompt。',
  '计费/账号：原站有登录、注册、充值码、余额、账单、点数不足弹窗；出图按 10 点/张呈现。',
  '接口形态：图片生成接口兼容 OpenAI，核心字段是 model、prompt、size、n；这里已封装成本地代理。'
];

function makeStaticDemoPoster({ prompt, size, model }) {
  const [width, height] = String(size || '1024x1792')
    .split('x')
    .map((value) => Number(value) || 1024);
  const ratioText = width === height ? '1:1' : width > height ? '16:9' : '9:16';
  const title = (prompt || '水木AI 海报').trim().slice(0, 18);
  const subtitle = (prompt || 'GitHub Pages 静态演示稿').trim().slice(18, 56) || 'GitHub Pages 静态演示稿';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="48%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="20%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity=".35"/>
          <stop offset="70%" stop-color="#ffffff" stop-opacity=".04"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <rect width="100%" height="100%" fill="url(#halo)"/>
      <rect x="${width * 0.1}" y="${height * 0.12}" width="${width * 0.8}" height="${height * 0.76}" rx="34" fill="#ffffff" fill-opacity=".12" stroke="#ffffff" stroke-opacity=".35"/>
      <text x="${width * 0.15}" y="${height * 0.24}" fill="#dbeafe" font-family="Arial, 'Microsoft YaHei', sans-serif" font-size="${Math.max(18, width * 0.026)}" letter-spacing="4">SHUIMU AI</text>
      <text x="${width * 0.15}" y="${height * 0.38}" fill="#ffffff" font-family="Arial, 'Microsoft YaHei', sans-serif" font-weight="800" font-size="${Math.max(34, width * 0.075)}">${escapeSvg(title)}</text>
      <foreignObject x="${width * 0.15}" y="${height * 0.44}" width="${width * 0.68}" height="${height * 0.18}">
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Arial,'Microsoft YaHei',sans-serif;color:#e0f2fe;font-size:${Math.max(18, width * 0.032)}px;line-height:1.5;font-weight:600;">${escapeSvg(subtitle)}</div>
      </foreignObject>
      <rect x="${width * 0.15}" y="${height * 0.68}" width="${width * 0.35}" height="4" fill="#fbbf24"/>
      <text x="${width * 0.15}" y="${height * 0.77}" fill="#f8fafc" font-family="Arial, 'Microsoft YaHei', sans-serif" font-size="${Math.max(16, width * 0.025)}">STATIC DEMO · ${ratioText}</text>
      <text x="${width * 0.15}" y="${height * 0.82}" fill="#bfdbfe" font-family="Arial, 'Microsoft YaHei', sans-serif" font-size="${Math.max(13, width * 0.018)}">model: ${escapeSvg(model || 'gpt-image-2')}</text>
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeSvg(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function App() {
  const [prompt, setPrompt] = React.useState('');
  const [size, setSize] = React.useState('1024x1792');
  const [model, setModel] = React.useState('gpt-image-2');
  const [results, setResults] = React.useState([]);
  const [activeResult, setActiveResult] = React.useState(null);
  const [config, setConfig] = React.useState({ hasApiKey: false });
  const pendingCount = results.filter((item) => item.status === 'pending').length;
  const canGenerate = prompt.trim().length > 0 && pendingCount < 3;
  const aspect = size === '1792x1024' ? '16 / 9' : size === '1024x1024' ? '1 / 1' : '9 / 16';

  React.useEffect(() => {
    let cancelled = false;
    fetch('/api/config')
      .then((response) => response.json())
      .then((payload) => {
        if (!cancelled) setConfig(payload);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  async function generatePoster(seedPrompt = prompt, rerunId) {
    const trimmed = seedPrompt.trim();
    if (!trimmed) return;

    const id = rerunId || `r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const item = {
      id,
      title: rerunId ? results.find((entry) => entry.id === rerunId)?.title || '海报' : `海报 #${results.length + 1}`,
      status: 'pending',
      createdAt: Date.now(),
      promptSnapshot: trimmed,
      size,
      model
    };

    setResults((current) =>
      rerunId ? current.map((entry) => (entry.id === id ? item : entry)) : [item, ...current]
    );

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `${trimmed}${guardPrompt}`,
          size,
          model
        })
      });
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('STATIC_HOST_NO_API');
      }
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error?.message || `HTTP ${response.status}`);
      }
      setResults((current) =>
        current.map((entry) =>
          entry.id === id
            ? {
                ...entry,
                status: 'done',
                url: payload.url,
                demo: payload.demo,
                request: payload.request
              }
            : entry
        )
      );
    } catch (error) {
      if (error?.message === 'STATIC_HOST_NO_API') {
        setResults((current) =>
          current.map((entry) =>
            entry.id === id
              ? {
                  ...entry,
                  status: 'done',
                  url: makeStaticDemoPoster({ prompt: trimmed, size, model }),
                  demo: true,
                  request: {
                    endpoint: '/api/generate-image',
                    note: 'GitHub Pages cannot run the Node API proxy. Deploy the server folder to a Node host for real generation.'
                  }
                }
              : entry
          )
        );
        return;
      }
      setResults((current) =>
        current.map((entry) =>
          entry.id === id ? { ...entry, status: 'error', error: error.message || '生成失败' } : entry
        )
      );
    }
  }

  function applyPreset(preset) {
    if (prompt.trim().length > 20) {
      const ok = window.confirm('当前 prompt 有内容，替换为此模板？');
      if (!ok) return;
    }
    setPrompt(preset.prompt);
    setSize(preset.size);
  }

  function recallPrompt(id) {
    const item = results.find((entry) => entry.id === id);
    if (item?.promptSnapshot) {
      setPrompt(item.promptSnapshot);
      document.querySelector('[data-editor-rail]')?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <div className="app-shell">
      <Sidebar config={config} />
      <main className="workspace">
        <TopBar model={model} setModel={setModel} pendingCount={pendingCount} />
        <div className="poster-page">
          <section className="editor-rail" data-editor-rail>
            <div className="field-block">
              <div className="field-title-row">
                <div>
                  <span className="field-title">海报 Prompt</span>
                  <span className="field-hint">直接写 / 粘贴完整描述，AI 会自行排版</span>
                </div>
                <PromptScore count={prompt.length} />
              </div>
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                spellCheck={false}
                className="prompt-input"
                placeholder={`例如：
生成一张高端商务科技风 9:16 竖版海报。

【整体风格】
- 深蓝背景，金色标题
- 课程收益列表清晰
- 底部放报名行动按钮

（下方挑一个模板自动填入）`}
              />
            </div>

            <div className="field-block">
              <div className="field-title">输出尺寸</div>
              <div className="size-grid">
                {sizeOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      className={`size-button ${size === option.key ? 'active' : ''}`}
                      key={option.key}
                      onClick={() => setSize(option.key)}
                    >
                      <Icon size={15} />
                      <span>{option.label}</span>
                      <small>{option.ratio}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="field-block">
              <div className="field-title-row">
                <span className="field-title">模型接口</span>
                <span className="field-hint">OpenAI 兼容</span>
              </div>
              <select value={model} onChange={(event) => setModel(event.target.value)} className="model-select">
                <option value="gpt-image-2">gpt-image-2</option>
                <option value="nano_banana_2">nano_banana_2</option>
              </select>
            </div>

            {pendingCount > 0 && (
              <div className="queue-note">
                <Loader2 size={13} className="spin" />
                <span>{pendingCount} 张生成中 · {pendingCount >= 3 ? '已达并发上限' : '可继续提交'}</span>
              </div>
            )}

            <div className="editor-actions">
              <button className="primary-action" disabled={!canGenerate} onClick={() => generatePoster()}>
                {pendingCount > 0 ? <Loader2 size={17} className="spin" /> : <Wand2 size={17} />}
                {prompt.trim() ? (pendingCount >= 3 ? `队列已满（${pendingCount}/3）` : '生成海报（10 点）') : '请先输入 prompt'}
              </button>
              {results.length > 1 && pendingCount === 0 && (
                <button className="icon-action" onClick={() => setResults((items) => items.slice(0, 1))} title="只保留最新">
                  <Eraser size={16} />
                </button>
              )}
              {results.length > 0 && pendingCount === 0 && (
                <button className="icon-action" onClick={() => setResults([])} title="清空全部结果">
                  <X size={16} />
                </button>
              )}
            </div>
          </section>

          <section className="canvas-area">
            <TemplatePanel onPick={applyPreset} />
            {results.length > 0 ? (
              <ResultPanel
                results={results}
                aspect={aspect}
                onRetry={(id) => {
                  const item = results.find((entry) => entry.id === id);
                  if (item) generatePoster(item.promptSnapshot, id);
                }}
                onRecall={recallPrompt}
                onOpen={setActiveResult}
              />
            ) : (
              <EmptyPreview aspect={aspect} />
            )}
            <AnalysisPanel />
          </section>
        </div>
      </main>
      {activeResult && <Lightbox item={activeResult} onClose={() => setActiveResult(null)} />}
    </div>
  );
}

function Sidebar({ config }) {
  const groups = [
    {
      title: '图片生成',
      items: ['商品底图', '电商详情页', '海报', 'AI 改图']
    },
    {
      title: '内容生产',
      items: ['PPT 生成', '标题改写', '发布编辑', '数字人']
    },
    {
      title: '增长工具',
      items: ['爆款抓取', '素材库', '账单', '定价']
    }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">小</div>
        <div>
          <div className="brand-title">水木AI</div>
          <div className="brand-subtitle">SHUIMU POSTER</div>
        </div>
      </div>
      <nav className="nav-groups">
        {groups.map((group) => (
          <div key={group.title}>
            <div className="nav-title">{group.title}</div>
            {group.items.map((item) => (
              <button key={item} className={`nav-item ${item === '海报' ? 'active' : ''}`}>
                {item === '海报' ? <LayoutTemplate size={15} /> : <PanelLeft size={15} />}
                <span>{item}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="quota-box">
        <div className="quota-label">接口状态</div>
        <strong>{config?.hasApiKey ? '已接入' : '演示模式'}</strong>
        <span>{config?.hasApiKey ? '生成会调用真实生图接口' : '接入密钥后生成真实图片'}</span>
      </div>
    </aside>
  );
}

function TopBar({ model, setModel, pendingCount }) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">Poster Workflow</div>
        <h1>海报生成</h1>
      </div>
      <div className="topbar-actions">
        <div className="status-pill">
          <Sparkles size={14} />
          {pendingCount ? `${pendingCount} 个任务生成中` : '准备就绪'}
        </div>
        <select value={model} onChange={(event) => setModel(event.target.value)} className="compact-select">
          <option value="gpt-image-2">gpt-image-2</option>
          <option value="nano_banana_2">nano_banana_2</option>
        </select>
      </div>
    </header>
  );
}

function PromptScore({ count }) {
  if (!count) return null;
  let label = '描述可能太短';
  let tone = 'muted';
  if (count >= 300 && count < 600) {
    label = '再丰富一些更好';
    tone = 'warm';
  } else if (count >= 600 && count <= 2500) {
    label = '黄金区间';
    tone = 'good';
  } else if (count > 2500) {
    label = '可能过长';
    tone = 'warm';
  }
  return <span className={`prompt-score ${tone}`}>{count} 字 · {label}</span>;
}

function TemplatePanel({ onPick }) {
  return (
    <div className="templates">
      <div className="section-heading">
        <h2>
          <BookOpen size={19} />
          模板起点
        </h2>
        <span>点击任意模板，自动填入左侧 prompt</span>
      </div>
      {categories.map((category) => (
        <div className="template-category" key={category.key}>
          <div className="category-heading">
            <strong>{category.label}</strong>
            <span>{category.desc}</span>
          </div>
          <div className="template-grid">
            {presets
              .filter((preset) => preset.category === category.key)
              .map((preset) => (
                <button className="template-card" key={preset.key} onClick={() => onPick(preset)}>
                  <div className={`template-swatch ${preset.key}`}>
                    <span>{preset.title}</span>
                    <em>
                      <Brush size={11} />
                      使用此模板
                    </em>
                  </div>
                  <div className="template-copy">
                    <strong>{preset.title}</strong>
                    <span>{preset.desc}</span>
                  </div>
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ResultPanel({ results, aspect, onRetry, onRecall, onOpen }) {
  const doneCount = results.filter((item) => item.status === 'done').length;
  return (
    <div className="results-panel">
      <div className="section-heading">
        <h2>生成的海报</h2>
        {doneCount > 1 && <button className="text-button">下载全部（{doneCount}）</button>}
      </div>
      <div className="results-grid">
        {results.map((item) => (
          <article className="result-card" key={item.id}>
            <div className="result-card-head">
              <strong>{item.title}</strong>
              <div className="result-actions">
                {item.promptSnapshot && (
                  <button onClick={() => onRecall(item.id)} title="把 prompt 回填左侧编辑区">
                    <ScrollText size={13} />
                    改一下
                  </button>
                )}
                {item.status === 'done' && (
                  <button onClick={() => onRetry(item.id)} title="用相同参数再生成">
                    <RefreshCcw size={13} />
                    再来
                  </button>
                )}
              </div>
            </div>
            <div className="result-frame" style={{ aspectRatio: aspect }}>
              {item.status === 'pending' && <PendingState startedAt={item.createdAt} />}
              {item.status === 'error' && (
                <div className="error-state">
                  <span>生成失败</span>
                  <p>{item.error}</p>
                  <button onClick={() => onRetry(item.id)}>重试</button>
                </div>
              )}
              {item.status === 'done' && (
                <button className="image-button" onClick={() => onOpen(item)}>
                  <img src={item.url} alt={item.title} />
                </button>
              )}
            </div>
            {item.status === 'done' && (
              <div className="result-footer">
                <span className={item.demo ? 'demo-tag' : 'live-tag'}>{item.demo ? '演示结果' : '真实生成'}</span>
                <div>
                  <button onClick={() => navigator.clipboard?.writeText(item.url)} title="复制图片地址">
                    <Share2 size={13} />
                    分享
                  </button>
                  <a href={item.url} download={`${item.title}.png`}>
                    <Download size={13} />
                    下载
                  </a>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function PendingState({ startedAt }) {
  const [seconds, setSeconds] = React.useState(0);
  React.useEffect(() => {
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [startedAt]);
  const width = `${Math.min(85, (seconds / 80) * 85)}%`;
  return (
    <div className="pending-state">
      <Loader2 size={26} className="spin" />
      <span>AI 生成中 · 已 {seconds}s / 约 80s</span>
      <div className="progress-track">
        <i style={{ width }} />
      </div>
    </div>
  );
}

function EmptyPreview({ aspect }) {
  return (
    <div className="empty-preview">
      <div className="empty-copy">
        <span>
          <ImagePlus size={15} />
          12 个模板 · 3 种尺寸 · 本地代理接口
        </span>
        <h2>从一个海报模板开始</h2>
        <p>选择右侧模板后，改几个占位词，就能提交到水木AI 生图工作流。</p>
      </div>
      <div className="preview-stack">
        <div className="preview-card tall" style={{ aspectRatio: aspect }}>
          <div />
          <strong>Poster</strong>
          <span>Prompt → Image</span>
        </div>
        <div className="preview-card small">
          <div />
          <strong>RED</strong>
          <span>Note cover</span>
        </div>
      </div>
    </div>
  );
}

function AnalysisPanel() {
  return (
    <section className="analysis-panel">
      <div className="section-heading">
        <h2>网站功能分析</h2>
        <span>从目标站拆出的产品能力</span>
      </div>
      <div className="analysis-grid">
        {analysisItems.map((item, index) => (
          <div className="analysis-item" key={item}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Lightbox({ item, onClose }) {
  React.useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} title="关闭">
        <X size={19} />
      </button>
      <img src={item.url} alt={item.title} onClick={(event) => event.stopPropagation()} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
