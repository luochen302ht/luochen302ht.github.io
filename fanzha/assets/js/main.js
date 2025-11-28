const carouselSlides = [
  {
    label: "聚焦主题",
    title: "反诈“心”防线守护青春",
    description: "用警觉与共识筑起防线，用科学与法律守住每一笔青春积蓄。",
    note: "青春不受骗"
  },
  {
    label: "校园提醒",
    title: "先核实再操作",
    description: "陌生来电、兼职邀请、投资链接都先找老师/家人确认，再做下一步决定。",
    note: "冷静判断"
  },
  {
    label: "行动指南",
    title: "被骗后这样做",
    description: "先止付、留证据、向公安与平台举报，避免损失扩大。",
    note: "快速反应"
  }
];

const newsData = [
  {
    title: "AI 换脸技术诈骗升级：企业高管 430 万元瞬间消失",
    description: "“合作伙伴张总”视频通话紧急要求转账，换脸逼真到让人难辨真假。",
    timestamp: "2025 年 10 月",
    detail: [
      "福州一家科技公司负责人林先生突然收到“合作伙伴张总”的视频通话，对方在视频中紧急要求他向指定账户转账 430 万元用于“临时资金周转”。林先生注意到视频中对方眼周皱纹、表情细节都与张总极为相似，且背景是张总公司的会议室。",
      "转账完成后，林先生联系张总确认，才发现被骗。原来诈骗分子利用 AI 技术，仅用 3 秒就完成了人脸信息盗取和实时换声，伪造了逼真的视频通话。"
    ]
  },
  {
    title: "缅北“徐老发”特大诈骗集团覆灭：涉案 11 亿元",
    description: "公安部通报破获“徐老发”诈骗集团，涉及千起案件与多种违法行为。",
    timestamp: "2025 年 10 月 17 日",
    detail: [
      "公安部日前通报侦破“徐老发”(徐发启)犯罪集团专案。该集团盘踞缅北，通过精心包装的“网络投资平台”实施诈骗，涉及案件 3400 余起，涉案金额高达 11 亿元，受害者遍布全国。",
      "警方查明，该集团不仅实施电信诈骗，还涉嫌故意伤害、非法拘禁等多项罪名。犯罪集团分工明确，有专人负责技术维护、推广引流、话术培训和“洗钱”，形成完整的诈骗产业链。"
    ]
  },
  {
    title: "“完美恋人”骗局：多人共同扮演“红颜知己”",
    description: "网恋中的“莎莎”其实是多人轮流扮演，17.5 万被骗后才见真相。",
    timestamp: "2025 年 11 月初",
    detail: [
      "山东聊城警方近日侦破一起精心策划的网恋诈骗案。犯罪团伙由 4 人组成，其中陈某、王某轮流扮演名为“莎莎”的女性角色，通过社交平台与受害人孙先生建立“恋爱关系”。",
      "他们精心打造“完美恋人”人设，频繁嘘寒问暖，分享生活点滴。待取得信任后，便以家人生病、投资失败等理由多次向孙先生借款，累计骗取 17.5 万元。直到孙先生提出见面，才发现“女友”竟是多名男子轮流扮演的。"
    ]
  },
  {
    title: "假冒平台客服诈骗老人百万：“共享屏幕”暗藏陷阱",
    description: "共享屏幕 App 让诈骗者实时操作受害人手机，102 万险些被转走。",
    timestamp: "2025 年 11 月 24 日",
    detail: [
      "四川成都一位 70 多岁的陈女士接到自称“某知名电商平台客服”的电话，称其账户异常，需要紧急“安全验证”。对方引导她下载了一款“共享屏幕”App，通过该应用，诈骗分子可以实时监控陈女士的手机操作。",
      "随后，骗子以“资金冻结需要临时转移”为由，诱导陈女士将 102 万元积蓄转入“安全账户”。所幸警方及时发现异常，在陈女士转账前成功拦截，避免了巨额损失。"
    ]
  },
  {
    title: "跨境网络兼职诈骗：虚假培训协议套取巨额资金",
    description: "高薪兼职配套“培训协议”与分期缴费，受害者一旦质疑就被施压违约。",
    timestamp: "2025 年 11 月初",
    detail: [
      "成都警方近日破获一起大型网络兼职诈骗案，抓获犯罪嫌疑人 7 名。该团伙以“高薪回报、居家可做”的虚假招聘信息在各大平台引流，诱骗求职者签订不规范合同和高额培训协议。",
      "他们以“线上培训”为名，要求受害者通过分期付款方式支付所谓的“培训费”，少则数万，多则十几万。当受害者发现被骗要求退款时，便以“违约”为由拒绝退款，并威胁要起诉受害者。"
    ]
  }
];

const tipsData = [
  {
    icon: "🛡️",
    title: "核实身份",
    description: "面对陌生链接、陌生电话和群聊时，主动拨打官网/官方热线回拨确认身份。"
  },
  {
    icon: "🔗",
    title: "别轻信二维码",
    description: "陌生二维码可能跳转钓鱼页，不扫码不输入支付密码，更不能泄露验证码。"
  },
  {
    icon: "📵",
    title: "拒绝“加速”施压",
    description: "诈骗常用紧迫感，提醒身边人冷静，及时向老师或家长咨询。"
  },
  {
    icon: "💬",
    title: "守住隐私",
    description: "身份证、银行卡、绑定手机号及验证码等不要随意上传或转发。"
  }
];

const lawData = [
  {
    clause: "《刑法》第二百六十六条",
    title: "诈骗罪",
    detail: "以非法占有为目的，用虚构事实或者隐瞒真相的方法，骗取公私财物。金额较大即构成诈骗罪。",
    extra: "可能面临五年有期徒刑、大额罚金，情节严重可判无期。"
  },
  {
    clause: "《网络安全法》",
    title: "保护个人信息",
    detail: "网络服务提供者应当采取技术措施防止用户数据泄露，用户应谨慎提供信息。",
    extra: "私自传播他人信息用于诈骗，可构成违法行为。"
  },
  {
    clause: "《治安管理处罚法》第二十条",
    title: "妨害社会管理秩序",
    detail: "未经允许发送大量骚扰短信/电话，扰乱社会管理秩序，可处警告、罚款或拘留。",
    extra: "警察可依法查封设备、冻结款项并追究刑事责任。"
  }
];

const caseData = [
  {
    title: "冒充学长加群“备考材料”",
    summary: "诈骗者伪装为学长，在群里发布“内部资料”需扫码支付，收费后立即拉黑。",
    hint: "再好的资料也不能替代官方渠道，先求证再付款。"
  },
  {
    title: "虚构“校友会”投资项目",
    summary: "通过朋友圈拉人进“关系群”，以分红为诱饵骗取本金。",
    hint: "投资前查清对方是否有营业执照，不盲目追求高收益。"
  },
  {
    title: "“导员办公室”电话求助",
    summary: "先了解导员联系方式，不轻易转账到陌生账号。",
    hint: "遇到紧急情况及时与班导师、辅导员核实。"
  }
];

const faqData = [
  {
    question: "收到陌生兼职邀请，先做什么？",
    answer: "不要立即加群或转账，先核实企业资质、职位发布渠道，最好请家长／辅导员陪同确认。"
  },
  {
    question: "如何辨别冒充熟人的诈骗？",
    answer: "仔细核对语气、用词、发起时间；若怀疑可直接拨打真实联系人电话确认，必要时暂不回复。"
  },
  {
    question: "银行卡、微信突然被转走怎么办？",
    answer: "第一时间冻结账户，保存流水和聊天记录，向公安机关报警并说明经过。"
  },
  {
    question: "收到自称“平台客服”的短信咋办？",
    answer: "不上当处理，不主动点击链接，可登录平台官网客服或拨打官方电话核实。"
  }
];

const reportHighlights = [
  {
    title: "12321举报",
    detail: "全国网络不良信息举报中心，支持短信/电话/官网快速举报。"
  },
  {
    title: "110/反诈中心",
    detail: "公安机关24小时接警，遇到紧急资金被动扣立即报警并提供账号信息。"
  },
  {
    title: "校园安全办",
    detail: "联系学校安全办/辅导员，他们会协助我们通报相关部门。"
  }
];

const reportSteps = [
  {
    title: "止付资金",
    detail: "立即向银行/平台说明情况，冻结账号、支付方式或追回余额。"
  },
  {
    title: "留存证据",
    detail: "截屏转账截图、聊天记录、来电号码，记录所有可追溯信息。"
  },
  {
    title: "报警备案",
    detail: "带上证据到派出所或网上报案平台进行立案登记。"
  },
  {
    title: "同步举报",
    detail: "同时向平台、学校、社区，分享被骗信息提醒周围人。"
  }
];

function renderCarousel() {
  const track = document.getElementById("carouselTrack");
  const dots = document.getElementById("carouselDots");
  if (!track || !dots) return;

  track.innerHTML = carouselSlides
    .map(
      (slide, index) => `
      <article class="carousel-slide ${index === 0 ? "active" : ""}">
        <span>${slide.label}</span>
        <h3>${slide.title}</h3>
        <p>${slide.description}</p>
        <small>${slide.note}</small>
      </article>
    `
    )
    .join("");

  dots.innerHTML = carouselSlides
    .map(
      (_, index) => `
      <button class="dot ${index === 0 ? "active" : ""}" aria-label="第${index + 1}页"></button>
    `
    )
    .join("");
}

function initCarousel() {
  const slides = Array.from(document.querySelectorAll(".carousel-slide"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  if (!slides.length || !dots.length) return;

  let activeIndex = 0;
  let timer = null;

  const setSlide = (index) => {
    slides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === index);
      dots[idx].classList.toggle("active", idx === index);
    });
    activeIndex = index;
  };

  const nextSlide = () => setSlide((activeIndex + 1) % slides.length);

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      setSlide(idx);
      resetTimer();
    });
  });

  const resetTimer = () => {
    if (timer) {
      clearInterval(timer);
    }
    timer = setInterval(nextSlide, 5500);
  };

  setSlide(0);
  resetTimer();
}

function renderNewsList() {
  const container = document.querySelector(".news-list");
  if (!container) return;
  container.innerHTML = newsData
    .map(
      (item, index) => `
      <li data-index="${index}">
        <strong>${item.title}</strong>
        <span>${item.description}</span>
        <small>${item.timestamp || ""}</small>
      </li>
    `
    )
    .join("");
}

function openNewsDetail(item) {
  const modal = document.getElementById("newsDetailModal");
  if (!modal) return;
  const titleEl = modal.querySelector(".modal-title");
  const bodyEl = modal.querySelector(".modal-body");
  const timestampEl = modal.querySelector(".modal-timestamp");

  if (titleEl) {
    titleEl.textContent = item.title;
  }
  if (timestampEl) {
    timestampEl.textContent = item.timestamp || "";
  }
  if (bodyEl) {
    const paragraphs = item.detail && item.detail.length ? item.detail : [item.description || ""];
    bodyEl.innerHTML = paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeNewsDetail() {
  const modal = document.getElementById("newsDetailModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function bindNewsInteractions() {
  const items = document.querySelectorAll(".news-list li");
  items.forEach((item) => {
    item.addEventListener("click", () => {
      const index = Number(item.dataset.index);
      const newsItem = newsData[index];
      if (newsItem) {
        openNewsDetail(newsItem);
      }
    });
  });
}

function setupNewsModal() {
  const modal = document.getElementById("newsDetailModal");
  if (!modal) return;
  const closeBtn = modal.querySelector(".modal-close");

  closeBtn?.addEventListener("click", closeNewsDetail);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeNewsDetail();
    }
  });
}

function renderTipsList() {
  const container = document.querySelector("#tipsContainer");
  if (!container) return;
  container.innerHTML = tipsData
    .map(
      (tip) => `
      <article class="card tip-card">
        <span>${tip.icon}</span>
        <h3>${tip.title}</h3>
        <p>${tip.description}</p>
      </article>
    `
    )
    .join("");
}

function renderLawList() {
  const container = document.querySelector(".law-grid");
  if (!container) return;
  container.innerHTML = lawData
    .map(
      (item) => `
      <article class="card law-card">
        <small>${item.clause}</small>
        <h3>${item.title}</h3>
        <p>${item.detail}</p>
        <small>${item.extra}</small>
      </article>
    `
    )
    .join("");
}

function renderCaseList() {
  const container = document.querySelector(".case-grid");
  if (!container) return;
  container.innerHTML = caseData
    .map(
      (item) => `
      <article class="card case-card">
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <small>${item.hint}</small>
      </article>
    `
    )
    .join("");
}

function renderFaqList() {
  const container = document.querySelector(".qa-list");
  if (!container) return;
  container.innerHTML = faqData
    .map(
      (item) => `
      <article class="qa-item">
        <button type="button">${item.question}</button>
        <div class="answer">
          <p>${item.answer}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function renderReportHighlights() {
  const container = document.querySelector(".report-grid");
  if (!container) return;
  container.innerHTML = reportHighlights
    .map(
      (item) => `
      <article class="report-card">
        <h3>${item.title}</h3>
        <p>${item.detail}</p>
      </article>
    `
    )
    .join("");
}

function renderReportSteps() {
  const container = document.querySelector(".report-steps");
  if (!container) return;
  container.innerHTML = reportSteps
    .map(
      (step, index) => `
      <div class="step">
        <h4>${index + 1}. ${step.title}</h4>
        <p>${step.detail}</p>
      </div>
    `
    )
    .join("");
}

function bindQAInteractions() {
  const items = document.querySelectorAll(".qa-item");
  items.forEach((item) => {
    const button = item.querySelector("button");
    button?.addEventListener("click", () => {
      item.classList.toggle("open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCarousel();
  initCarousel();
  renderNewsList();
  bindNewsInteractions();
  setupNewsModal();
  renderTipsList();
  renderLawList();
  renderCaseList();
  renderFaqList();
  renderReportHighlights();
  renderReportSteps();
  bindQAInteractions();
});
