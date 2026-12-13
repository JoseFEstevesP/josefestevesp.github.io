class AboutComponent extends HTMLElement {
	constructor() {
		super();
		this.data = {};
	}

	connectedCallback() {
		this.render();
	}

	setData(data) {
		this.data = data;
		this.render();
	}

	render() {
		const { title, description, education = [] } = this.data;

		this.innerHTML = `
			<section class="about">
				<h2 class="about__title" id="sobre-mi">${title || 'Sobre mí'}</h2>
				<p class="about__description">${description}</p>
				<div class="about__education">
					<h3 class="about__education-title">Educación</h3>
					<ul class="about__education-list">
						${education
							.map(
								(edu) => `
								<li class="about__education-item">
									<span class="about__education-degree">${edu.degree}</span>
									<span class="about__education-institution">${edu.institution}</span>
									<span class="about__education-date">${edu.date}</span>
								</li>
							`
							)
							.join('')}
					</ul>
				</div>
			</section>
		`;
	}
}

customElements.define('about-component', AboutComponent);

export default AboutComponent;
