class ProjectComponent extends HTMLElement {
	constructor() {
		super();
		this.projects = JSON.parse(this.getAttribute('projects') || '[]');
		this.sectionTitle = this.getAttribute('section-title') || 'Proyectos';
		this.activeModal = null;
		this.activeImageIndex = 0;
	}

	static get observedAttributes() {
		return ['projects', 'section-title'];
	}

	attributeChangedCallback(name, _oldValue, newValue) {
		if (name === 'projects') {
			this.projects = JSON.parse(newValue);
		} else if (name === 'section-title') {
			this.sectionTitle = newValue;
		}
		this.render();
	}

	connectedCallback() {
		this.render();
	}

	openModal(project) {
		this.activeModal = project;
		this.activeImageIndex = 0;
		const overlay = this.querySelector('.modal__overlay');
		if (overlay) {
			overlay.classList.add('open');
			overlay.setAttribute('aria-hidden', 'false');
		}
		document.addEventListener('keydown', this._onKeyDown.bind(this));
		this._renderModal();
	}

	closeModal() {
		this.activeModal = null;
		this.activeImageIndex = 0;
		const overlay = this.querySelector('.modal__overlay');
		if (overlay) {
			overlay.classList.remove('open');
			overlay.setAttribute('aria-hidden', 'true');
		}
		document.removeEventListener('keydown', this._onKeyDown.bind(this));
	}

	_onKeyDown(e) {
		if (!this.activeModal) return;
		if (e.key === 'Escape') {
			this.closeModal();
		} else if (e.key === 'ArrowRight') {
			this.nextImage();
		} else if (e.key === 'ArrowLeft') {
			this.prevImage();
		}
	}

	nextImage() {
		if (!this.activeModal) return;
		this.activeImageIndex =
			(this.activeImageIndex + 1) % this.activeModal.gallery.length;
		this._renderModal();
	}

	prevImage() {
		if (!this.activeModal) return;
		this.activeImageIndex =
			(this.activeImageIndex - 1 + this.activeModal.gallery.length) %
			this.activeModal.gallery.length;
		this._renderModal();
	}

	selectImage(index) {
		if (!this.activeModal) return;
		this.activeImageIndex = index;
		this._renderModal();
	}

	_renderModal() {
		const overlay = this.querySelector('.modal__overlay');
		if (!overlay || !this.activeModal) return;

		const project = this.activeModal;
		const current = project.gallery[this.activeImageIndex];

		overlay.innerHTML = `
			<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
				<div class="modal__header">
					<h2 class="modal__title" id="modal-title">${project.title}</h2>
					<button class="modal__close" aria-label="Cerrar modal" type="button">
						<svg role="img" class="icon" style="width:1.25rem;height:1.25rem;" viewBox="0 0 24 24">
							<path d="M18 3L6 21M6 3L18 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
						</svg>
					</button>
				</div>
				<div class="modal__body">
					<div class="modal__gallery">
						<div class="modal__mainImage">
							<img src="${current}" alt="${project.title} - imagen ${this.activeImageIndex + 1}" />
							<div class="modal__nav">
								<button class="modal__nav-prev" aria-label="Imagen anterior" type="button">
									<svg role="img" class="icon" style="width:1.5rem;height:1.5rem;" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
								</button>
								<button class="modal__nav-next" aria-label="Imagen siguiente" type="button">
									<svg role="img" class="icon" style="width:1.5rem;height:1.5rem;" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
								</button>
							</div>
						</div>
						<div class="modal__thumbs">
							${project.gallery
								.map(
									(_, i) => `
									<button class="modal__thumb ${i === this.activeImageIndex ? 'active' : ''}" 
											type="button"
											data-index="${i}"
											aria-label="Imagen ${i + 1}"
											aria-pressed="${i === this.activeImageIndex}">
										<img src="${project.gallery[i]}" alt="Miniatura ${i + 1}" />
									</button>
								`
								)
								.join('')}
						</div>
					</div>
				</div>
				<div class="modal__footer">
					<button class="modal__btn modal__btn--primary" type="button">
						Cerrar
					</button>
				</div>
			</div>
		`;

		this._assignModalEvents();
	}

	_assignModalEvents() {
		const overlay = this.querySelector('.modal__overlay');
		if (!overlay) return;

		// Cerrar con el botón X
		const closeBtn = overlay.querySelector('.modal__close');
		if (closeBtn) {
			closeBtn.onclick = (e) => {
				e.stopPropagation();
				this.closeModal();
			};
		}

		// Cerrar con el botón del footer
		const footerBtn = overlay.querySelector('.modal__footer .modal__btn');
		if (footerBtn) {
			footerBtn.onclick = (e) => {
				e.stopPropagation();
				this.closeModal();
			};
		}

		// Navegación anterior
		const navPrev = overlay.querySelector('.modal__nav-prev');
		if (navPrev) {
			navPrev.onclick = (e) => {
				e.stopPropagation();
				this.prevImage();
			};
		}

		// Navegación siguiente
		const navNext = overlay.querySelector('.modal__nav-next');
		if (navNext) {
			navNext.onclick = (e) => {
				e.stopPropagation();
				this.nextImage();
			};
		}

		// Miniaturas
		const thumbs = overlay.querySelectorAll('.modal__thumb');
		thumbs.forEach((thumb) => {
			thumb.onclick = (e) => {
				e.stopPropagation();
				const index = parseInt(thumb.getAttribute('data-index'), 10);
				if (!isNaN(index)) {
					this.selectImage(index);
				}
			};
		});

		// Cerrar al hacer clic fuera del modal (en el backdrop o overlay)
		const backdrop = overlay.querySelector('.modal__backdrop');
		if (backdrop) {
			backdrop.onclick = () => this.closeModal();
		}
		overlay.onclick = (e) => {
			if (e.target === overlay) {
				this.closeModal();
			}
		};
	}

	renderProjectCard(project) {
		const isPrivate = project.private === true;

		return `
			<article class="cardProject" role="card" aria-label="${project.title}">
				<div class="cardProject__contentImg">
					<img
						src="${project.image || './assets/img/placeholder.svg'}"
						alt="${project.title}"
						class="cardProject__img"
						loading="lazy"
						onerror="this.parentElement.innerHTML='<div class=\\'cardProject__placeholder\\'></div>'"
					/>
				</div>
				<div class="cardProject__body">
					<h3 class="cardProject__title">${project.title}</h3>
					<p class="cardProject__description">${project.description}</p>
					<div class="cardProject__tags">
						${project.tags
							.map(tag => `<span class="cardProject__tag">${tag}</span>`)
							.join('')}
					</div>
				</div>
				<div class="cardProject__footer">
					${!isPrivate && project.link
						? `
						<a
							href="${project.link}"
							target="_blank"
							rel="noopener noreferrer"
							class="cardProject__link"
							onclick="event.stopPropagation()"
						>
							<span class="cardProject__icon">
								<svg role="img" class="icon">
									<use href="./assets/icon/p-jose-min.svg#link"></use>
								</svg>
							</span>
							Ver proyecto
						</a>
						`
						: ''
					}
					<button class="cardProject__detailBtn" type="button" aria-label="Ver detalles de ${project.title}">
						<svg role="img" class="icon" style="width:1rem;height:1rem;" viewBox="0 0 24 24">
							<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/>
							<path d="M12 6v6M12 18v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
						</svg>
					</button>
				</div>
			</article>
		`;
	}

	render() {
		this.innerHTML = `
			<section class="project">
				<h2 class="project__title" id="projects">${this.sectionTitle}</h2>
				<div class="project__content">
					${this.projects
						.map(project => this.renderProjectCard(project))
						.join('')}
				</div>
				<div class="modal__overlay" aria-hidden="true">
					<div class="modal__backdrop"></div>
				</div>
			</section>
		`;

		// Asignar eventos a las tarjetas después de renderizar
		const cards = this.querySelectorAll('.cardProject');
		const detailBtns = this.querySelectorAll('.cardProject__detailBtn');

		cards.forEach((card, index) => {
			const project = this.projects[index];

			card.onclick = (e) => {
				// Si se hizo clic en el botón de enlace externo, no abrir modal
				if (e.target.closest('.cardProject__link')) return;
				e.preventDefault();
				this.openModal(project);
			};
		});

		detailBtns.forEach((btn, index) => {
			btn.onclick = (e) => {
				e.stopPropagation();
				e.preventDefault();
				this.openModal(this.projects[index]);
			};
		});

		const overlay = this.querySelector('.modal__overlay');
		if (overlay) {
			const backdrop = overlay.querySelector('.modal__backdrop');
			if (backdrop) {
				backdrop.onclick = () => this.closeModal();
			}
		}
	}

	disconnectedCallback() {
		document.removeEventListener('keydown', this._onKeyDown.bind(this));
	}
}

customElements.define('project-component', ProjectComponent);

export default ProjectComponent;
