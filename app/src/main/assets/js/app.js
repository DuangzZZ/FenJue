const homePage = document.getElementById('home-page')
const detailPage = document.getElementById('detail-page')
const detailTitle = document.getElementById('detail-title')
const actionList = document.getElementById('action-list')
const navbar = document.getElementById('detail-navbar')
const partContainer = document.getElementById('part-container')

function renderHome() {
    partContainer.innerHTML = ''
    TrainingParts.forEach((part, index) => {
        const card = document.createElement('div')
        card.className = 'nav-card fade-in'
        card.style.animationDelay = `${index * 0.05}s`
        card.onclick = () => openPart(part.id)
        card.innerHTML = `
            <div class="nav-icon ${part.id}"></div>
            <div class="nav-text">
                <div class="nav-title">${part.title}</div>
                <div class="nav-desc">专项热身 · 正式训练 · 练后拉伸</div>
            </div>
            <div class="arrow">›</div>
        `
        partContainer.appendChild(card)
    })
}

function openPart(partId) {
    const part = TrainingParts.find(p => p.id === partId)
    if (!part) return

    detailTitle.textContent = part.title
    actionList.innerHTML = ''

    part.sections.forEach(section => {
        const sectionTitle = document.createElement('div')
        sectionTitle.className = 'section-title'
        sectionTitle.textContent = section.title
        actionList.appendChild(sectionTitle)

        section.actions.forEach((action, index) => {
            const card = document.createElement('div')
            card.className = 'action-card fade-in'
            card.style.animationDelay = `${index * 0.03}s`
            card.innerHTML = `
                <video muted loop autoplay playsinline preload="metadata">
                    <source src="${action.video}" type="video/mp4">
                </video>
                <div class="card-content">
                    <div class="action-name">${action.name}</div>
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
    })

    homePage.style.display = 'none'
    detailPage.style.display = 'block'
    detailPage.scrollTop = 0
}

function goHome() {
    detailPage.style.display = 'none'
    homePage.style.display = 'block'
}

detailPage.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', detailPage.scrollTop > 8)
})

renderHome()
