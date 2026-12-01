/**
 * ONE-PAGE PORTFOLIO INTERACTIVITY SCRIPT
 * Quản lý One-Page Smooth Scroll, ScrollSpy Navigation, Modal Popup Case Studies & Bộ Lọc Dự Án
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initOnePageSmoothScroll();
  initScrollSpy();
  initCaseStudyModal();
  initCvModal();

  // Nạp dữ liệu các dự án từ Markdown
  loadAllPortfolioProjects();
});

/**
 * 1. Mobile Navigation Toggle
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isExpanded = navMenu.classList.contains('open');
      toggleBtn.setAttribute('aria-expanded', String(isExpanded));
    });

    // Đóng khi click ra ngoài hoặc click vào link
    document.addEventListener('click', (e) => {
      if (!toggleBtn.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
      }
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }
}

/**
 * 2. Cuộn mượt mà (Smooth Scroll) khi bấm vào tab Menu
 */
function initOnePageSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * 3. ScrollSpy: Tự động đổi tab Active khi cuộn chuột đến Section tương ứng
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 180; // bù khoảng cách header

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  }, { passive: true });
}

/**
 * 4. Nạp Dự án từ Markdown & Hiển thị trên Trang Chủ
 */
async function loadAllPortfolioProjects() {
  const featuredContainer = document.getElementById('featured-projects-container');
  const allContainer = document.getElementById('all-projects-container');
  const filterContainer = document.getElementById('project-filters');

  if (!window.MarkdownLoader) return;

  try {
    const projects = await window.MarkdownLoader.loadAllProjects();

    if (!projects || projects.length === 0) {
      if (featuredContainer) featuredContainer.innerHTML = '<p style="text-align:center;">Chưa có dự án nào.</p>';
      if (allContainer) allContainer.innerHTML = '<p style="text-align:center;">Chưa có dự án nào.</p>';
      return;
    }

    // A. Render 2 Dự Án Nổi Bật
    if (featuredContainer) {
      let featured = projects.filter(p => p.featured === true);
      if (featured.length === 0) {
        featured = projects.slice(0, 2);
      } else {
        featured.sort((a, b) => (a.featured_order || 99) - (b.featured_order || 99));
        featured = featured.slice(0, 2);
      }
      featuredContainer.innerHTML = featured.map(p => createFeaturedCardHTML(p)).join('');
    }

    // B. Render Bộ lọc danh mục & Tất cả dự án theo 2 nhóm lớn: Social Media (6) & Content SEO (2)
    initBrandProjectsSection();

    // Gắn sự kiện mở Popup Modal cho các dự án nổi bật
    bindModalTriggers(projects);

  } catch (err) {
    console.error('Lỗi khi tải dự án:', err);
    initBrandProjectsSection();
  }
}

const BRAND_PROJECT_GROUPS = [
  {
    id: 'social-media',
    category: 'Social Media',
    title: 'SOCIAL MEDIA',
    subtitle: 'Xây dựng tuyến nội dung đa nền tảng, tối ưu nhận diện thương hiệu và tương tác tự nhiên.',
    icon: 'share-2',
    badgeClass: 'badge-blue',
    items: [
      {
        id: 'brand-baotin',
        name: 'Bảo Tín Express',
        logo: 'assets/images/brands/baotin-express.webp',
        initials: 'BT',
        industry: 'Logistics & Chuyển phát',
        channels: 'Facebook',
        summary: 'Chuyển hóa thông tin dịch vụ vận chuyển thành nội dung dễ hiểu, đáng tin cậy, tập trung giải đáp nhu cầu gửi hàng nhanh và xây dựng uy tín thương hiệu.',
        role: 'Social Media Content',
        highlights: [
          'Biên tập tuyến bài giới thiệu dịch vụ, quy trình gửi hàng và chính sách minh bạch.',
          'Thiết kế thông điệp trực diện, nhấn mạnh tốc độ, sự an toàn và hỗ trợ tận tâm.',
          'Cập nhật thông báo vận hành, lịch trình và các chương trình ưu đãi cho khách hàng.'
        ]
      },
      {
        id: 'brand-bylen',
        name: 'Tiệm Gốm BYLEN',
        logo: 'assets/images/brands/bylen.webp',
        initials: 'BL',
        industry: 'Thủ công mỹ nghệ & Gốm sứ',
        channels: 'Threads · Instagram · Facebook',
        summary: 'Triển khai nội dung storytelling tôn vinh nét đẹp gốm thủ công, kết hợp hình ảnh lifestyle gần gũi để tăng độ nhận diện và giữ chân cộng đồng yêu gốm.',
        role: 'Social Media Content',
        highlights: [
          'Lên kế hoạch nội dung định kỳ theo bộ sưu tập và câu chuyện chế tác thủ công.',
          'Biên tập caption giàu cảm xúc, định hướng phong cách sống tinh giản và nghệ thuật.',
          'Phối hợp hình ảnh đồng bộ nhận diện thương hiệu trên Threads, Instagram và Facebook.'
        ]
      },
      {
        id: 'brand-myun',
        name: 'MYUN Jeans',
        logo: 'assets/images/brands/myun.webp',
        initials: 'MJ',
        industry: 'Thời trang Denim',
        channels: 'Threads · Instagram · Facebook',
        summary: 'Sản xuất nội dung bắt trend thời trang trẻ trung, khai thác góc nhìn phối đồ (mix & match) và ưu điểm phom dáng sản phẩm nhằm thúc đẩy tương tác tự nhiên.',
        role: 'Social Media Content',
        highlights: [
          'Xây dựng tuyến bài gợi ý phối đồ ứng dụng hằng ngày cho giới trẻ.',
          'Lên ý tưởng kịch bản video ngắn giới thiệu chất liệu và phom dáng denim.',
          'Tối ưu hook mở đầu và lời kêu gọi hành động (CTA) tăng lượt bình luận, inbox.'
        ]
      },
      {
        id: 'brand-mella',
        name: 'Thời trang MELLA',
        logo: 'assets/images/brands/mella.webp',
        initials: 'ML',
        industry: 'Thời trang nữ',
        channels: 'TikTok · Threads · Instagram · Facebook',
        summary: 'Phát triển hệ thống nội dung đa kênh mang tone giọng nữ tính, thanh lịch, kết hợp lookbook theo mùa và chiến dịch ưu đãi chuyển đổi đơn hàng.',
        role: 'Social Media Content',
        highlights: [
          'Định hình giọng văn thương hiệu (Brand Voice) nhất quán theo từng bộ sưu tập.',
          'Triển khai bài đăng lookbook, video thử đồ và nội dung tư vấn chọn size/dáng.',
          'Đồng bộ thông điệp truyền thông trong các đợt ra mắt sản phẩm mới và flash sale.'
        ]
      },
      {
        id: 'brand-me-english',
        name: 'ME English',
        logo: 'assets/images/brands/me-english.webp',
        initials: 'ME',
        industry: 'Giáo dục & Anh ngữ',
        channels: 'Facebook',
        summary: 'Xây dựng tuyến nội dung chia sẻ kiến thức tiếng Anh thực tế, chạm đúng tâm lý người học để tăng lượt lưu bài, chia sẻ và thu hút học viên quan tâm khóa học.',
        role: 'Social Media Content',
        highlights: [
          'Phát triển chuỗi bài học ngắn (tips từ vựng, phát âm, giao tiếp ứng dụng).',
          'Khai thác insight rào cản học tiếng Anh để dẫn dắt tự nhiên tới giải pháp khóa học.',
          'Kết hợp nội dung giá trị và feedback học viên nhằm củng cố niềm tin.'
        ]
      },
      {
        id: 'brand-local-tea',
        name: 'F&B Local Tea',
        logo: 'assets/images/brands/local-tea.webp',
        initials: 'LT',
        industry: 'F&B · Trà & Đồ uống',
        channels: 'Facebook',
        summary: 'Sáng tạo nội dung F&B kích thích vị giác và cảm xúc thưởng trà, kết hợp bắt nhịp xu hướng giới trẻ nhằm tăng độ phủ thương hiệu tại điểm bán.',
        role: 'Social Media Content',
        highlights: [
          'Lên ý tưởng bài đăng giới thiệu món mới, topping đặc trưng và không gian quán.',
          'Xây dựng nội dung tương tác nhẹ nhàng theo mood, thời tiết và dịp đặc biệt.',
          'Hỗ trợ truyền thông các chương trình combo, ưu đãi khung giờ và khai trương.'
        ]
      }
    ]
  },
  {
    id: 'content-seo',
    category: 'Content SEO',
    title: 'CONTENT SEO',
    subtitle: 'Nghiên cứu từ khóa, chuẩn hóa cấu trúc bài viết và tối ưu nội dung thu hút traffic tự nhiên.',
    icon: 'search',
    badgeClass: 'badge-orange',
    items: [
      {
        id: 'brand-apollo',
        name: 'APOLLO',
        logo: 'assets/images/brands/apollo.webp',
        initials: 'AP',
        industry: 'Giáo dục & Đào tạo',
        channels: 'Website · Blog SEO',
        summary: 'Triển khai hệ thống bài viết chuẩn SEO xoay quanh chủ đề học tập và định hướng giáo dục, đảm bảo cấu trúc Heading, mật độ từ khóa và trải nghiệm đọc mạch lạc.',
        role: 'Content SEO Specialist',
        highlights: [
          'Nghiên cứu bộ từ khóa theo hành trình tìm kiếm thông tin của phụ huynh và học viên.',
          'Xây dựng dàn ý (Outline) chuẩn SEO với cấu trúc H1–H3 rõ ràng, tối ưu Semantic Keywords.',
          'Viết bài chuyên sâu kết hợp CTA điều hướng hợp lý về trang đăng ký tư vấn.'
        ]
      },
      {
        id: 'brand-datbike',
        name: 'DAT BIKE',
        logo: 'assets/images/brands/datbike.webp',
        initials: 'DB',
        industry: 'Xe máy điện & Công nghệ xanh',
        channels: 'Website · Blog SEO',
        summary: 'Biên tập nội dung SEO chuyên sâu về xe máy điện, giải đáp thắc mắc kỹ thuật, chi phí vận hành và xu hướng di chuyển xanh nhằm tăng trưởng organic traffic chất lượng.',
        role: 'Content SEO Specialist',
        highlights: [
          'Phân tích Search Intent xoay quanh các từ khóa so sánh, đánh giá và kinh nghiệm sử dụng xe điện.',
          'Chuyển hóa thông số kỹ thuật phức tạp thành nội dung dễ tiếp cận với người dùng phổ thông.',
          'Tối ưu On-page SEO (Meta Title, Description, Internal Link) giúp cải thiện thứ hạng tìm kiếm.'
        ]
      }
    ]
  }
];

function initBrandProjectsSection() {
  const filterContainer = document.getElementById('project-filters');
  const allContainer = document.getElementById('all-projects-container');
  if (filterContainer) filterContainer.innerHTML = '';
  if (!allContainer) return;

  renderBrandProjectGroups('Tất Cả');
}

function renderBrandProjectGroups(selectedCategory) {
  const container = document.getElementById('all-projects-container');
  if (!container) return;

  const visibleGroups = selectedCategory === 'Tất Cả'
    ? BRAND_PROJECT_GROUPS
    : BRAND_PROJECT_GROUPS.filter(g => g.category === selectedCategory);

  if (visibleGroups.length === 0) {
    container.innerHTML = `<p style="text-align: center; padding: 2rem; color: var(--ink-3);">Không tìm thấy dự án trong danh mục này.</p>`;
    return;
  }

  container.innerHTML = visibleGroups.map(group => {
    const isSocialFan = group.id === 'social-media';
    const isSeoGlow = group.id === 'content-seo';
    const gridModifier = isSocialFan
      ? 'sm-fan-stack'
      : (isSeoGlow
        ? 'projects-grid projects-grid--2col seo-glow-grid'
        : (group.items.length === 2 ? 'projects-grid projects-grid--2col' : 'projects-grid projects-grid--3col'));

    return `
      <div class="project-group${isSocialFan ? ' sm-fan-group' : ''}" data-group="${group.id}">
        <div class="project-group-header">
          <h4 class="project-group-title">${group.title}</h4>
        </div>

        <div class="${gridModifier}">
          ${group.items.map((item, idx) => `
            <article class="project-grid-card brand-project-card${isSocialFan ? ' sm-fan-card' : ''}${isSeoGlow ? ' seo-glow-card' : ''}"${isSocialFan ? ` style="--fan-index: ${idx};"` : (isSeoGlow ? ` style="--seo-index: ${idx};"` : '')}>
              <a href="javascript:void(0)" class="brand-card-top open-brand-study" data-brand-id="${item.id}" aria-label="Xem chi tiết dự án ${item.name}">
                <div class="brand-logo-frame">
                  <img
                    src="${item.logo}"
                    alt="Logo ${item.name}"
                    loading="lazy"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                  >
                  <span class="brand-logo-fallback" aria-hidden="true" style="display:none;">${item.initials}</span>
                </div>
                <h5 class="brand-card-title">${item.name}</h5>
                <p class="brand-card-industry">${item.industry}</p>
              </a>
              <div class="brand-card-footer">
                <span class="project-client">${item.channels}</span>
                <button type="button" class="brand-card-link open-brand-study" data-brand-id="${item.id}">
                  <span>Chi tiết</span>
                  <i data-lucide="arrow-up-right" aria-hidden="true"></i>
                </button>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  bindBrandModalTriggers();
  initSocialMediaFanObserver();
  initContentSeoGlowObserver();
}

function initContentSeoGlowObserver() {
  const grid = document.querySelector('.seo-glow-grid');
  if (!grid) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    grid.classList.add('is-inview');
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        grid.classList.add('is-inview');
        obs.disconnect();
      }
    });
  }, { threshold: 0.15 });
  observer.observe(grid);
}

function initSocialMediaFanObserver() {
  const stack = document.querySelector('.sm-fan-stack');
  if (!stack) return;

  const cards = Array.from(stack.querySelectorAll('.sm-fan-card'));
  if (!cards.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    stack.classList.add('is-inview');
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          stack.classList.add('is-inview');
          obs.disconnect();
        }
      });
    }, { threshold: 0.15 });
    observer.observe(stack);
  }

  // Mobile (<768px): highlight centered card in horizontal scroll-snap
  const updateCenterCard = () => {
    if (window.innerWidth >= 768) {
      cards.forEach(c => c.classList.remove('is-center'));
      return;
    }
    const stackRect = stack.getBoundingClientRect();
    const stackCenter = stackRect.left + stackRect.width / 2;
    let closest = null;
    let minDist = Infinity;
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const dist = Math.abs(rect.left + rect.width / 2 - stackCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = card;
      }
    });
    cards.forEach(c => c.classList.toggle('is-center', c === closest));
  };

  stack.addEventListener('scroll', () => window.requestAnimationFrame(updateCenterCard), { passive: true });
  window.addEventListener('resize', updateCenterCard, { passive: true });
  updateCenterCard();
}

function bindBrandModalTriggers() {
  const triggers = document.querySelectorAll('.open-brand-study');
  const backdrop = document.getElementById('project-modal-backdrop');
  const modalBody = document.getElementById('project-modal-body');

  if (!backdrop || !modalBody) return;

  const allItems = BRAND_PROJECT_GROUPS.flatMap(g =>
    g.items.map(item => ({ ...item, category: g.category, badgeClass: g.badgeClass }))
  );

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const brandId = trigger.getAttribute('data-brand-id');
      const item = allItems.find(b => b.id === brandId);
      if (!item) return;

      modalBody.innerHTML = `
        <div class="case">
          <span class="badge ${item.badgeClass}">${item.category}</span>
          <h2 class="case-title">${item.name}</h2>
          <p class="case-summary">${item.summary}</p>

          <dl class="case-facts">
            <div><dt>Thương hiệu</dt><dd>${item.name}</dd></div>
            <div><dt>Lĩnh vực</dt><dd>${item.industry}</dd></div>
            <div><dt>Kênh triển khai</dt><dd>${item.channels}</dd></div>
          </dl>

          <div class="markdown-container" style="margin-top: 1.75rem;">
            <h3>Phạm vi nội dung thực hiện</h3>
            <ul>
              ${item.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>
          </div>

          <div class="case-cta">
            <a href="#contact" class="btn btn-primary" onclick="document.getElementById('project-modal-backdrop').classList.remove('active'); document.body.style.overflow='';">
              Trao đổi về dự án tương tự
            </a>
          </div>
        </div>
      `;

      backdrop.classList.add('active');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
}

function createFeaturedCardHTML(project) {
  const metricsHTML = (project.metrics && Array.isArray(project.metrics))
    ? `
      <div class="project-metrics">
        ${project.metrics.map(m => `
          <div class="metric-box">
            <h4>${m.value || ''}</h4>
            <p>${m.label || ''}</p>
          </div>
        `).join('')}
      </div>
    `
    : '';

  return `
    <article class="featured-card">
      <div class="featured-img-col">
        <a href="javascript:void(0)" class="open-case-study" data-project-id="${project.id}">
          <img src="${project.cover || 'assets/images/project-ecotea.svg'}" alt="${project.title}" loading="lazy">
        </a>
      </div>
      <div class="featured-content-col">
        <div class="project-meta">
          <span class="badge badge-orange">${project.category || 'Content Marketing'}</span>
          <span class="badge badge-gray">${project.client || ''}</span>
        </div>
        <h3 class="project-title">
          <a href="javascript:void(0)" class="open-case-study" data-project-id="${project.id}">${project.title}</a>
        </h3>
        <p class="project-excerpt">${project.summary || ''}</p>
        
        ${metricsHTML}

        <button type="button" class="btn btn-primary open-case-study" data-project-id="${project.id}">
          Đọc case study
        </button>
      </div>
    </article>
  `;
}

/**
 * 5. Case Study Modal Popup Trực Tiếp Trên Trang (Không Chuyển Trang)
 */
function initCaseStudyModal() {
  const backdrop = document.getElementById('project-modal-backdrop');
  const closeBtn = document.getElementById('project-modal-close');

  if (!backdrop) return;

  function closeModal() {
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('active')) {
      closeModal();
    }
  });
}

function bindModalTriggers(projects) {
  const triggers = document.querySelectorAll('.open-case-study');
  const backdrop = document.getElementById('project-modal-backdrop');
  const modalBody = document.getElementById('project-modal-body');

  if (!backdrop || !modalBody) return;

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = trigger.getAttribute('data-project-id');
      const project = projects.find(p => p.id === projectId);

      if (!project) return;

      let kpiHtml = '';
      if (project.metrics && Array.isArray(project.metrics)) {
        kpiHtml = `
          <div class="kpi-callout">
            ${project.metrics.map(m => `
              <div>
                <div class="kpi-num">${m.value || ''}</div>
                <div class="kpi-label">${m.label || ''}</div>
              </div>
            `).join('')}
          </div>
        `;
      }

      modalBody.innerHTML = `
        <div class="case">
          <span class="badge badge-orange">${project.category || 'Content Marketing'}</span>
          <h2 class="case-title">${project.title}</h2>
          <p class="case-summary">${project.summary || ''}</p>

          <dl class="case-facts">
            <div><dt>Khách hàng</dt><dd>${project.client || ''}</dd></div>
            <div><dt>Vai trò</dt><dd>${project.role || ''}</dd></div>
            <div><dt>Thời gian</dt><dd>${project.date || ''}</dd></div>
          </dl>

          ${kpiHtml}

          <div class="markdown-container">
            ${project.htmlContent || ''}
          </div>

          <div class="case-cta">
            <a href="#contact" class="btn btn-primary" onclick="document.getElementById('project-modal-backdrop').classList.remove('active'); document.body.style.overflow='';">
              Trao đổi về một dự án tương tự
            </a>
          </div>
        </div>
      `;

      backdrop.classList.add('active');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
}

/**
 * 6. Modal Popup Xem CV Trực Tiếp Trên Trang
 */
function initCvModal() {
  const backdrop = document.getElementById('cv-modal-backdrop');
  const closeBtn = document.getElementById('cv-modal-close');
  const triggers = document.querySelectorAll('#open-cv-modal, .open-cv-modal');

  if (!backdrop) return;

  function openModal() {
    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('active')) {
      closeModal();
    }
  });
}
