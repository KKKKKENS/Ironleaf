// Support, privacy and terms text (English and Simplified Chinese), used by build.mjs.
export function legal(EMAIL, UPDATED) {
  return {
    en: {
    support: {
      title: 'Support — Ironleaf',
      h1: 'Support',
      body: [
        `Questions, bugs or ideas? Email <a href="mailto:${EMAIL}">${EMAIL}</a>. We usually reply within a few days.`,
        'Please include your phone model, the app version (Settings → About) and what you were doing when the problem happened.',
      ],
      faq: [
        ['Where is my data?', 'Only on your phone. Ironleaf has no accounts and no server that stores your workouts. Use Settings → Export data to keep a copy.'],
        ['I deleted the app. Can I get my workouts back?', 'No. Deleting the app deletes its data, because we never had a copy. Export your data first if you plan to switch phones.'],
        ['How do I restore "Remove ads" on a new phone?', 'Settings → Restore purchase, signed in with the same App Store or Google Play account.'],
        ['How do I change my plan?', 'Settings → Change my answers & rebuild plan. Your history is kept.'],
        ['Is this medical advice?', 'No. Ironleaf gives general training suggestions. Talk to a doctor before starting if you have a health condition, and stop if something hurts.'],
      ],
    },
    privacy: {
      title: 'Privacy Policy — Ironleaf',
      h1: 'Privacy Policy',
      updated: `Last updated: ${UPDATED}`,
      sections: [
        ['Short version', 'Your workouts, plan and settings stay on your phone. We do not have accounts, we do not run a server that receives your training data, and we never sell or share it.'],
        ['What the app stores on your device', 'Your answers to the setup questions (goal, experience, equipment, days, minutes), your generated plan, your workout logs (exercises, weights, reps, times, how hard it felt), and your settings (units, language, whether you bought "Remove ads"). This data is stored in the app\'s private storage on your device. Deleting the app deletes it. You can export it at any time from Settings.'],
        ['Exercise pictures', 'Some exercise photos are downloaded from a public GitHub repository (raw.githubusercontent.com) when you open them. Like any web request, GitHub sees your IP address. No workout data is sent.'],
        ['Advertising', 'The free version may show ads provided by Google AdMob. We request non-personalised ads only. AdMob may collect device information such as your IP address and an advertising identifier to deliver and measure ads and prevent fraud; see Google\'s policy at <a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>. Where the law requires it, the app asks for your consent before ads load. Your workout and body data are never passed to any ad network. Buying "Remove ads" turns ads off.'],
        ['Purchases', 'The one-time "Remove ads" purchase is processed by Apple or Google. We receive confirmation that you bought it, not your payment details. We may use RevenueCat to check purchase status; it receives an anonymous app user ID and your purchase receipt, not your workouts.'],
        ['Health information', 'Ironleaf does not read from or write to Apple Health or Google Health Connect in this version. Training data is never used for advertising.'],
        ['Children', 'Ironleaf is not directed to children under 13 and we do not knowingly collect their information.'],
        ['Your rights', 'Because your data is on your device, you control it directly: view it in the app, export it, or delete it (Settings → Delete all data, or uninstall). For ad-related data, use your device\'s ad settings or contact Google. Residents of the EU/UK, California and other regions have additional rights; contact us and we will help.'],
        ['Changes', 'If this policy changes, we will update this page and the date above. Significant changes will be noted in the app\'s release notes.'],
        ['Contact', `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ],
    },
    terms: {
      title: 'Terms of Use — Ironleaf',
      h1: 'Terms of Use',
      updated: `Last updated: ${UPDATED}`,
      sections: [
        ['Not medical advice', 'Ironleaf provides general fitness information and training suggestions. It is not medical advice and does not replace a doctor, physiotherapist or qualified coach. Check with a doctor before starting if you have any health condition, injury, or are pregnant. Stop exercising and seek help if you feel pain, dizziness or shortness of breath.'],
        ['Your responsibility', 'You exercise at your own risk. Use safe equipment, a safe space and good form, and choose weights you can control.'],
        ['The app', 'The app is provided "as is", without warranties. We may change or discontinue features. The source code is available under the Apache License 2.0; these terms cover use of the app as distributed through app stores.'],
        ['Purchases', '"Remove ads" is a one-time purchase handled by Apple or Google under their terms, including their refund policies.'],
        ['Limitation of liability', 'To the extent allowed by law, we are not liable for injuries, losses or damages arising from use of the app.'],
        ['Contact', `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ],
    },
    },
    zh: {
    support: {
      title: '技术支持 - 铁叶',
      h1: '技术支持',
      body: [
        `有问题、发现 bug 或者有建议？请发邮件到 <a href="mailto:${EMAIL}">${EMAIL}</a>，我们一般几天内回复。`,
        '请写上手机型号、App 版本（设置 → 关于），以及出问题时你在做什么。',
      ],
      faq: [
        ['我的数据存在哪里？', '只存在你的手机上。铁叶没有账号，也没有保存训练数据的服务器。可以在「设置 → 导出数据」留一份备份。'],
        ['删了 App，训练记录还能找回吗？', '不能。删除 App 会同时删除它的数据，因为我们从来没有副本。换手机前请先导出。'],
        ['换了新手机，怎么恢复「去除广告」？', '用同一个 App Store 或 Google Play 账号登录，在「设置 → 恢复购买」里恢复。'],
        ['怎么修改计划？', '「设置 → 重新回答问题，重排计划」。训练记录会保留。'],
        ['这是医疗建议吗？', '不是。铁叶提供的是一般训练建议。如果有健康问题，开始前请咨询医生；训练中感到疼痛请立即停止。'],
      ],
    },
    privacy: {
      title: '隐私政策 - 铁叶',
      h1: '隐私政策',
      updated: `最后更新：${UPDATED}`,
      sections: [
        ['简单说', '你的训练记录、计划和设置都只存在你的手机上。我们没有账号系统，没有接收你训练数据的服务器，也从不出售或分享这些数据。'],
        ['App 在你手机上保存什么', '你在引导中的回答（目标、经验、器材、天数、时长）、生成的计划、训练记录（动作、重量、次数、时间、感受），以及设置（单位、语言、是否购买了「去除广告」）。这些数据保存在 App 的私有存储里，删除 App 就会一起删除。你可以随时在设置里导出。'],
        ['动作图片', '部分动作图片在你打开时从一个公开的 GitHub 仓库（raw.githubusercontent.com）下载。和任何网页请求一样，GitHub 会看到你的 IP 地址。不会发送任何训练数据。'],
        ['广告', '免费版可能显示由 Google AdMob 提供的广告。我们只请求非个性化广告。AdMob 可能收集 IP 地址、广告标识符等设备信息，用于投放和统计广告、防止作弊，详见 Google 的政策：<a href="https://policies.google.com/technologies/ads">policies.google.com/technologies/ads</a>。在法律要求的地区，App 会先征得你的同意再加载广告。你的训练和身体数据绝不会传给任何广告平台。购买「去除广告」后不再显示广告。'],
        ['购买', '「去除广告」是一次性购买，由苹果或谷歌处理付款。我们只会收到你已购买的确认，拿不到你的支付信息。我们可能用 RevenueCat 核对购买状态，它收到的是匿名的用户编号和购买凭证，不包括你的训练记录。'],
        ['健康数据', '当前版本不读取、也不写入 Apple 健康或 Google Health Connect。训练数据绝不用于广告。'],
        ['儿童', '铁叶不面向 13 岁以下儿童，我们不会有意收集他们的信息。'],
        ['你的权利', '数据在你自己的设备上，你可以直接查看、导出或删除（设置 → 删除所有数据，或卸载 App）。广告相关的数据，可以在手机的广告设置里管理，或联系 Google。欧盟、英国、加州等地区的居民享有额外权利，有需要请联系我们。'],
        ['政策变更', '如果本政策有变化，我们会更新本页和上面的日期，重要变化会写在 App 的更新说明里。'],
        ['联系我们', `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ],
    },
    terms: {
      title: '使用条款 - 铁叶',
      h1: '使用条款',
      updated: `最后更新：${UPDATED}`,
      sections: [
        ['不是医疗建议', '铁叶提供的是一般健身信息和训练建议，不是医疗建议，不能代替医生、康复师或专业教练。如果你有任何健康问题、伤病或正在怀孕，开始训练前请先咨询医生。训练中出现疼痛、头晕或呼吸困难，请立即停止并寻求帮助。'],
        ['你自己的责任', '训练的风险由你自己承担。请使用安全的器材和场地，保持正确的动作，选择自己能控制的重量。'],
        ['关于 App', 'App 按「现状」提供，不作任何保证。我们可能修改或停止某些功能。源代码按 Apache License 2.0 开放；本条款适用于通过应用商店发布的 App。'],
        ['购买', '「去除广告」是一次性购买，由苹果或谷歌按其条款处理，包括退款政策。'],
        ['责任限制', '在法律允许的范围内，我们不对使用本 App 造成的伤害、损失或损害承担责任。'],
        ['联系我们', `<a href="mailto:${EMAIL}">${EMAIL}</a>`],
      ],
    },
    },
  };
}
