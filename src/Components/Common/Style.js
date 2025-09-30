import { getColorsCSS } from '../../../../bpl-tools/utils/getCSS';

const Style = ({ attributes, id }) => {


	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .bBlocksTestPurpose`;
	console.log('Style', blockSl);
	return <style dangerouslySetInnerHTML={{
		__html: `
	

	`}} />;
}
export default Style;