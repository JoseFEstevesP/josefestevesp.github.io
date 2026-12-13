class ExperienceComponent extends HTMLElement {
	constructor() {
		super();
		this.experiences = [];
	}

	connectedCallback() {
		this.render();
	}

	setData(data) {
		this.experiences = Array.isArray(data) ? data : [];
		this.render();
	}

	render() {
		this.innerHTML = `
			<section class="experience">
				<h2 class="experience__title" id="experiencia">Experiencia laboral</h2>
				<div class="experience__content">
					${this.experiences
						.map((exp) => this.renderExperienceItem(exp))
						.join('')}
				</div>
			</section>
		`;
	}

	renderExperienceItem(exp) {
		const isCurrent = exp.current === true;

		return `
			<article class="experience__item">
				<div class="experience__header">
					<div class="experience__info">
						<h3 class="experience__title">${exp.title}</h3>
						<p class="experience__company">${exp.company}</p>
						<p class="experience__location">${exp.location || ''}</p>
					</div>
					<span class="experience__date">
						${exp.date} ${isCurrent ? '<span class="experience__current">· Presente</span>' : ''}
					</span>
				</div>
				<p class="experience__description">${exp.description}</p>
			</article>
		`;
	}
}

customElements.define('experience-component', ExperienceComponent);

export default ExperienceComponent;
