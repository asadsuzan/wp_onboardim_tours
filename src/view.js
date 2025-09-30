import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import OnboardingTours from './Components/Common/OnboardingTours';



document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll('.wp-block-onboarding-tours-tour');
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={blockNameEl.id} />



			<OnboardingTours {...{ attributes }} />



		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});