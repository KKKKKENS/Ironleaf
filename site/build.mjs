// Builds the static website (home, support, privacy, terms; English + Simplified Chinese) into site/public.
// Usage: IRONLEAF_EMAIL=you@example.com node site/build.mjs
// Plain Node, no dependencies. Deploy site/public to Cloudflare Pages.
// Design: tasteskill kit (site/assets, copied unchanged from the skill) + the page CSS below.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { legal } from './content.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, 'public');
const EMAIL = process.env.IRONLEAF_EMAIL;
if (!EMAIL || !EMAIL.includes('@')) {
  console.error('Set IRONLEAF_EMAIL to the public contact address first.');
  process.exit(1);
}
const UPDATED = '2026-12-12';
const REPO = process.env.IRONLEAF_REPO; // public repository URL; the link is left out until it exists
const SITE = 'https://ironleaf.thexingqiaoai.com';
const LEGAL = legal(EMAIL, UPDATED);
const LAUNCH = (lang) => `mailto:${EMAIL}?subject=${encodeURIComponent(lang === 'zh' ? '铁叶上线通知' : 'Ironleaf launch news')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const ARROW = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 8.4 2.6 2.6 5.4-5.6"/></svg>';
const LEAF = '<svg class="ir-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/></svg>';

// ── words ──────────────────────────────────────────────────────────────────────────────────
const T = {
  en: {
    htmlLang: 'en', base: '/', other: '/zh/', otherLabel: '中文', otherLang: 'zh-CN', name: 'Ironleaf',
    skip: 'Skip to content', menu: 'Menu',
    nav: { today: 'Workout', features: 'Features', questions: 'Questions', help: 'Help' },
    helpMenu: { label: 'Help', support: ['Support', 'Answers and contact'], privacy: ['Privacy', 'What stays on your phone'], terms: ['Terms', 'Rules for using the app'] },
    action: 'Get launch news',
    title: 'Ironleaf: workout planner app for beginners',
    description: 'Answer five questions and Ironleaf builds a workout plan for home or the gym, with the reason for every weight and rep.',
    h1: 'Workout planner for beginners',
    lead: 'Answer five questions and Ironleaf builds your plan, sets the weight and reps for every session and says why. Free, coming to iPhone and Android.',
    collageLabel: 'Ironleaf on a phone: today’s session with its weights, the setup questions and the exercise swap, beside photographs of the exercises',
    c1: { today: 'Today · Session B', rows: [['Dumbbell split squat', '3 × 8–12 · 10 kg'], ['Romanian deadlift', '3 × 8–12 · 16 kg'], ['One-arm dumbbell row', '3 × 8–12 · 14 kg'], ['Seated dumbbell press', '3 × 8–12 · 8 kg'], ['Dead bug', '3 × 8–12']], start: 'Start workout', whyQ: 'Why 14 kg?', whyA: 'Last time you did 12 reps on every set, so the weight goes up one step.' },
    c2: { q: 'What do you have?', chips: [['Dumbbells', 1], ['Pull-up bar', 1], ['Bench', 0], ['Bands', 1], ['Barbell', 0]], days: 'Days a week', mins: 'Minutes', dayVals: ['2', '3', '4', '5'], minVals: ['30', '45', '60'] },
    c3: { q: 'Can’t do this one?', reasons: ['No equipment', 'Too hard', 'Hurts'], alts: [['Incline push-up', 'Easier, same muscles'], ['Knee push-up', 'Easiest']], streak: '4 weeks in a row', streakSub: '3 workouts this week' },
    app: {
      h2: 'Today’s workout, explained set by set',
      p: 'Ironleaf picks the next session in your rotation, fills in each weight from last time and writes one line on why it changed.',
      link: 'See what else it does',
      label: 'The Ironleaf workout screen: the sets of Session B, and the dumbbell row open with its weight, reps and the reason for them',
      crumb: ['Session B', 'Lower and pull'], search: 'Search',
      side: [['Today', '15'], ['Plan', '3'], ['Progress', ''], ['Library', '50']], sideLabel: 'Next up', sideNext: ['Session C', 'Session A'],
      cols: ['Exercise', 'Set', 'Status', 'Rest'], open: 'Next', work: 'Now', done: 'Done',
      ex: [['SQ', 'Dumbbell split squat', '10 kg', 12], ['RD', 'Romanian deadlift', '16 kg', 10], ['RW', 'One-arm dumbbell row', '14 kg', 10], ['PR', 'Seated dumbbell press', '8 kg', 10], ['DB', 'Dead bug', '', 10]],
      setWord: 'Set', repsWord: 'reps', rest: '90 s',
      pane: { meta: 'Session B · exercise 3 of 5', title: 'One-arm dumbbell row', restChip: 'Rest 1:24', target: '3 sets × 8–12 reps', weight: '14 kg', why: 'Last time: 12, 12, 12 at 12 kg. You reached the top of the range, so the weight goes up one step.', sets: [['Set 1', '14 kg', '10 reps', 1], ['Set 2', '14 kg', '9 reps', 1], ['Set 3', '14 kg', '— reps', 0]], feel: 'How did that feel?', efforts: ['Easy', 'Just right', 'Hard'], cuesH: 'How to do it', cues: ['Hand and knee on the bench, back flat', 'Pull your elbow back to your hip', 'Lower slowly until your arm is straight', 'Keep your shoulders level'] },
    },
    feat: {
      h2: 'A plan for your gear and your week.', h2m: 'Change an answer and Ironleaf rebuilds it.',
      cards: [
        ['Builds a plan from five questions', 'Goal, experience, equipment, days a week and minutes a session. Bodyweight-only plans work too.'],
        ['Keeps your workout order when you miss a day', 'Sessions run A, B, C in turn. Skip Thursday and Session B is still the next one.'],
        ['Swaps any of the 50 exercises', 'Tap no equipment, too hard or uncomfortable, and get a move for the same muscles.'],
        ['Tracks your best sets in the app', 'Every finished set is saved on your phone, so you see each lift climb week by week.'],
      ],
      eq: { title: 'Your equipment', count: '3 of 5 on', rows: [['Dumbbells', 'Adjustable or a fixed pair', 1], ['Pull-up bar', 'In a doorway is fine', 1], ['Bench', 'Or a sturdy box', 0], ['Resistance bands', 'Any strength', 1], ['Barbell', 'With a rack', 0]] },
      rot: [['Session B is next', 'Waiting since Tuesday', 'now'], ['Session A done', '5 exercises · 41 min', 'Tue'], ['4 weeks in a row', 'Your streak counts weeks, not days', 'Sun']],
      swap: { title: 'Swap: Push-up', why: 'Why swap?', reasons: ['No equipment', 'Too hard', 'Uncomfortable'], on: 1, alts: [['Incline push-up', 'Hands on a bench or table'], ['Knee push-up', 'Same movement, less load'], ['Dumbbell floor press', 'Lying on the floor, two dumbbells'], ['Dumbbell bench press', 'Needs a bench'], ['Machine chest press', 'At the gym']] },
      stat: { label: 'Dumbbell bench press', range: 'Last 14 sessions', num: '18 kg', delta: '4 kg', sub: 'best set: 18 kg × 10', axis: ['Sep', 'Oct', 'Today'] },
    },
    faq: {
      h2: 'Questions', photoAlt: 'A glute bridge on a mat, one of the bodyweight exercises', p: 'Short answers here, the rest on the support page.', link: 'Read the support page',
      items: [
        ['How much does Ironleaf cost?', 'Nothing. The free version shows ads, never during a workout. A one-time purchase removes them.'],
        ['Where is my workout data?', 'On your phone. There is no account and no server; export everything from Settings whenever you like.'],
        ['Do I need a gym for the workouts?', 'No. Tell Ironleaf you have no equipment and every session uses bodyweight moves.'],
        ['When can I download the app?', 'Ironleaf is coming to the App Store and Google Play. Email us and we reply on the day it is out.'],
        ['Is the app’s code open?', 'Yes. Ironleaf is open source under the Apache-2.0 license.'],
        ['Are the workouts medical advice?', 'No. Ironleaf gives general training suggestions. See a doctor first if you have a health condition, and stop if something hurts.'],
      ],
    },
    close: { h2: 'Hear the day Ironleaf launches', line: 'Coming to the App Store and Google Play. One email when it is out.' },
    footer: { lede: 'Workout plans for beginners, at home or at the gym.', app: 'App', help: 'Help', lang: 'Language', source: 'Source code', credits: 'Exercise photographs via free-exercise-db' },
  },
  zh: {
    htmlLang: 'zh-CN', base: '/zh/', other: '/', otherLabel: 'English', otherLang: 'en', name: '铁叶',
    skip: '跳到正文', menu: '菜单',
    nav: { today: '训练', features: '功能', questions: '问答', help: '帮助' },
    helpMenu: { label: '帮助', support: ['技术支持', '常见问题和联系方式'], privacy: ['隐私政策', '哪些数据留在手机上'], terms: ['使用条款', '使用 App 的规则'] },
    action: '获取上线通知',
    title: '铁叶 Ironleaf：给健身新手的训练计划 App',
    description: '回答 5 个问题，铁叶帮你排好在家或健身房的训练计划，每个重量和次数都说明理由。',
    h1: '给健身新手的训练计划 App',
    lead: '回答 5 个问题，铁叶帮你排好计划，每次训练都写好重量和次数，并告诉你为什么。免费，即将上线 iPhone 和 Android。',
    collageLabel: '手机上的铁叶：今天的训练和重量、引导问题、换动作，旁边是动作照片',
    c1: { today: '今天 · 训练 B', rows: [['哑铃分腿蹲', '3 × 8–12 · 10 kg'], ['罗马尼亚硬拉', '3 × 8–12 · 16 kg'], ['单臂哑铃划船', '3 × 8–12 · 14 kg'], ['坐姿哑铃推举', '3 × 8–12 · 8 kg'], ['死虫式', '3 × 8–12']], start: '开始训练', whyQ: '为什么是 14 kg？', whyA: '上次每组都做满 12 次，这次加一档重量。' },
    c2: { q: '你有哪些器材？', chips: [['哑铃', 1], ['单杠', 1], ['卧推凳', 0], ['弹力带', 1], ['杠铃', 0]], days: '每周几天', mins: '每次几分钟', dayVals: ['2', '3', '4', '5'], minVals: ['30', '45', '60'] },
    c3: { q: '这个动作做不了？', reasons: ['没器材', '太难', '不舒服'], alts: [['上斜俯卧撑', '更容易，练同样部位'], ['跪姿俯卧撑', '最容易']], streak: '连续 4 周', streakSub: '本周已练 3 次' },
    app: {
      h2: '今天的训练，每一组都讲清楚',
      p: '铁叶按轮换顺序选出下一次训练，根据上次的成绩填好每个重量，再用一句话说明为什么这样变。',
      link: '看看还能做什么',
      label: '铁叶的训练界面：训练 B 的每一组，打开的是单臂哑铃划船，写着重量、次数和理由',
      crumb: ['训练 B', '下肢和拉'], search: '搜索',
      side: [['今天', '15'], ['计划', '3'], ['进度', ''], ['动作库', '50']], sideLabel: '接下来', sideNext: ['训练 C', '训练 A'],
      cols: ['动作', '组', '状态', '休息'], open: '待做', work: '进行中', done: '完成',
      ex: [['分', '哑铃分腿蹲', '10 kg', 12], ['硬', '罗马尼亚硬拉', '16 kg', 10], ['划', '单臂哑铃划船', '14 kg', 10], ['推', '坐姿哑铃推举', '8 kg', 10], ['死', '死虫式', '', 10]],
      setWord: '第', repsWord: '次', rest: '90 秒',
      pane: { meta: '训练 B · 第 3 个动作，共 5 个', title: '单臂哑铃划船', restChip: '休息 1:24', target: '3 组 × 8–12 次', weight: '14 kg', why: '上次：12 kg 做了 12、12、12 次。已经做到区间上限，这次加一档重量。', sets: [['第 1 组', '14 kg', '10 次', 1], ['第 2 组', '14 kg', '9 次', 1], ['第 3 组', '14 kg', '— 次', 0]], feel: '这组感觉怎么样？', efforts: ['轻松', '刚好', '吃力'], cuesH: '动作要点', cues: ['一侧手和膝撑在凳上，背部放平', '把手肘往后拉到髋部', '慢慢放下，直到手臂伸直', '两肩保持水平'] },
    },
    feat: {
      h2: '按你的器材和时间排计划。', h2m: '改一个答案，计划就重新排。',
      cards: [
        ['用 5 个问题排出计划', '目标、经验、器材、每周几天、每次多久。只有徒手也能排出完整计划。'],
        ['漏练一天也不乱', '训练按 A、B、C 轮换。周四没练，下一次还是 B。'],
        ['50 个动作随时可换', '选「没器材」「太难」或「不舒服」，换成练同样部位的动作。'],
        ['记录你的最好成绩', '每组完成后都存在手机上，每个动作一周比一周进步，看得见。'],
      ],
      eq: { title: '你的器材', count: '已选 3 / 5', rows: [['哑铃', '可调或固定一对都行', 1], ['单杠', '门框单杠也可以', 1], ['卧推凳', '结实的箱子也行', 0], ['弹力带', '任何阻力都行', 1], ['杠铃', '需要深蹲架', 0]] },
      rot: [['下一次：训练 B', '从周二开始等你', '现在'], ['训练 A 已完成', '5 个动作 · 41 分钟', '周二'], ['连续 4 周', '按周算，不按天算', '周日']],
      swap: { title: '换动作：俯卧撑', why: '为什么要换？', reasons: ['没器材', '太难', '不舒服'], on: 1, alts: [['上斜俯卧撑', '手撑在凳子或桌子上'], ['跪姿俯卧撑', '同样的动作，负荷更小'], ['哑铃地板卧推', '躺在地上，用两只哑铃'], ['哑铃卧推', '需要卧推凳'], ['器械推胸', '在健身房']] },
      stat: { label: '哑铃卧推', range: '最近 14 次', num: '18 kg', delta: '4 kg', sub: '最好一组：18 kg × 10', axis: ['9 月', '10 月', '今天'] },
    },
    faq: {
      h2: '常见问题', photoAlt: '在垫子上做臀桥，徒手动作之一', p: '这里是简短回答，更多在技术支持页。', link: '查看技术支持',
      items: [
        ['铁叶要钱吗？', '免费。免费版有广告，但训练时从不显示。一次性购买即可去除广告。'],
        ['我的训练数据存在哪？', '只在你的手机上。没有账号，也没有服务器；随时可以在设置里导出全部数据。'],
        ['需要去健身房吗？', '不需要。告诉铁叶你没有器材，每次训练都会用徒手动作。'],
        ['什么时候能下载？', '铁叶即将登陆 App Store 和 Google Play。发邮件给我们，上线当天回复你。'],
        ['代码开源吗？', '开源，采用 Apache-2.0 许可证。'],
        ['这是医疗建议吗？', '不是。铁叶提供的是一般训练建议。有健康问题请先咨询医生，训练中感到疼痛请立即停止。'],
      ],
    },
    close: { h2: '铁叶上线时通知你', line: '即将登陆 App Store 和 Google Play。上线时只发一封邮件。' },
    footer: { lede: '给新手的训练计划，在家或健身房都能用。', app: 'App', help: '帮助', lang: '语言', source: '源代码', credits: '动作照片来自 free-exercise-db' },
  },
};

// ── page CSS: only what sits inside a visual (the hero collage, the app window's open pane, the swap card) ──
const PAGE_CSS = `
.ir-leaf { width: 1em; height: 1em; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
/* hero collage pieces */
.ly-collage { container-type: inline-size; }
.ly-collage .pc { background: #fff; color: #1c2a22; display: grid; align-content: start; gap: 1.6cqw; padding: 3.2cqw 3.4cqw; font: 400 max(13px, 2cqw)/1.35 var(--font-text); }
.pc .pc-lbl { color: #5a645d; font-size: max(13px, 1.8cqw); }
.pc .pc-h { font: 500 max(15px, 3cqw)/1.15 var(--font-display); letter-spacing: -0.01em; }
.pc .pc-row { display: grid; grid-template-columns: 1fr auto; gap: .4cqw 2cqw; padding-top: 1.6cqw; border-top: 1px solid rgb(28 42 34 / .12); }
.pc .pc-row b { font-weight: 500; } .pc .pc-row span { color: #5a645d; font-variant-numeric: tabular-nums; }
.pc .pc-btn { justify-self: start; background: #1c2a22; color: #fff; border-radius: 99px; padding: 1.2cqw 3cqw; font-weight: 500; margin-top: 1cqw; }
.pc .pc-why { border-left: 3px solid #2f7d5b; padding-left: 2cqw; }
.pc .pc-chips { display: flex; flex-wrap: wrap; gap: 1.2cqw; }
.pc .pc-chip { border: 1px solid rgb(28 42 34 / .18); border-radius: 99px; padding: .6cqw 2.2cqw; white-space: nowrap; }
.pc .pc-chip.on { background: #1c2a22; border-color: #1c2a22; color: #fff; }
.pc .pc-seg { display: flex; gap: 1cqw; } .pc .pc-seg i { flex: 1; text-align: center; font-style: normal; border: 1px solid rgb(28 42 34 / .18); border-radius: 1.4cqw; padding: .8cqw 0; font-variant-numeric: tabular-nums; }
.pc .pc-seg i.on { background: #1c2a22; border-color: #1c2a22; color: #fff; }
.pc .pc-weeks { display: flex; gap: 1.2cqw; } .pc .pc-weeks i { width: 3.4cqw; height: 3.4cqw; border-radius: 50%; background: rgb(28 42 34 / .14); }
.pc .pc-weeks i.on { background: #1c2a22; } .pc .pc-weeks i.now { background: #2f7d5b; }
.pc .pc-big { font: 500 max(18px, 4.4cqw)/1.05 var(--font-display); letter-spacing: -0.02em; }
@media (max-width: 639px) { .ly-collage .pc-today { left: 24% !important; width: 72% !important; } .ly-collage .pc-why-card { display: none; } .ly-collage .pc { gap: 6px; padding: 10px 12px; } .pc .pc-hide-sm { display: none; } .pc .pc-row { padding-top: 6px; } }
/* the app window's open pane: the exercise being done */
.ir-ex { padding: 20px 24px 32px; display: grid; gap: 16px; align-content: start; font-size: 13px; line-height: 20px; color: var(--u-ink); }
.ir-ex__head { display: flex; align-items: center; gap: 8px; }
.ir-ex__title { font: 500 22px/28px var(--font-display); letter-spacing: -0.01em; }
.ir-ex__photo { height: 320px; border-radius: var(--u-r); overflow: hidden; background: var(--u-fill); }
.ir-ex__photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; display: block; }
.ir-ex__target { display: flex; justify-content: space-between; align-items: baseline; font-size: 15px; }
.ir-ex__target b { font-weight: 500; } .ir-ex__target span { font-variant-numeric: tabular-nums; }
.ir-ex__why { margin: 0; padding: 10px 12px; border-radius: var(--u-r2, 8px); background: var(--u-fill); border-left: 3px solid var(--u-accent); color: var(--u-ink); }
.ir-ex__sets { list-style: none; margin: 0; padding: 0; display: grid; }
.ir-ex__sets li { display: grid; grid-template-columns: 1fr 1fr 1fr 24px; align-items: center; height: 40px; border-bottom: 1px solid var(--u-line); font-variant-numeric: tabular-nums; }
.ir-ex__sets li span:first-child { color: var(--u-muted); }
.ir-ex__sets i { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; background: var(--u-ink); color: var(--u-bg); }
.ir-ex__sets i svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ir-ex__sets li.is-now i { background: transparent; box-shadow: inset 0 0 0 1.5px var(--u-line-2); }
.ir-ex__effort { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ir-ex__effort .ui-meta { flex-basis: 100%; }
.ir-ex__cues { margin: 0; padding-left: 18px; display: grid; gap: 4px; color: var(--u-text-2, var(--u-ink)); }
.ir-ex__cuesh { font-weight: 500; }
/* the swap card's fragment */
.ir-swap { padding: 16px 18px; display: grid; align-content: start; gap: 12px; font-size: 13px; line-height: 20px; color: var(--u-ink); }
.ir-swap .ui-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.ir-swap .ui-chip.is-on { background: var(--u-ink); color: var(--u-bg); }
.ir-swap ul { list-style: none; margin: 0; padding: 0; display: grid; }
.ir-swap li { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 8px; padding: 10px 0; border-top: 1px solid var(--u-line); }
.ir-swap li b { font-weight: 500; display: block; } .ir-swap li small { color: var(--u-muted); font-size: 13px; }
.ir-swap li:first-child .ui-btn { background: var(--u-accent); color: var(--u-accent-ink); }
#features .panel { --p-h: 300px; }
.ir-faq-photo { aspect-ratio: 4 / 3; margin-top: var(--s-5); }
@media (max-width: 639px) { .ir-faq-photo { aspect-ratio: 4 / 5; } }
@media (max-width: 379px) { .ir-faq-photo { aspect-ratio: 16 / 9; } }
@media (max-width: 639px) { .ir-ex__sets, .ir-ex__effort { display: none; } }
@media (max-width: 639px) { #features .panel { --p-h: 180px; } }
/* the app window (sections-library.md, app-frame) */
.app.ui { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); margin-top: var(--s-7); background: var(--u-bg); border: 1px solid var(--u-border); border-radius: var(--u-r); box-shadow: var(--u-shadow); }
.app > .app__pane { position: relative; min-width: 0; min-height: 0; overflow: hidden; }
.app > .app__pane + .app__pane { border-left: 1px solid var(--u-line); }
.app > .app__pane > .ui-panel { width: 100%; border: 0; border-radius: 0; box-shadow: none; }
.app > .app__pane::after { content: ""; position: absolute; inset: auto 0 0 0; height: 64px; background: linear-gradient(transparent, var(--u-bg)); pointer-events: none; }
@media (min-width: 1024px) and (max-width: 1279px) { .app.ui { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); } }
@media (max-width: 1023px) {
  .app.ui { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
  .app > .app__pane--list { max-height: 252px; }
  .app > .app__pane--list::after { display: none; }
  .app .ui-win__side { display: none; }
  .app .ui-win__body { grid-template-columns: minmax(0, 1fr); }
  .app > .app__pane + .app__pane { border-left: 0; border-top: 1px solid var(--u-line); }
}
@media (max-width: 639px) {
  .app.ui { grid-template-rows: minmax(0, 1fr); }
  .app > .app__pane--list { display: none; }
  .app > .app__pane + .app__pane { border-top: 0; }
}
/* the small pages: support, privacy, terms */
.doc { padding: calc(var(--nav) + var(--s-9)) 0 var(--s-10); }
.doc h1 { font: var(--display-weight) var(--t-h2)/1.1 var(--font-display); letter-spacing: var(--display-tracking); margin: 0 0 var(--s-5); }
.doc h2 { font: 500 var(--t-lead)/1.4 var(--font-text); letter-spacing: 0; margin: var(--s-7) 0 var(--s-3); }
.doc p { margin: 0 0 var(--s-4); line-height: 1.7; }
.doc .doc__meta { color: var(--muted); font-size: var(--t-small); }
`;

// ── shared parts ───────────────────────────────────────────────────────────────────────────
function head(t, { title, description, pathName, alt }) {
  return `<!doctype html>
<html lang="${t.htmlLang}" data-type="software" data-radius="round" data-ground="sage" data-buttons="pill" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#f3f2ee">
<link rel="canonical" href="${SITE}${pathName}">
<link rel="alternate" hreflang="${t.otherLang}" href="${SITE}${alt}">
<meta name="site-kind" content="software">
<meta name="page-type" content="software">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/system.css">
<link rel="stylesheet" href="/assets/ui/cards.css">
<link rel="stylesheet" href="/assets/motion/motion.css">
<link rel="stylesheet" href="/assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="/assets/layout/layout.css">
<link rel="stylesheet" href="/assets/icons/icon.css">
<style>
:root {
  --p-bg: #f3f2ee; --p-surface: #e8e7e1; --p-ink: #1c2a22; --p-muted: #5a645d;
  --p-accent: #2f7d5b; --p-accent-ink: #ffffff; --p-action: #2f7d5b; --p-action-ink: #ffffff;
  --p-inv-bg: #1c2a22; --p-inv-surface: #29362e; --p-inv-ink: #f3f2ee; --p-inv-muted: #9aa099;
  --p-inv-accent: #f3f2ee; --p-inv-accent-ink: #1c2a22; --p-inv-action: #f3f2ee; --p-inv-action-ink: #1c2a22;
  --font-display: "Host Grotesk", system-ui, sans-serif;
  --font-text: "Host Grotesk", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.04em;
}
</style>
<link rel="stylesheet" href="/assets/ui/base.css">
<link rel="stylesheet" href="/assets/ui/window/fragment.css">
<link rel="stylesheet" href="/assets/ui/toggles/fragment.css">
<link rel="stylesheet" href="/assets/ui/notify/fragment.css">
<link rel="stylesheet" href="/assets/ui/stat/fragment.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="/assets/backgrounds/backgrounds.js"></script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="/assets/moments/moments.js">
<link rel="modulepreload" href="/assets/moments/lib.js">
<link rel="modulepreload" href="/assets/moments/line-carries-colour/moment.js">
<style>${PAGE_CSS}</style>
</head>`;
}

function nav(t, onHome, alt) {
  const sec = (id) => (onHome ? `#${id}` : `${t.base}#${id}`);
  const pg = (p) => `${t.base}${p}/`;
  const h = t.helpMenu;
  return `<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">${t.skip}</a>
    <a class="nav__logo" href="${onHome ? '#top' : t.base}">${t.name}</a>
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item"><a class="nav__link" href="${sec('today')}">${t.nav.today}</a></div>
      <div class="nav__item"><a class="nav__link" href="${sec('features')}">${t.nav.features}</a></div>
      <div class="nav__item"><a class="nav__link" href="${sec('questions')}">${t.nav.questions}</a></div>
      <div class="nav__item">
        <a class="nav__link" href="${pg('support')}">${t.nav.help} <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu">
          <div class="wrap grid">
            <div class="menu-col span-3">
              <p class="t-label">${h.label}</p>
              <a href="${pg('support')}">${h.support[0]}<span>${h.support[1]}</span></a>
              <a href="${pg('privacy')}">${h.privacy[0]}<span>${h.privacy[1]}</span></a>
              <a href="${pg('terms')}">${h.terms[0]}<span>${h.terms[1]}</span></a>
            </div>
          </div>
        </div>
      </div>
    </nav>
    <div class="nav__actions">
      <a class="nav__link" href="${alt}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherLabel}</a>
      <a class="btn btn--primary" href="${LAUNCH(t === T.zh ? 'zh' : 'en')}">${t.action}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="${t.menu}">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>`;
}

function footer(t, onHome, alt) {
  const lang = t === T.zh ? 'zh' : 'en';
  const sec = (id) => (onHome ? `#${id}` : `${t.base}#${id}`);
  const pg = (p) => `${t.base}${p}/`;
  const f = t.footer;
  return `<footer class="footer closing footer--statement" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">${t.close.h2}</h2>
        <p>${t.close.line}</p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="${LAUNCH(lang)}">${t.action}${ARROW}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="${onHome ? '#top' : t.base}">${t.name}</a>
          <p class="footer__lede">${f.lede}</p>
        </div>
        <div class="span-2 start-7 footer__col"><h3>${f.app}</h3><ul><li><a href="${sec('today')}">${t.nav.today}</a></li><li><a href="${sec('features')}">${t.nav.features}</a></li><li><a href="${sec('questions')}">${t.nav.questions}</a></li></ul></div>
        <div class="span-2 footer__col"><h3>${f.help}</h3><ul><li><a href="${pg('support')}">${t.helpMenu.support[0]}</a></li><li><a href="${pg('privacy')}">${t.helpMenu.privacy[0]}</a></li><li><a href="${pg('terms')}">${t.helpMenu.terms[0]}</a></li></ul></div>
        <div class="span-2 footer__col"><h3>${f.lang}</h3><ul><li><a href="${alt}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.otherLabel}</a></li>${REPO ? `<li><a href="${REPO}">${f.source}</a></li>` : ''}</ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Ironleaf</span>
        <div class="socials"></div>
        <a class="credits" href="https://github.com/yuhonas/free-exercise-db">${f.credits}</a>
      </div>
    </div>
  </div>
</footer>`;
}

const SCRIPTS = `<script type="module" src="/assets/system.js"></script>
<script type="module" src="/assets/motion/motion.js"></script>
<script type="module" src="/assets/layout/layout.js"></script>`;

const img = (file, subject, pos = '50% 50%', extra = '') => `<img src="/img/${file}" alt="" style="object-position: ${pos}" data-source="client" data-subject="${subject}"${extra}>`;

// ── the home page ──────────────────────────────────────────────────────────────────────────
function home(lang) {
  const t = T[lang];
  const a = t.app, f = t.feat, p = a.pane;
  const alt = t.other;

  const collage = `<div class="ly-collage span-6 start-4" role="img" aria-label="${esc(t.collageLabel)}">
        <div class="ly-collage__set is-on">
          <div class="ly-piece" style="left: 4%; top: 6%; width: 62%; height: 42%">${img('Dumbbell_Bench_Press.jpg', 'dumbbell bench press', '50% 45%', ' fetchpriority="high"')}</div>
          <div class="ly-piece pc pc-why-card" style="left: 4%; top: 54%; width: 38%">
            <span class="pc-h">${t.c1.whyQ}</span>
            <span class="pc-why">${t.c1.whyA}</span>
          </div>
          <div class="ly-piece pc pc-today" style="left: 46%; top: 40%; width: 50%; height: 56%">
            <span class="pc-lbl">${t.c1.today}</span>
            ${t.c1.rows.map(([n, v], i) => `<div class="pc-row${i > 2 ? ' pc-hide-sm' : ''}"><b>${n}</b><span>${v}</span></div>`).join('\n            ')}
            <span class="pc-btn pc-hide-sm">${t.c1.start}</span>
          </div>
        </div>
        <div class="ly-collage__set" aria-hidden="true">
          <div class="ly-piece" style="left: 38%; top: 6%; width: 58%; height: 40%">${img('Pushups.jpg', 'push-up', '50% 55%')}</div>
          <div class="ly-piece pc" style="left: 4%; top: 22%; width: 44%">
            <span class="pc-h">${t.c2.q}</span>
            <div class="pc-chips">${t.c2.chips.map(([n, on]) => `<span class="pc-chip${on ? ' on' : ''}">${n}</span>`).join('')}</div>
          </div>
          <div class="ly-piece" style="left: 4%; top: 66%; width: 44%; height: 30%">${img('Plank.jpg', 'plank', '50% 60%')}</div>
          <div class="ly-piece pc" style="left: 54%; top: 54%; width: 42%; height: 42%">
            <span class="pc-lbl">${t.c2.days}</span>
            <div class="pc-seg">${t.c2.dayVals.map((d) => `<i${d === '3' ? ' class="on"' : ''}>${d}</i>`).join('')}</div>
            <span class="pc-lbl">${t.c2.mins}</span>
            <div class="pc-seg">${t.c2.minVals.map((d) => `<i${d === '45' ? ' class="on"' : ''}>${d}</i>`).join('')}</div>
          </div>
        </div>
        <div class="ly-collage__set" aria-hidden="true">
          <div class="ly-piece" style="left: 4%; top: 6%; width: 40%; height: 90%">${img('Split_Squat_with_Dumbbells.jpg', 'dumbbell split squat', '50% 40%')}</div>
          <div class="ly-piece pc" style="left: 50%; top: 6%; width: 46%">
            <span class="pc-h">${t.c3.q}</span>
            <div class="pc-chips">${t.c3.reasons.map((r, i) => `<span class="pc-chip${i === 1 ? ' on' : ''}">${r}</span>`).join('')}</div>
            ${t.c3.alts.map(([n, s]) => `<div class="pc-row"><b>${n}</b><span class="pc-hide-sm">${s}</span></div>`).join('\n            ')}
          </div>
          <div class="ly-piece pc" style="left: 50%; top: 62%; width: 46%; height: 34%">
            <span class="pc-big">${t.c3.streak}</span>
            <div class="pc-weeks"><i class="on"></i><i></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="now"></i></div>
            <span class="pc-lbl">${t.c3.streakSub}</span>
          </div>
        </div>
      </div>`;

  // the app window: one row per set of Session B
  const rows = [];
  let n = 0;
  for (const [ini, name, w, reps] of a.ex) {
    for (let s = 1; s <= 3; s++) {
      n++;
      const done = n <= 7;
      const set = lang === 'zh' ? `第 ${s} 组 · ${w ? w + ' × ' : ''}${reps} ${a.repsWord}` : `Set ${s} · ${w ? w + ' × ' : ''}${reps} ${a.repsWord}`;
      rows.push(`<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${(a.ex.findIndex((e) => e[1] === name) % 5) + 1}">${ini}</span><span class="ui-win__who">${name}</span><span class="ui-win__sub">${set}</span><span class="ui-win__st${done ? ' is-done' : ''}" data-st>${done ? a.done : a.open}</span><span class="ui-win__age">${a.rest}</span></li>`);
    }
  }
  const windowFrag = `<div class="ui ui-panel ui-win" data-ui="window" data-open="${a.open}" data-work="${a.work}" data-done="${a.done}">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">${LEAF}${a.crumb[0]} <i>/</i> <b>${a.crumb[1]}</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">${a.search}</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>${a.side[0][0]}<em>${a.side[0][1]}</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 3.5h10M3 8h10M3 12.5h6"/></svg>${a.side[1][0]}<em>${a.side[1][1]}</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 12.5 6 8l3 2.5 4.5-6"/></svg>${a.side[2][0]}</span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 2.5h7l3 3v8H3z"/></svg>${a.side[3][0]}<em>${a.side[3][1]}</em></span>
      <span class="ui-win__label">${a.sideLabel}</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>${a.sideNext[0]}</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>${a.sideNext[1]}</span>
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true">${a.cols.map((c) => `<span>${c}</span>`).join('')}</div>
      <ul class="ui-win__rows">
        ${rows.join('\n        ')}
      </ul>
    </div>
  </div>
</div>`;

  const openPane = `<div class="ui-panel ir-ex">
  <div class="ir-ex__head"><span class="ui-meta">${p.meta}</span><span class="ui-spacer"></span><span class="ui-chip">${p.restChip}</span></div>
  <div class="ir-ex__title">${p.title}</div>
  <div class="ir-ex__target"><b>${p.target}</b><span>${p.weight}</span></div>
  <p class="ir-ex__why">${p.why}</p>
  <ol class="ir-ex__sets">${p.sets.map(([s, w, r, d]) => `<li class="${d ? 'is-done' : 'is-now'}"><span>${s}</span><span>${w}</span><span>${r}</span><i>${d ? CHECK : ''}</i></li>`).join('')}</ol>
  <div class="ir-ex__effort"><span class="ui-meta">${p.feel}</span>${p.efforts.map((e, i) => `<span class="ui-btn${i === 1 ? '' : ' ui-btn--ghost'}">${e}</span>`).join('')}</div>
  <div class="ir-ex__photo">${img('One-Arm_Dumbbell_Row.jpg', 'one-arm dumbbell row', '50% 45%', ' loading="lazy"')}</div>
</div>`;

  const sage = `data-fx="grain-gradient" data-fx-palette='{"bg":"#cdd6c6","surface":"#dce3d6","ink":"#262d24","accent":"#6c8e63"}' data-fx-params='{"grainMotion":0,"drift":0,"speed":0}'`;
  const eq = f.eq;
  const toggles = `<div class="ui ui-panel ui-toggles" data-ui="toggles">
                  <div class="ui-head"><svg class="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h2M12 8h2M4 5.5v5M12 5.5v5M5.5 6.5v3M10.5 6.5v3M5.5 8h5"/></svg><div class="ui-title">${eq.title}</div><span class="ui-spacer"></span><div class="ui-meta" data-tg-count>${eq.count}</div></div>
                  <ul class="ui-toggles__list">
                    ${eq.rows.map(([l, s, on]) => `<li class="ui-tg"><span class="ui-tg__text"><span class="ui-tg__label">${l}</span><span class="ui-tg__sub">${s}</span></span><button class="ui-switch${on ? ' is-on' : ''}" type="button" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${l}"><i></i></button></li>`).join('\n                    ')}
                  </ul>
                </div>`;
  const notify = `<div class="ui ui-notify" data-ui="notify">
                  <ul class="ui-notify__list" data-notify-list>
                    ${f.rot.map(([ti, b, tm], i) => `<li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16">${i === 0 ? '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/>' : i === 1 ? '<path d="m3.5 8.4 2.8 2.8 6.2-6.4"/>' : '<path d="M8 2.5c2 2 3.5 3.6 3.5 6a3.5 3.5 0 0 1-7 0c0-1.4.6-2.4 1.5-3.3.3 1 .9 1.6 1.6 1.8C7.4 5.6 7.6 4 8 2.5Z"/>'}</svg></span><span class="ui-note__text"><span class="ui-note__title">${ti}<time>${tm}</time></span><span class="ui-note__body">${b}</span></span></li>`).join('\n                    ')}
                  </ul>
                </div>`;
  const sw = f.swap;
  const swap = `<div class="ui ui-panel ir-swap">
                  <div class="ui-title">${sw.title}</div>
                  <span class="ui-meta">${sw.why}</span>
                  <div class="ui-chips">${sw.reasons.map((r, i) => `<span class="ui-chip${i === sw.on ? ' is-on' : ''}">${r}</span>`).join('')}</div>
                  <ul>${sw.alts.map(([n, s]) => `<li><span><b>${n}</b><small>${s}</small></span><span class="ui-btn ui-btn--sm ui-btn--ghost">${lang === 'zh' ? '换' : 'Swap'}</span></li>`).join('')}</ul>
                </div>`;
  const st = f.stat;
  const vals = [10, 10, 12, 12, 12, 14, 14, 14, 16, 16, 16, 16, 18, 18];
  const prev = [8, 8, 8, 10, 10, 10, 10, 12, 12, 12, 12, 14, 14, 14];
  const stat = `<div class="ui ui-panel ui-stat" data-ui="stat" data-ui-opts='{"fill":true}' data-from="14" data-to="18" data-suffix=" kg" data-values="${vals.join(',')}" data-prev="${prev.join(',')}">
                  <div class="ui-stat__head">
                    <div class="ui-stat__top"><span class="ui-stat__label">${st.label}</span><span class="ui-stat__range">${st.range}</span></div>
                    <div class="ui-stat__line"><span class="ui-stat__num" data-stat-num>${st.num}</span><span class="ui-chip ui-chip--plain ui-stat__delta"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${st.delta}</span><span class="ui-stat__sub">${st.sub}</span></div>
                  </div>
                  <div class="ui-stat__chart">
                    <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/><path class="ui-stat__cover" fill-rule="evenodd" d=""/><g class="ui-stat__bars">${vals.map((v, i) => { const h = (v / 20) * 112; return `<rect rx="3" x="${(i * 29.14).toFixed(2)}" y="${(120 - h).toFixed(2)}" width="21.14" height="${h.toFixed(2)}"/>`; }).join('')}</g></svg>
                    <div class="ui-stat__axis" aria-hidden="true">${st.axis.map((x) => `<span>${x}</span>`).join('')}</div>
                  </div>
                </div>`;

  const card = (i, stage, seed) => `<article class="card card--row card--open span-6">
            <h3>${f.cards[i][0]}</h3>
            <p>${f.cards[i][1]}</p>
            <div class="panel" ${sage} data-fx-seed="${seed}">
              ${stage}
            </div>
          </article>`;

  const body = `<body>
<!-- type: software (site-kind software)
     deal: hero triptych, nav nav-centre, close close-type, footer footer-statement, rhythm dark-band, buttons pill, mark wordmark,
           palette: the client's own leaf green #2F7D5B on a bone ground (start.mjs brand), type host (plex failed hero-lines), radius round, ground sage
     effect: card grounds grain-gradient (still, sage) in the features group
     moments: line-carries-colour on #features (the dark band) -->
${nav(t, true, alt)}

<main id="top">
  <section class="hero hero--triptych" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="span-3">
        <h1 id="hero-h">${t.h1}</h1>
        <p class="hero__lead">${t.lead}</p>
      </div>
      ${collage}
      <div class="span-3 start-10 hero__cta"><a class="btn btn--primary" href="${LAUNCH(lang)}">${t.action}${ARROW}</a></div>
    </div></div>
  </section>

  <section class="section" id="today" aria-labelledby="today-h">
    <div class="wrap">
      <div class="grid grid--top">
        <h2 class="span-5" id="today-h">${a.h2}</h2>
        <div class="span-6 start-7 stack-4">
          <p>${a.p}</p>
          <a class="link" href="#features">${a.link}</a>
        </div>
      </div>
      <div class="ui app fill" role="img" aria-label="${esc(a.label)}" data-ui-pause-host>
        <div class="app__pane app__pane--list" data-ui-loop>
${windowFrag}
        </div>
        <div class="app__pane app__pane--open">
${openPane}
        </div>
      </div>
    </div>
  </section>

  <section class="section g2 ground-inverse" id="features" aria-labelledby="features-h" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}'>
    <div class="wrap">
      <div class="group">
        <div class="section-head">
          <h2 id="features-h">${f.h2} <span class="muted">${f.h2m}</span></h2>
        </div>
        <div class="grid">
          ${card(0, `<div class="stage stage--fade-b"><div class="at-right to-edge" style="--ax:32px;--ay:40px" data-ui-loop>
                ${toggles}
              </div></div>`, 21)}
          ${card(1, `<div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:380px;--ax:32px;--ay:calc(100% - 180px);--ay-sm:calc(100% - 180px)">
                ${notify}
              </div></div>`, 34)}
        </div>
      </div>
      <div class="grid">
          ${card(2, `<div class="stage stage--fade-b"><div class="at-rise fit to-edge" style="--fit-max:400px;--ax:max(24px, 50% - 200px);--ay:56px;--ay-sm:24px">
                ${swap}
              </div></div>`, 55)}
          ${card(3, `<div class="stage stage--fade-b"><div class="at-rise fit to-edge" style="--fit-max:420px;--ax:max(24px, 50% - 210px);--ay:56px;--ay-sm:24px">
                ${stat}
              </div></div>`, 89)}
      </div>
    </div>
  </section>

  <section class="section" id="questions" aria-labelledby="questions-h" style="--h: 1; --hm: 2">
    <div class="wrap">
      <div class="grid grid--top fill">
        <div class="span-5 stack-4">
          <h2 id="questions-h">${t.faq.h2}</h2>
          <p>${t.faq.p}</p>
          <a class="link" href="${t.base}support/">${t.faq.link}</a>
          <div class="frame frame--photo ir-faq-photo"><img class="frame__img" src="/img/Butt_Lift_Bridge.jpg" alt="${t.faq.photoAlt}" loading="lazy" data-source="client" data-subject="glute bridge"></div>
        </div>
        <div class="faq span-6 start-7">
          ${t.faq.items.map(([q, ans]) => `<div class="faq__item"><h3>${q}</h3><p>${ans}</p></div>`).join('\n          ')}
        </div>
      </div>
    </div>
  </section>
</main>

${footer(t, true, alt)}

${SCRIPTS}
</body>
</html>
`;
  return head(t, { title: t.title, description: t.description, pathName: t.base, alt }) + '\n' + body;
}

// ── the small pages ────────────────────────────────────────────────────────────────────────
function small(lang, key) {
  const t = T[lang];
  const d = LEGAL[lang][key];
  const alt = `${t.other}${key}/`;
  const content = key === 'support'
    ? `${d.body.map((p) => `<p>${p}</p>`).join('\n')}\n${d.faq.map(([h, p]) => `<h2>${h}</h2>\n<p>${p}</p>`).join('\n')}`
    : `<p class="doc__meta">${d.updated}</p>\n${d.sections.map(([h, p]) => `<h2>${h}</h2>\n<p>${p}</p>`).join('\n')}`;
  const desc = key === 'support' ? t.helpMenu.support[1] : key === 'privacy' ? t.helpMenu.privacy[1] : t.helpMenu.terms[1];
  return `${head(t, { title: d.title, description: `${t.name}: ${desc}`, pathName: `${t.base}${key}/`, alt })}
<body>
${nav(t, false, alt)}
<main id="top">
  <article class="doc"><div class="wrap"><div class="measure">
<h1>${d.h1}</h1>
${content}
  </div></div></article>
</main>
${footer(t, false, alt)}
${SCRIPTS}
</body>
</html>
`;
}

// ── write ──────────────────────────────────────────────────────────────────────────────────
function write(rel, html) {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
if (!fs.existsSync(path.join(here, 'assets', 'system.css'))) {
  console.error('site/assets is missing: copy the tasteskill kit (design-taste-frontend/assets) there first. It is not in the repository.');
  process.exit(1);
}
fs.cpSync(path.join(here, 'assets'), path.join(out, 'assets'), { recursive: true });
fs.cpSync(path.join(here, 'src', 'img'), path.join(out, 'img'), { recursive: true });
for (const f of ['favicon.svg', 'share.jpg']) {
  const src = path.join(here, 'src', f);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, f));
}

for (const lang of ['en', 'zh']) {
  const prefix = lang === 'en' ? '' : 'zh/';
  write(`${prefix}index.html`, home(lang));
  for (const key of ['support', 'privacy', 'terms']) write(`${prefix}${key}/index.html`, small(lang, key));
}
console.log('built', out);
