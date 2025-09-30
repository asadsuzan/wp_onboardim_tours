import { __ } from "@wordpress/i18n";
import { PanelBody, SelectControl, TextControl, ToggleControl } from "@wordpress/components";
import { purposeTypeOptions } from "../../../../utils/options";
import { updateData } from "../../../../utils/functions";
import { Button } from '../../../../../../bpl-tools/Components';

const General = ({ attributes, setAttributes }) => {
  const { purposeType, steps } = attributes;
  console.log(attributes);

  return <>

    {/* <PanelBody
      className="bPlPanelBody"
      title={__("Purpose", " onboarding-tours")}
      initialOpen={false}
    >
      <SelectControl
        label={__("Purpose", " onboarding-tours")}
        labelPosition="left"
        value={purposeType}
        options={purposeTypeOptions}
        onChange={(v) =>
          setAttributes({ purposeType: updateData(purposeType, v) })
        }
      />
      <ToggleControl
        label="Open links in new tab"
        checked={attributes.openInNewTab}
        onChange={(value) => setAttributes({ openInNewTab: value })}
      />
    </PanelBody> */}



    <PanelBody
      className='bPlPanelBody'
      title='Step'
      initialOpen



    >
      {
        steps?.map((step, idx) => (
          <TextControl
            key={idx}
            label="selector"
            value={step?.selector}
            onChange={(v) => setAttributes({
              steps: updateData(steps, v, idx, 'selector')
            })}
          />
        ))
      }


      <Button
        onClick={(v) => setAttributes({
          steps: [...steps, {
            selector: "obtpl-demo",
            title: "wellcome on board"
          }]
        })}



      >Add Selector</Button>




    </PanelBody>


  </>
};

export default General;
