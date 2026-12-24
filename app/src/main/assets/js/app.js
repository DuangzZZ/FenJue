const warmupNav = document.getElementById('warmup-nav')
const trainingNav = document.getElementById('training-nav')
const stretchNav = document.getElementById('stretch-nav')
const homePage = document.getElementById('home-page')
const detailPage = document.getElementById('detail-page')
const detailTitle = document.getElementById('detail-title')
const actionList = document.getElementById('action-list')
const navbar = document.getElementById('detail-navbar')

// 图标类映射
const iconClassMap = {
    warmup: 'warm',
    chest: 'chest',
    back: 'back',
    leg: 'leg',
    shoulder: 'shoulder',
    arm: 'arm',
    stretch: 'stretch'
}

// 渲染首页导航
function renderNav() {
    warmupNav.innerHTML = ''
    trainingNav.innerHTML = ''
    stretchNav.innerHTML = ''

    TrainingModules.forEach(module => {
        const card = document.createElement('div')
        let specialClass = ''
        if (module.id === 'warmup') specialClass = 'special-warm'
        if (module.id === 'stretch') specialClass = 'special-stretch'

        card.className = `nav-card ${specialClass} fade-in`
        card.onclick = () => openDetail(module.id)
        card.innerHTML = `
            <div class="nav-icon ${iconClassMap[module.id]}">${module.icon}</div>
            <div class="nav-text">
                <div class="nav-title">${module.title}</div>
                <div class="nav-desc">${module.desc}</div>
            </div>
            <div class="arrow">›</div>
        `

        if (module.id === 'warmup') {
            warmupNav.appendChild(card)
        } else if (module.id === 'stretch') {
            stretchNav.appendChild(card)
        } else {
            trainingNav.appendChild(card)
        }
    })
}

// 打开详情页
function openDetail(moduleId) {
    const module = TrainingModules.find(m => m.id === moduleId)
    if (!module) return

    detailTitle.textContent = module.title
    actionList.innerHTML = ''

    module.list.forEach((action, index) => {
        const card = document.createElement('div')
        card.className = 'action-card fade-in'
        card.style.animationDelay = `${index * 0.05}s`
        card.innerHTML = `
            <div class="video-wrapper">
                <video muted loop autoplay playsinline preload="metadata">
                    <source src="${action.video}" type="video/mp4">
                </video>
            </div>
            <div class="card-content">
                <div class="action-name">${action.name}</div>
                <div class="action-sets-tag">${action.sets}</div>
                <div class="action-tips">${action.tips}</div>
            </div>
        `

        const video = card.querySelector('video')
        video.addEventListener('error', () => {
            const placeholder = document.createElement('div')
            placeholder.className = 'video-placeholder'
            placeholder.innerHTML = `
                <div class="placeholder-icon">▶</div>
                <div>动作视频待添加</div>
            `
            video.replaceWith(placeholder)
        })

        actionList.appendChild(card)
    })

    homePage.style.display = 'none'
    detailPage.style.display = 'block'
    detailPage.scrollTop = 0
}

// 返回首页
function goHome() {
    detailPage.style.display = 'none'
    homePage.style.display = 'block'
}

// 监听滚动，导航栏添加分割线
detailPage.addEventListener('scroll', () => {
    if (detailPage.scrollTop > 10) {
        navbar.classList.add('scrolled')
    } else {
        navbar.classList.remove('scrolled')
    }
})

renderNav()
